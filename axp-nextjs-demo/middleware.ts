// Runs at the edge, before the origin. This is the AXP "detection" stage.

import { NextRequest, NextResponse } from "next/server";
import { classifyRequest } from "./lib/agent-detection";

export function middleware(request: NextRequest) {
  const userAgent = request.headers.get("user-agent");
  const { isAgent } = classifyRequest(userAgent);

  const response = NextResponse.next();

  // Tag the request so the page component knows which render path to take.
  // Human traffic is left completely untouched (Stage 3: Isolation).
  response.headers.set("x-render-mode", isAgent ? "agent" : "human");

  return response;
}

export const config = {
  // Apply to page routes only, skip static assets and API routes.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
