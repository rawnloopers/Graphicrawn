// Answers questions from content.js by matching words. Used while no AI is connected,
// and whenever the AI cannot answer.
import { profile, services, studio, timo, capstones, projects, skills, certificates, eligibility, experience, education } from "./content.js";

const words = (text) => text.toLowerCase().match(/[a-z0-9.+#]+/g)?.map((w) => w.replace(/\.+$/, "")) ?? [];
const list = (items) => new Intl.ListFormat("en").format(items);
const byRole = (role) => list(projects.filter((p) => p.roles.includes(role)).map((p) => (p.status ? `${p.title} (${p.status.toLowerCase()})` : p.title)));
const skillText = (title) => skills.find((s) => s.title === title)?.text ?? "";

const common = new Set("a about an and any are as at be by can com did do does for from get has have he her his how i in is it job know me my of on or rawnn ron rhasdy ilupa she tell that the their them there they this to use used was web what when where which who with work worked you your worked do kind of local much any good many ever system website project projects practice student students systems".split(" "));

// Checked in order, so the more specific topics come first.
const topics = [
  { match: /\b(services?|offers?|help)\b/, answer: () => `${services.map((s) => `${s.title}: ${s.text}`).join("\n")}\nTo ask about a project, email ${profile.email}.` },
  { match: /\b(contact|email|e-mail|hire|touch|reach|message|available|linkedin|github|instagram)\b/, answer: () => `Email ${profile.email} or ${profile.otherEmail}. You can also find ${profile.firstName} on ${list(profile.links.map((l) => l.label))}, linked at the bottom of this page.` },
  { match: /\b(cv|resume|résumé)\b/, answer: () => "Open CV in the menu. You can choose a general, developer, QA tester or designer version and save it as a PDF." },
  { match: /\b(certificates?|certifications?|certified|eligibility|civil service|scholar|scholarship)\b/, answer: () => [...certificates, ...eligibility].map((c) => `${[c.title, c.issuer].filter(Boolean).join(", ")}${c.status ? ` (${c.status})` : ""}`).join("\n") },
  { match: /\b(study|studying|degree|education|school|university degree|master'?s?|bachelor'?s?|msit|bsit|graduated?)\b/, answer: () => education.map((e) => `${e.title}, ${e.place}${e.dates ? `, ${e.dates}` : ""}`).join("\n") },
  { match: /\b(agile|scrum|lead|leader|leadership|project manag\w*)\b/, answer: () => skillText("Managing projects") },
];
const jobs = () => experience.map((e) => `${e.title}, ${e.place}, ${e.dates}`).join("\n");
const roles = [
  { match: /\b(ai|artificial|intelligence|llms?|agents?)\b/, answer: () => `${skillText("Artificial intelligence")}\nProjects: ${list(["AMIGO AI", "Job Finder", "Local RAG and NLP system", "AI agents"].filter((t) => projects.some((p) => p.title === t)))}.` },
  { match: /\b(worked|jobs?|career|history|employers?|experience|background)\b/, answer: jobs },
  { match: /\b(test|tests|tested|testing|tester|qa|quality|automation|debug|debugging|bugs?)\b/, answer: () => `Projects tested: ${byRole("Tested")}.\n${skillText("Testing")}` },
  { match: /\b(design|designs|designed|designer|designing|ux|ui|logo|logos|branding|graphics?)\b/, answer: () => `Projects designed: ${byRole("Designed")}.\n${skillText("Designing")}` },
  { match: /\b(build|built|building|develop|developed|developer|development|code|coding|program|programming|frontend|backend|full-?stack)\b/, answer: () => `Projects built: ${byRole("Built")}.\n${skillText("Building")}` },
  { match: /\b(skills?|tools?|technolog(y|ies)|stack|languages?)\b/, answer: () => skills.map((s) => `${s.title}: ${s.text}`).join("\n") },
  { match: /\b(projects?|portfolio|work)\b/, answer: () => `Projects on this site: ${list(projects.filter((p) => p.work !== false).map((p) => p.title))}.` },
  { match: /\b(who|about|yourself|rawnn|ron|rhasdy|ilupa)\b/, answer: () => `${profile.about} ${profile.lead}` },
];

export function lookUp(question) {
  const text = question.toLowerCase();
  const asked = words(question).filter((w) => !common.has(w));

  if (/\b(drones?|videos?|films?|filming|travel|landtao|tiktok|facebook)\b/.test(text)) {
    return `${studio.text} See the Studio page, or @${studio.tiktok} on TikTok.`;
  }

  if (/\bcapstones?\b/.test(text)) {
    return `${timo.name}: ${timo.role}\n${capstones.role} The systems: ${list(capstones.groups.flatMap((g) => g.systems.map((s) => s.title)))}.`;
  }

  const role = roles.find((r) => r.match.test(text));
  if (role && asked.every((w) => roles.some((r) => r.match.test(w)))) {
    const topic = topics.find((t) => t.match.test(text));
    return (topic || role).answer();
  }

  const project = projects.find((p) => words(p.title).some((w) => !common.has(w) && asked.includes(w)));
  if (project) return `${project.title}: ${project.text}`;

  const topic = topics.find((t) => t.match.test(text));
  if (topic) return topic.answer();

  const job = experience.filter((e) => words(e.place).some((w) => !common.has(w) && asked.includes(w)));
  if (job.length) return job.map((e) => `${e.title}, ${e.place}, ${e.dates}. ${e.points.join(" ")}`).join("\n");

  // A named tool, such as React or Figma
  const tools = asked.filter((w) => !roles.some((r) => r.match.test(w)));
  const skill = skills.find((s) => words(`${s.title} ${s.text}`).some((w) => tools.includes(w)));
  if (skill) return `Yes, that is listed under ${skill.title.toLowerCase()}. ${skill.text}`;

  return `This site doesn’t say. Email ${profile.email} to ask directly.`;
}
