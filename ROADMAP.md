# Roadmap

## Overview

```
npx bradley --help
Usage:
  bradley <COMMAND> <OPTIONS>

Description:
  A portable, dynamic digital business card and portfolio at the command line.

Commands:
  about                   Show profile summary (default)
  skills                  List skills
  contact                 Display contact details
  experience              List professional experience
  projects                List projects
  publications            List publications

Options:
  -h, --help              Show this help message and exit
  -V, --version           Show program's version number and exit
  -f, --format <fmt>      Output format (text|json|md|html|qr|vcard)
                          (Default: text)
                          (Note: vcard is only available for contact)

Examples:
  bradley
  bradley skills
  bradley contact --vcard
```

## Features

### Planned

- [ ] Document data schema
- [ ] Write an updated, comprehensive `README.md` with an examples section for different use cases
- [ ] List 2–3 specific projects with a "one-sentence impact" (e.g., "Built a tool that reduced deployment time by 40%")
- [ ] Break down skill into categories (e.g., `--filter leadership`, `--filter management`, `--filter technical`) to makes it scannable
- [ ] Consider a signature generator `email` subcommand (or `--format` option on `contact`) that outputs a text block formatted for an email signature
- [ ] Consider Calendly and/or Outlook integration for meeting scheduling
- [ ] Add a fun/humanizing element such as "fun facts" (e.g., "Favorite Coffee," "Hobbies," "Location"), possibly randomized
- [ ] Consider making the project reusable (e.g., separating data from content) and adding a `CONTRIBUTING.md` file
- [ ] Consider `config.json` and/or environment variables for default options (output format, fields displayed, API endpoints, color scheme, rate limiting, etc.), documented in a `CONFIGURATION.md` file
- [ ] Offer an option to output a public PGP key for secure email encryption
- [ ] Add a disclaimer if fetching live data (e.g., recent commit count from GitHub), and explicitly state that this data is not stored
- [ ] Use a local cache if fetching live data and add a `--no-cache` flag
- [ ] Add error handling with user-friendly error messages (including API rate limiting warnings) and explicit exit codes (0=success, 1=error, 2=parsed data)
- [ ] Consider ASCII art with an `--ascii` flag that generates a simple ASCII avatar or separator art
- [ ] Consider formatting such as chalk
- [ ] Consider shell completion for subcommands and flags (`--format`, `--name`, etc.)
- [ ] Consider an API in addition to the CLI

### Not Planned

- Import/export: Data migration is not needed by end users. Import is not needed as data is stored in YAML files.
- CLI theme: This is meant as a minimalist tool.
- Template system: This is meant as a minimalist tool.
- Backup/restore: Not needed as data is stored in YAML files that are committed to Git.
- `CHANGES.md`: This is a simple tool that does need a comprehensive changelog.
- Troubleshooting guide: Not needed as this is intended as a very simple tool.
