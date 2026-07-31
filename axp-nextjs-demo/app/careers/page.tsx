// Stage 3: Transformation. One content fetch, two render paths.
// Both paths carry the same information — this is the semantic parity requirement.

import { headers } from "next/headers";
import { getCareersContent, type CareersContent, type Role } from "@/lib/sitecore-content";

export default async function CareersPage() {
  const renderMode = (await headers()).get("x-render-mode");
  const content = await getCareersContent(); // same structured content, both paths

  if (renderMode === "agent") {
    return <AgentRender content={content} />;
  }

  return <HumanRender content={content} />;
}

// Agent path: token-light, semantically rich, no client JS, no chrome.
function AgentRender({ content }: { content: CareersContent }) {
  return (
    <article>
      <h1>{content.title}</h1>
      <p>{content.summary}</p>

      {/* JSON-LD structured data — the highest-value signal for a model */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: content.title,
            description: content.summary,
            datePosted: content.datePosted,
            hiringOrganization: {
              "@type": "Organization",
              name: content.company,
            },
          }),
        }}
      />

      <section>
        <h2>Open roles</h2>
        <ul>
          {content.roles.map((role) => (
            <li key={role.id}>
              {role.title} — {role.location}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

// Human path: full experience — nav, personalization, interactivity, client JS.
function HumanRender({ content }: { content: CareersContent }) {
  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 640, margin: "40px auto", padding: "0 20px" }}>
      <SiteNav />
      <h1>{content.title}</h1>
      <p>{content.summary}</p>
      <RolesGrid roles={content.roles} />
      <SiteFooter />
    </main>
  );
}

// -- stand-ins for existing Sitecore JSS/Next.js components --
function SiteNav() {
  return (
    <nav style={{ marginBottom: 20, borderBottom: "1px solid #ddd", paddingBottom: 10 }}>
      <strong>Acme Corp</strong> · Home · Careers · Contact
    </nav>
  );
}

function SiteFooter() {
  return (
    <footer style={{ marginTop: 40, borderTop: "1px solid #ddd", paddingTop: 10, fontSize: 13, color: "#666" }}>
      © Acme Corp. Human-rendered path (nav, personalization, and client JS included).
    </footer>
  );
}

function RolesGrid({ roles }: { roles: Role[] }) {
  return (
    <ul>
      {roles.map((role) => (
        <li key={role.id}>
          {role.title} — {role.location}
        </li>
      ))}
    </ul>
  );
}
