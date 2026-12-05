#!/usr/bin/env node
import { ask, team, definition, MCP_SERVER, MCP_SANDBOX, TEAM_PAGE } from "../index.js";

const VERSION = "0.1.0";
const HELP = `ai-recruiter ${VERSION}: the MetaDay AI Recruiter team

Usage:
  npx ai-recruiter                  Meet the AI Recruiter team
  npx ai-recruiter ask "<question>" Ask about the team, e.g. npx ai-recruiter ask "pricing"
  npx ai-recruiter mcp              Connect the team to Claude, Cursor or VS Code
  npx ai-recruiter --version | --help

Answers come from public metaday.ai pages only. No keys, no sign-in.
More: ${TEAM_PAGE}`;

function showTeam() {
  console.log(`The AI Recruiter team (AI recruitment team) by MetaDay\n\n${definition}\n`);
  for (const m of team) console.log(`  ${m.name.padEnd(6)} ${m.role}\n         ${m.does}\n`);
  console.log(`You stay in control: set what a good hire looks like up front, run it manual or on autopilot, and ask to see anyone, anytime.\n${TEAM_PAGE}`);
}

function showMcp() {
  console.log(`Connect the MetaDay AI Recruiter team over MCP

Claude (claude.ai or Claude Desktop): Settings > Connectors > Add custom connector
  Name: MetaDay   URL: ${MCP_SERVER}

Claude Code:
  claude mcp add --transport http metaday ${MCP_SERVER}

Cursor (~/.cursor/mcp.json):
${JSON.stringify({ mcpServers: { metaday: { url: MCP_SERVER } } }, null, 2)}

The real server needs a MetaDay company account (OAuth sign-in).
Try it first with sample data, no sign-in: ${MCP_SANDBOX}  (or: npx metaday sandbox)`);
}

async function main([cmd, ...rest]) {
  if (!cmd || cmd === "team") return showTeam();
  if (cmd === "--help" || cmd === "-h" || cmd === "help") return console.log(HELP);
  if (cmd === "--version" || cmd === "-v") return console.log(VERSION);
  if (cmd === "mcp") return showMcp();
  if (cmd === "ask") {
    const answers = await ask(rest.join(" "));
    if (!answers.length) return console.log(`No answer found. See ${TEAM_PAGE}`);
    for (const a of answers) console.log(`${a.title}\n  ${a.answer}\n  ${a.url}\n`);
    return;
  }
  throw new Error(`Unknown command "${cmd}". Run: npx ai-recruiter --help`);
}

main(process.argv.slice(2)).catch((err) => {
  console.error(`ai-recruiter: ${err.message}`);
  process.exit(1);
});
