# Contributing to ChatGPT Finish Notifier

Thank you for your interest in contributing. This project is a small, focused Firefox extension. Contributions that improve reliability, documentation, packaging, or accessibility are welcome.

## Before you start

1. Read the [README](README.md) to understand the project scope.
2. Review [PRIVACY.md](PRIVACY.md) and [SECURITY.md](SECURITY.md).
3. Check open issues and pull requests once the repository is published on GitHub.

## Ways to contribute

- Report bugs using the bug report template
- Suggest features using the feature request template
- Improve documentation
- Improve DOM detection robustness without changing the core behavior
- Add translations for documentation
- Improve packaging, linting, or release automation

## Development setup

1. Clone the repository after it is published on GitHub:

   ```bash
   git clone <repository-url>
   cd chatgpt_finish_notifier
   ```

2. Load the extension temporarily in Firefox:

   - Open `about:debugging`
   - Click **This Firefox**
   - Click **Load Temporary Add-on**
   - Select `manifest.json`

3. Run lint locally:

   ```bash
   npx web-ext lint
   ```

4. Build the XPI locally:

   ```bash
   zip -r ChatGPT_Finish_Notifier.xpi manifest.json content.js audio/ding.mp3 icons/
   ```

## Coding guidelines

- Do not add external libraries unless there is a strong reason
- Keep the extension local-only: no remote servers, analytics, or telemetry
- Prefer small, readable changes over large refactors
- Comment only non-obvious logic
- Match the existing code style

## Pull request process

1. Fork the repository and create a branch from `main`
2. Make focused changes
3. Run `npx web-ext lint` and ensure there are no errors or warnings
4. Update `CHANGELOG.md` under **Unreleased** if the change is user-facing
5. Open a pull request using the provided template
6. Describe how you tested the change on Firefox

## Scope boundaries

Please avoid pull requests that:

- Add tracking, analytics, or remote APIs
- Change the extension into a general-purpose ChatGPT tool
- Introduce unnecessary dependencies
- Break Firefox MV3 compatibility

## Questions

If you are unsure whether a change fits the project, open an issue before starting large work.
