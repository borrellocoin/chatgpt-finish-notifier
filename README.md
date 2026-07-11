# ChatGPT Finish Notifier

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Firefox](https://img.shields.io/badge/Firefox-142%2B-orange.svg)
![Manifest](https://img.shields.io/badge/Manifest-V3-blue.svg)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-lint-green.svg)

Firefox extension (Manifest V3) that plays a sound when ChatGPT finishes generating a complete response on [chatgpt.com](https://chatgpt.com).

All processing happens locally in your browser. No data collection, no telemetry, no remote servers.

## Features

- Plays a notification sound once per completed response
- Detects generation start and end via `MutationObserver` (no polling)
- Does not play audio while ChatGPT is still typing
- Resets automatically when a new response starts
- Works only on `https://chatgpt.com/*`
- No external libraries
- No tracking or analytics

## Screenshot

> Screenshot placeholder — add an image showing the extension active on ChatGPT before the first public release.

## Requirements

- **Firefox Desktop 142 or later**
- **Manifest V3**
- Access to [https://chatgpt.com](https://chatgpt.com)

## Project structure

```
chatgpt_finish_notifier/
├── manifest.json
├── content.js
├── VERSION
├── audio/
│   └── ding.mp3
├── icons/
│   ├── icon-16.png
│   ├── icon-32.png
│   ├── icon-48.png
│   ├── icon-96.png
│   └── icon-128.png
├── .github/
│   ├── workflows/
│   │   └── lint.yml
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── PULL_REQUEST_TEMPLATE.md
├── README.md
├── CHANGELOG.md
├── LICENSE
├── PRIVACY.md
├── SECURITY.md
├── CONTRIBUTING.md
└── CODE_OF_CONDUCT.md
```

## How it works

1. A content script is injected on `https://chatgpt.com/*`.
2. A `MutationObserver` watches DOM changes.
3. When the **Stop generating** button or streaming indicators appear, generation is considered active.
4. When all indicators disappear, generation is considered complete.
5. `audio/ding.mp3` is played **once** per response.

## Installation

### Temporary installation (development)

1. Open Firefox and go to `about:debugging`.
2. Click **This Firefox**.
3. Click **Load Temporary Add-on**.
4. Select `manifest.json` from this project.
5. Open [https://chatgpt.com](https://chatgpt.com) and send a message.

The extension is removed when Firefox closes. Repeat the steps above to reload it.

### Install from source folder

Same steps as temporary installation. Useful while developing or testing local changes.

### Install signed XPI (permanent)

For everyday use, install a **Mozilla-signed** `.xpi`:

1. Download `ChatGPT_Finish_Notifier.xpi` from the project releases page once published.
2. Open Firefox and go to `about:addons`.
3. Open the gear menu and choose **Install Add-on From File**.
4. Select the downloaded `.xpi` file.
5. Confirm installation.

Signed extensions from Mozilla Add-ons do not require changing `about:config`.

## Build

### Lint

```bash
npx web-ext lint
```

Expected result: **0 errors, 0 warnings**.

### Package XPI

```bash
zip -r ChatGPT_Finish_Notifier.xpi \
  manifest.json \
  content.js \
  audio/ding.mp3 \
  icons/icon-16.png \
  icons/icon-32.png \
  icons/icon-48.png \
  icons/icon-96.png \
  icons/icon-128.png
```

The generated `.xpi` is a build artifact and is excluded from Git via `.gitignore`.

## Change the notification sound

1. Prepare an MP3 file.
2. Replace `audio/ding.mp3`.
3. Reload the extension in `about:debugging`.
4. Refresh the ChatGPT tab.

Recommended duration: **0.2 – 1 second**.

## Debug

### Confirm the extension is active

1. Open `about:debugging` → **This Firefox**.
2. Verify **ChatGPT Finish Notifier** is listed without errors.
3. Open the ChatGPT page console (`F12` → **Console**).
4. Look for:

   ```
   [ChatGPT Finish Notifier] Attivo su https://chatgpt.com/...
   ```

### Check generation detection

While ChatGPT is generating a response:

```javascript
document.querySelector('button[aria-label="Stop generating"]');
document.querySelectorAll('.result-streaming');
```

### Expected completion log

```
[ChatGPT Finish Notifier] Generazione completata: suono riprodotto.
```

### Common issues

- **No sound:** interact with the page first; browsers may block autoplay.
- **No detection:** reload the extension and refresh ChatGPT.
- **DOM changes:** if OpenAI updates the UI, selectors in `content.js` may need maintenance.

## FAQ

### Does this extension collect data?

No. See [PRIVACY.md](PRIVACY.md).

### Does it work offline?

It requires an open ChatGPT tab in Firefox. It does not call external services.

### Does it work on Firefox Android?

No. Desktop Firefox only.

### Does it work on Chrome?

No. This project targets Firefox Manifest V3.

### Why Firefox 142+?

The manifest uses Mozilla's built-in data collection consent format, supported from Firefox 142 onward on all platforms where the extension may be evaluated.

### Can I use my own sound?

Yes. Replace `audio/ding.mp3` and reload the extension.

### Will it play twice for the same response?

No. The extension plays the sound once per completed response.

## Roadmap

- [ ] Publish repository on GitHub
- [ ] Submit signed build to Mozilla Add-ons (AMO)
- [ ] Add release screenshot to README
- [ ] Add `homepage_url` to `manifest.json` after repository publication
- [ ] Monitor ChatGPT DOM changes and update selectors if needed

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

See [SECURITY.md](SECURITY.md).

## License

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 DeepWarrior
