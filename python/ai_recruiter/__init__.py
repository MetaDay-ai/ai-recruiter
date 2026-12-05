"""ai-recruiter: the MetaDay AI Recruiter team. Standard library only.
Uses only public website data. No keys, no sign-in, nothing about any customer."""
import json
import urllib.parse
import urllib.request

__version__ = "0.1.0"
ASK_URL = "https://metaday.ai/ask"
MCP_SERVER = "https://mcp.metaday.ai/mcp"
MCP_SANDBOX = "https://mcp.metaday.ai/sandbox/mcp"
TEAM_PAGE = "https://www.metaday.ai/ai-recruiter-team"

DEFINITION = (
    "An AI Recruiter team, also called an AI recruitment team, is a set of AI teammates that each own "
    "one part of hiring, led by one AI Recruiter, while the hiring team makes every decision."
)

TEAM = [
    {"name": "Ryan", "role": "AI Recruiter", "does": "Leads the team. Calls candidates, wins the right people, books interviews and negotiates."},
    {"name": "Scout", "role": "AI talent finder", "does": "Finds and ranks the right people against the criteria your team approves."},
    {"name": "Mia", "role": "Works in your browser", "does": "Posts your jobs on the boards and handles browser work for you."},
    {"name": "Coach", "role": "AI career coach", "does": "Prepares candidates before, during and after the process."},
    {"name": "Nico", "role": "AI interviewer", "does": "Calls the people who fit, books them into your calendar, then joins your team interview and writes the notes."},
]


def ask(query, limit=3):
    """Ask a question about MetaDay's AI Recruiter team. Answers come from public website pages only."""
    q = str(query or "").strip()
    if not q:
        raise ValueError('Ask a question, e.g. ask("pricing")')
    url = ASK_URL + "?query=" + urllib.parse.quote(q)
    req = urllib.request.Request(url, headers={"Accept": "application/json", "User-Agent": "ai-recruiter-pypi/" + __version__})
    with urllib.request.urlopen(req, timeout=20) as res:
        data = json.load(res)
    return [{"title": r.get("name"), "url": r.get("url"), "answer": r.get("description")} for r in data.get("results", [])[:limit]]
