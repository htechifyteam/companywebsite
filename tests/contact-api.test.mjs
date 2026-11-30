import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const apiPath = fileURLToPath(new URL("../api/contact.ts", import.meta.url));
const source = await readFile(apiPath, "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
});
const { default: handler } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);

const originalFetch = globalThis.fetch;
const originalApiKey = process.env.RESEND_API_KEY;
const originalFrom = process.env.RESEND_FROM_EMAIL;
let nextIp = 1;

function makeRequest(body, { method = "POST", ip = `192.0.2.${nextIp++}` } = {}) {
  return {
    method,
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": ip,
    },
    body,
    socket: { remoteAddress: ip },
  };
}

function makeResponse() {
  return {
    statusCode: 200,
    headers: {},
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    setHeader(name, value) {
      this.headers[name] = value;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

async function submit(body, { ip, method, fetchImpl } = {}) {
  process.env.RESEND_API_KEY = "test-resend-key";
  process.env.RESEND_FROM_EMAIL = "configured sender";
  globalThis.fetch = fetchImpl ?? (async () => new Response(JSON.stringify({ id: "re_test" }), { status: 200 }));
  const response = makeResponse();
  await handler(makeRequest(body, { ip, method }), response);
  return response;
}

const validSubmission = {
  name: "Avery Customer",
  email: "avery@example.com",
  service: "Web Development",
  budget: "$1,000",
  message: "A new website for our team.",
};

test.after(() => {
  globalThis.fetch = originalFetch;
  if (originalApiKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = originalApiKey;
  if (originalFrom === undefined) delete process.env.RESEND_FROM_EMAIL;
  else process.env.RESEND_FROM_EMAIL = originalFrom;
});

test("sends a formatted email and uses the customer's address for Reply-To", async () => {
  let sent;
  const response = await submit({
    ...validSubmission,
    name: "Avery <script>alert('x')</script>",
    message: "First line\nSecond <b>line</b>",
  }, {
    fetchImpl: async (url, options) => {
      assert.equal(url, "https://api.resend.com/emails");
      assert.equal(options.headers.Authorization, "Bearer test-resend-key");
      sent = JSON.parse(options.body);
      return new Response(JSON.stringify({ id: "re_accepted" }), { status: 200 });
    },
  });

  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.body, { success: true });
  assert.equal(sent.to[0], "htechifyteam@gmail.com");
  assert.equal(sent.subject, "New Project Inquiry - HTechify");
  assert.equal(sent.reply_to, "avery@example.com");
  assert.equal(sent.from, "configured sender");
  assert.match(sent.text, /Selected service: Web Development/);
  assert.match(sent.text, /Budget: \$1,000/);
  assert.match(sent.text, /Submitted at: .+ UTC/);
  assert.match(sent.html, /&lt;script&gt;/);
  assert.doesNotMatch(sent.html, /<script>/);
  assert.match(sent.html, /First line<br>Second &lt;b&gt;line&lt;\/b&gt;/);
});

test("rejects invalid email addresses without calling Resend", async () => {
  let called = false;
  const response = await submit({ ...validSubmission, email: "not-an-email" }, {
    fetchImpl: async () => {
      called = true;
      return new Response(JSON.stringify({ id: "unexpected" }), { status: 200 });
    },
  });

  assert.equal(response.statusCode, 400);
  assert.equal(called, false);
  assert.match(response.body.error, /valid email/i);
});

test("rejects missing required fields", async () => {
  const response = await submit({ name: "Avery", email: "", service: "", message: "" });
  assert.equal(response.statusCode, 400);
  assert.match(response.body.error, /required fields/i);
});

test("does not claim success when Resend rejects the request", async () => {
  const originalError = console.error;
  console.error = () => {};
  try {
    const response = await submit(validSubmission, {
      fetchImpl: async () => new Response(JSON.stringify({ message: "provider detail" }), { status: 503 }),
    });
    assert.equal(response.statusCode, 502);
    assert.equal(response.body.success, undefined);
    assert.doesNotMatch(response.body.error, /provider detail|test-resend-key/);
  } finally {
    console.error = originalError;
  }
});

test("fails safely when Resend credentials or sender are not configured", async () => {
  const savedKey = process.env.RESEND_API_KEY;
  const savedFrom = process.env.RESEND_FROM_EMAIL;
  const savedFetch = globalThis.fetch;
  let called = false;
  delete process.env.RESEND_API_KEY;
  delete process.env.RESEND_FROM_EMAIL;
  globalThis.fetch = async () => {
    called = true;
    return new Response(JSON.stringify({ id: "unexpected" }), { status: 200 });
  };
  try {
    const response = makeResponse();
    await handler(makeRequest(validSubmission), response);
    assert.equal(response.statusCode, 503);
    assert.equal(response.body.success, undefined);
    assert.equal(called, false);
  } finally {
    globalThis.fetch = savedFetch;
    if (savedKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = savedKey;
    if (savedFrom === undefined) delete process.env.RESEND_FROM_EMAIL;
    else process.env.RESEND_FROM_EMAIL = savedFrom;
  }
});

test("limits repeated submissions from one IP", async () => {
  let calls = 0;
  const fetchImpl = async () => {
    calls += 1;
    return new Response(JSON.stringify({ id: `re_${calls}` }), { status: 200 });
  };
  const ip = `198.51.100.${nextIp++}`;

  for (let index = 0; index < 5; index += 1) {
    assert.equal((await submit(validSubmission, { ip, fetchImpl })).statusCode, 200);
  }
  const limited = await submit(validSubmission, { ip, fetchImpl });
  assert.equal(limited.statusCode, 429);
  assert.ok(Number(limited.headers["Retry-After"]) > 0);
  assert.equal(calls, 5);
});

test("rejects a filled honeypot field", async () => {
  let called = false;
  const response = await submit({ ...validSubmission, website: "spam" }, {
    fetchImpl: async () => {
      called = true;
      return new Response(JSON.stringify({ id: "unexpected" }), { status: 200 });
    },
  });
  assert.equal(response.statusCode, 400);
  assert.equal(called, false);
});

test("rejects unsupported request methods", async () => {
  const response = await submit(validSubmission, { method: "GET" });
  assert.equal(response.statusCode, 405);
  assert.equal(response.headers.Allow, "POST");
});
