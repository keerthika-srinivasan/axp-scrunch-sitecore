export default function Home() {
  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 640, margin: "60px auto", padding: "0 20px" }}>
      <h1>AXP-style agent rendering demo</h1>
      <p>
        Visit <code>/careers</code> with a normal browser to see the human render path,
        or run <code>npm run test:agents</code> to see the agent render path triggered
        by a spoofed <code>GPTBot</code> user-agent.
      </p>
      <p>See the README for the full walkthrough.</p>
    </main>
  );
}
