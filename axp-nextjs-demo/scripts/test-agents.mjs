// Hits a running local dev server (npm run dev) with a human UA and a spoofed
// GPTBot UA, and prints the x-render-mode header plus a snippet of the body
// for each, so you can see the two render paths side by side.

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const PATH = "/careers";

const cases = [
  {
    label: "Human browser",
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
  },
  {
    label: "AI agent (spoofed GPTBot)",
    userAgent: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.1; +https://openai.com/gptbot",
  },
];

async function run() {
  console.log(`Testing ${BASE_URL}${PATH}\n`);

  for (const { label, userAgent } of cases) {
    const res = await fetch(`${BASE_URL}${PATH}`, {
      headers: { "user-agent": userAgent },
    });
    const renderMode = res.headers.get("x-render-mode");
    const body = await res.text();
    const snippet = body.replace(/\s+/g, " ").slice(0, 220);

    console.log(`--- ${label} ---`);
    console.log(`x-render-mode: ${renderMode}`);
    console.log(`body starts: ${snippet}...\n`);
  }
}

run().catch((err) => {
  console.error("Test failed. Is `npm run dev` running in another terminal?");
  console.error(err);
  process.exit(1);
});
