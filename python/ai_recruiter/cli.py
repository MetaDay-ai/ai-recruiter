import sys
from . import ask, TEAM, DEFINITION, TEAM_PAGE, MCP_SERVER, MCP_SANDBOX, __version__

HELP = f"""ai-recruiter {__version__}: the MetaDay AI Recruiter team

Usage:
  ai-recruiter                   Meet the AI Recruiter team
  ai-recruiter ask "<question>"  Ask about the team, e.g. ai-recruiter ask "pricing"
  ai-recruiter mcp               Connect the team to Claude, Cursor or VS Code

Answers come from public metaday.ai pages only. No keys, no sign-in.
More: {TEAM_PAGE}"""


def main(argv=None):
    args = sys.argv[1:] if argv is None else argv
    cmd = args[0] if args else "team"
    if cmd in ("-h", "--help", "help"):
        print(HELP)
    elif cmd in ("-v", "--version"):
        print(__version__)
    elif cmd == "team":
        print(f"The AI Recruiter team (AI recruitment team) by MetaDay\n\n{DEFINITION}\n")
        for m in TEAM:
            print(f"  {m['name']:<6} {m['role']}\n         {m['does']}\n")
        print(f"You stay in control: set what a good hire looks like up front, run it manual or on autopilot, and ask to see anyone, anytime.\n{TEAM_PAGE}")
    elif cmd == "mcp":
        print(f"Connect the MetaDay AI Recruiter team over MCP\n\nReal server (needs a MetaDay company account, OAuth sign-in): {MCP_SERVER}\n"
              f"Claude Code: claude mcp add --transport http metaday {MCP_SERVER}\nSandbox with sample data, no sign-in: {MCP_SANDBOX}")
    elif cmd == "ask":
        try:
            answers = ask(" ".join(args[1:]))
        except Exception as e:
            print(f"ai-recruiter: {e}", file=sys.stderr)
            return 1
        if not answers:
            print(f"No answer found. See {TEAM_PAGE}")
        for a in answers:
            print(f"{a['title']}\n  {a['answer']}\n  {a['url']}\n")
    else:
        print(f'Unknown command "{cmd}". Run: ai-recruiter --help', file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
