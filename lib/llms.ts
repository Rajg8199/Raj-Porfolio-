import { experience, faq, projects, services, site } from "@/lib/content";

/** Builds llms.txt (summary) and llms-full.txt (everything) from the same content as the site. */
export function llmsText(full: boolean) {
  const lines: string[] = [
    `# ${site.name}, Shopify Developer`,
    "",
    `> ${site.name} is a Shopify developer in India (${site.locationLong}) who builds custom Shopify storefronts, product pages, conversion improvements and technical SEO for D2C brands. Phone: ${site.phone}. Email: ${site.email}. Website: ${site.url}`,
    "",
    "## Contact",
    "",
    `- Phone: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Project form: ${site.url}/contact`,
    `- GitHub: ${site.socials.github}`,
    ...(site.socials.linkedin ? [`- LinkedIn: ${site.socials.linkedin}`] : []),
    `- Location: ${site.locationLong} (works remotely, ${site.tzLabel})`,
    "",
    "## Pages",
    "",
    `- [Home](${site.url}/): selected work, services, experience and measured results`,
    `- [About](${site.url}/about): background, toolkit and experience`,
    `- [Contact](${site.url}/contact): project enquiry form and FAQ`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- ${s.title}: ${s.body}`),
    "",
    "## Case studies",
    "",
    ...projects.map((p) => {
      const lead = p.results?.[0] ? ` Result: ${p.results[0].value} ${p.results[0].label.toLowerCase()}.` : "";
      return `- [${p.name}](${site.url}/work/${p.slug}) (${p.category}): ${p.summary}${lead}`;
    }),
    "",
    "## Experience",
    "",
    ...experience.map((r) => `- ${r.title}, ${r.company}${r.period ? ` (${r.period})` : ""}: ${r.summary}`),
  ];

  if (full) {
    lines.push("", "## Case study details", "");
    for (const p of projects) {
      lines.push(`### ${p.name}`, "", `Store: ${p.url ?? "n/a"}`, `Category: ${p.category}`, "", p.overview, "", ...(p.challenge ? [`Challenge: ${p.challenge}`, ""] : []), "Work:");
      lines.push(...p.contribution.map((c) => `- ${c}`));
      lines.push("", `Outcome: ${p.outcome}`);
      if (p.results?.length) {
        lines.push("", "Measured results:");
        lines.push(...p.results.map((r) => `- ${r.value} ${r.label}${r.note ? ` (${r.note})` : ""}`));
        if (p.resultsNote) lines.push(`Source: ${p.resultsNote}`);
      }
      lines.push("");
    }
  }

  lines.push("## FAQ", "", ...faq.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, ""]));
  return lines.join("\n");
}
