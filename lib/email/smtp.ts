import net from "node:net";
import tls from "node:tls";

type SmtpMessage = {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

type SmtpSocket = net.Socket | tls.TLSSocket;

type SmtpConfig = {
  host: string;
  port: number;
  user?: string;
  pass?: string;
  secure: boolean;
  from: string;
  fromName: string;
};

export function getSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? "587");
  const user = process.env.SMTP_USER ?? process.env.SMTP_USERNAME;
  const pass = process.env.SMTP_PASS ?? process.env.SMTP_PASSWORD;

  if (!host || !Number.isFinite(port)) {
    return null;
  }

  const secureValue = process.env.SMTP_SECURE?.toLowerCase();

  return {
    host,
    port,
    user,
    pass,
    secure: secureValue ? ["true", "1", "yes"].includes(secureValue) : port === 465,
    from: process.env.SMTP_FROM ?? process.env.SMTP_FROM_EMAIL ?? "no-reply@lioninformatics.com",
    fromName: process.env.SMTP_FROM_NAME ?? "Lion Informatics"
  };
}

export async function sendSmtpEmail(message: SmtpMessage) {
  const config = getSmtpConfig();

  if (!config) {
    return { ok: false as const, configured: false, error: "SMTP is not configured" };
  }

  try {
    await sendWithConfig(config, message);
    return { ok: true as const, configured: true };
  } catch (error) {
    return {
      ok: false as const,
      configured: true,
      error: error instanceof Error ? error.message : "SMTP send failed"
    };
  }
}

async function sendWithConfig(config: SmtpConfig, message: SmtpMessage) {
  if (process.env.SMTP_REQUIRE_AUTH !== "false" && (!config.user || !config.pass)) {
    throw new Error("SMTP auth credentials are missing. Set SMTP_USER and SMTP_PASS.");
  }

  const recipients = Array.isArray(message.to) ? message.to : [message.to];
  const socket = await connect(config);
  const session = createSession(socket);

  await session.expect([220]);
  await session.command(`EHLO ${smtpDomain()}`, [250]);

  let activeSocket: SmtpSocket = socket;
  let activeSession = session;

  if (!config.secure && process.env.SMTP_DISABLE_STARTTLS !== "true") {
    await activeSession.command("STARTTLS", [220]);
    activeSocket = await new Promise<tls.TLSSocket>((resolve, reject) => {
      const tlsSocket = tls.connect({
        socket,
        servername: config.host,
        rejectUnauthorized: process.env.SMTP_TLS_REJECT_UNAUTHORIZED === "false" ? false : true
      });
      tlsSocket.once("secureConnect", () => resolve(tlsSocket));
      tlsSocket.once("error", reject);
    });
    activeSession = createSession(activeSocket);
    await activeSession.command(`EHLO ${smtpDomain()}`, [250]);
  }

  if (config.user && config.pass) {
    if (process.env.SMTP_AUTH_METHOD?.toUpperCase() === "PLAIN") {
      const auth = Buffer.from(`\0${config.user}\0${config.pass}`).toString("base64");
      await activeSession.command(`AUTH PLAIN ${auth}`, [235]);
    } else {
      await activeSession.command("AUTH LOGIN", [334]);
      await activeSession.command(Buffer.from(config.user).toString("base64"), [334]);
      await activeSession.command(Buffer.from(config.pass).toString("base64"), [235]);
    }
  }

  await activeSession.command(`MAIL FROM:<${extractEmail(config.from)}>`, [250]);
  for (const recipient of recipients) {
    await activeSession.command(`RCPT TO:<${extractEmail(recipient)}>`, [250, 251]);
  }
  await activeSession.command("DATA", [354]);
  await activeSession.command(buildMimeMessage(config, message, recipients), [250]);
  await activeSession.command("QUIT", [221]);
  activeSocket.end();
}

function connect(config: SmtpConfig) {
  return new Promise<SmtpSocket>((resolve, reject) => {
    const socket = config.secure
      ? tls.connect({
          host: config.host,
          port: config.port,
          servername: config.host,
          rejectUnauthorized: process.env.SMTP_TLS_REJECT_UNAUTHORIZED === "false" ? false : true
        })
      : net.connect({
          host: config.host,
          port: config.port
        });

    if (config.secure && socket instanceof tls.TLSSocket) {
      socket.once("secureConnect", () => resolve(socket));
    } else {
      socket.once("connect", () => resolve(socket));
    }
    socket.once("error", reject);
    socket.setTimeout(20_000, () => {
      socket.destroy(new Error("SMTP connection timed out"));
    });
  });
}

function createSession(socket: SmtpSocket) {
  let buffer = "";
  const queuedLines: string[] = [];
  const waiters: ((line: string) => void)[] = [];

  socket.on("data", (chunk) => {
    buffer += chunk.toString("utf8");
    if (/\r?\n/.test(buffer)) {
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const waiter = waiters.shift();
        if (waiter) {
          waiter(line);
        } else {
          queuedLines.push(line);
        }
      }
    }
  });

  const nextLine = () =>
    new Promise<string>((resolve, reject) => {
      const queuedLine = queuedLines.shift();
      if (queuedLine) {
        resolve(queuedLine);
        return;
      }

      const onError = (error: Error) => {
        socket.off("error", onError);
        reject(error);
      };
      socket.once("error", onError);
      waiters.push((line) => {
        socket.off("error", onError);
        resolve(line);
      });
    });

  const expect = async (codes: number[]) => {
    let line = await nextLine();
    while (/^\d{3}-/.test(line)) {
      line = await nextLine();
    }
    const code = Number(line.slice(0, 3));
    if (!codes.includes(code)) {
      throw new Error(`SMTP expected ${codes.join("/")} but received: ${line}`);
    }
    return line;
  };

  return {
    expect,
    async command(command: string, codes: number[]) {
      socket.write(`${command}\r\n`);
      return expect(codes);
    }
  };
}

function buildMimeMessage(config: SmtpConfig, message: SmtpMessage, recipients: string[]) {
  const boundary = `lion-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const headers = [
    `From: ${formatAddress(config.fromName, config.from)}`,
    `To: ${recipients.join(", ")}`,
    `Subject: ${encodeHeader(message.subject)}`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    ...(message.replyTo ? [`Reply-To: ${message.replyTo}`] : [])
  ];

  if (!message.html) {
    return [
      ...headers,
      'Content-Type: text/plain; charset="UTF-8"',
      "Content-Transfer-Encoding: 8bit",
      "",
      normalizeBody(message.text),
      "."
    ].join("\r\n");
  }

  return [
    ...headers,
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: 8bit",
    "",
    normalizeBody(message.text),
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: 8bit",
    "",
    normalizeBody(message.html),
    `--${boundary}--`,
    "."
  ].join("\r\n");
}

function normalizeBody(value: string) {
  return value.replace(/\r?\n/g, "\r\n").replace(/^\./gm, "..");
}

function formatAddress(name: string, email: string) {
  return `"${name.replace(/"/g, '\\"')}" <${extractEmail(email)}>`;
}

function extractEmail(value: string) {
  return value.match(/<([^>]+)>/)?.[1]?.trim() ?? value.trim();
}

function encodeHeader(value: string) {
  return /[^\x20-\x7e]/.test(value)
    ? `=?UTF-8?B?${Buffer.from(value, "utf8").toString("base64")}?=`
    : value;
}

function smtpDomain() {
  return process.env.SMTP_HELO_DOMAIN ?? "lioninformatics.com";
}
