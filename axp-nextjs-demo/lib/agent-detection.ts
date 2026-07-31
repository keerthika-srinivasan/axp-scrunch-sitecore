// Stage 1 of the AXP pattern: classify the requester before anything renders.
// Swap this list out for a live feed (e.g. Scrunch's detection service) in production.

const AI_AGENT_PATTERNS: RegExp[] = [
  /GPTBot/i,
  /ChatGPT-User/i,
  /PerplexityBot/i,
  /ClaudeBot/i,
  /Claude-Web/i,
  /Google-Extended/i,
  /Bytespider/i,
  /CCBot/i,
  /anthropic-ai/i,
  /cohere-ai/i,
  /Amazonbot/i,
  /Applebot-Extended/i,
];

export function isAIAgent(userAgent: string | null): boolean {
  if (!userAgent) return false;
  return AI_AGENT_PATTERNS.some((pattern) => pattern.test(userAgent));
}

export function classifyRequest(userAgent: string | null) {
  return {
    isAgent: isAIAgent(userAgent),
    userAgent: userAgent ?? "unknown",
  };
}
