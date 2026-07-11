# Security Policy

## Supported versions

| Version | Supported |
| ------- | --------- |
| 1.0.x   | Yes       |

## Reporting a vulnerability

If you discover a security issue, please report it responsibly.

**Do not** open a public GitHub issue for security vulnerabilities.

Instead:

1. Open a GitHub Security Advisory once the repository is published, if available
2. Or contact the maintainer privately through GitHub

Please include:

- A clear description of the issue
- Steps to reproduce
- Potential impact
- Suggested fix, if you have one

## Response timeline

- Initial acknowledgement: within 7 days
- Status update: within 14 days
- Fix or mitigation plan: as soon as reasonably possible

## Scope

Security reports related to the following are in scope:

- Unexpected data exfiltration
- Permission escalation
- Unsafe resource loading
- Content script behavior that exposes user data outside the browser

Out of scope:

- Social engineering attacks against ChatGPT users
- Vulnerabilities in ChatGPT itself
- Issues requiring physical access to the user's machine

## Security model

This extension:

- Runs only on `https://chatgpt.com/*`
- Does not communicate with remote servers
- Does not collect or transmit user data
- Uses a local audio file bundled with the extension

See [PRIVACY.md](PRIVACY.md) for more details.
