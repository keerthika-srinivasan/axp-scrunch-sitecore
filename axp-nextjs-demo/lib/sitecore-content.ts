// Stage 2 output consumed here: one structured content model, no forking upstream.
// In production this calls Sitecore's Layout Service / GraphQL endpoint.
// Falls back to mock data so this repo runs standalone without a live Sitecore instance.

export type Role = { id: string; title: string; location: string };

export type CareersContent = {
  title: string;
  summary: string;
  datePosted: string;
  company: string;
  roles: Role[];
};

const MOCK_CONTENT: CareersContent = {
  title: "Careers",
  summary:
    "Join our team building composable digital experiences across web, mobile, and emerging AI-agent channels.",
  datePosted: new Date().toISOString().split("T")[0],
  company: "Acme Corp",
  roles: [
    { id: "role-1", title: "Senior Sitecore Engineer", location: "Remote" },
    { id: "role-2", title: "Platform Architect", location: "London, UK" },
    { id: "role-3", title: "Frontend Engineer, JSS/Next.js", location: "Chennai, IN" },
  ],
};

export async function getCareersContent(): Promise<CareersContent> {
  const endpoint = process.env.SITECORE_LAYOUT_SERVICE_URL;

  if (!endpoint) {
    return MOCK_CONTENT;
  }

  const res = await fetch(endpoint, { next: { revalidate: 60 } });
  if (!res.ok) {
    throw new Error(`Sitecore Layout Service returned ${res.status}`);
  }
  return res.json();
}
