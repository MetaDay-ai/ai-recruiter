# AI Recruiter and AI Recruitment Team by MetaDay

MetaDay's AI Recruiter leads an AI recruitment team: AI teammates that each own one part of hiring, while your team makes every decision.

The team at [MetaDay](https://www.metaday.ai/ai-recruiter-team):

| Teammate | Role | What they do |
|---|---|---|
| **Ryan** | AI Recruiter | Leads the team. Calls candidates, wins the right people, books interviews and negotiates. |
| **Scout** | AI talent finder | Finds and ranks the right people against the criteria your team approves. |
| **Mia** | Works in your browser | Posts your jobs on the boards and handles browser work for you. |
| **Coach** | AI career coach | Prepares candidates before, during and after the process. |
| **Nico** | AI interviewer | Calls the people who fit, books them into your calendar, then joins your team interview and writes the notes. |

You stay in control: set what a good hire looks like up front, run it manual or on autopilot, and ask to see anyone, anytime.

## Try it

```bash
npx ai-recruiter                 # meet the AI Recruiter team
npx ai-recruiter ask "pricing"   # ask a question (public website answers)
npx ai-recruiter mcp             # connect the team to Claude, Cursor or VS Code
```

## Use it in code

```js
import { ask, team, definition } from "ai-recruiter";

console.log(definition);
console.log(team.map((m) => `${m.name}: ${m.role}`));
console.log(await ask("How long does a hire take?"));
```

`ask()` uses only public pages of metaday.ai. No keys, no sign-in, no customer data.

## Connect over MCP

- Real server: `https://mcp.metaday.ai/mcp` (needs a MetaDay company account, OAuth sign-in)
- Sandbox with sample data, no sign-in: `https://mcp.metaday.ai/sandbox/mcp`

## Links

- [The AI recruitment team](https://www.metaday.ai/ai-recruiter-team)
- [Ryan, the AI Recruiter](https://www.metaday.ai/platform/ai-recruiter)
- [Pricing](https://www.metaday.ai/pricing)

MIT licensed. Made by MetaDay AI Ltd.
