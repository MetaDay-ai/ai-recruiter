// ai-recruiter: the MetaDay AI Recruiter team. No dependencies; Node 18+ (built-in fetch).
// Uses only public website data. No keys, no sign-in, nothing about any customer.
export const ASK_URL = "https://metaday.ai/ask";
export const MCP_SERVER = "https://mcp.metaday.ai/mcp";
export const MCP_SANDBOX = "https://mcp.metaday.ai/sandbox/mcp";
export const TEAM_PAGE = "https://www.metaday.ai/ai-recruiter-team";

export const definition =
  "An AI Recruiter team, also called an AI recruitment team, is a set of AI teammates that each own one part of hiring, led by one AI Recruiter, while the hiring team makes every decision.";

export const team = [
  { name: "Ryan", role: "AI Recruiter", does: "Leads the team. Calls candidates, wins the right people, books interviews and negotiates." },
  { name: "Scout", role: "AI talent finder", does: "Finds and ranks the right people against the criteria your team approves." },
  { name: "Mia", role: "Works in your browser", does: "Posts your jobs on the boards and handles browser work for you." },
  { name: "Coach", role: "AI career coach", does: "Prepares candidates before, during and after the process." },
  { name: "Nico", role: "AI interviewer", does: "Calls the people who fit, books them into your calendar, then joins your team interview and writes the notes." },
];

/** Ask a question about MetaDay's AI Recruiter team. Answers come from public website pages only. */
export async function ask(query, { limit = 3 } = {}) {
  if (!query || !String(query).trim()) throw new Error("Ask a question, e.g. ask(\"pricing\")");
  const url = `${ASK_URL}?query=${encodeURIComponent(String(query).trim())}`;
  const res = await fetch(url, { headers: { accept: "application/json", "user-agent": "ai-recruiter-npm/0.1.0" } });
  if (res.status === 429) throw new Error("Too many questions right now. Wait a minute and try again.");
  if (!res.ok) throw new Error(`The Ask service answered ${res.status}. Try again later.`);
  const data = await res.json();
  return (data.results || []).slice(0, limit).map((r) => ({ title: r.name, url: r.url, answer: r.description }));
}
