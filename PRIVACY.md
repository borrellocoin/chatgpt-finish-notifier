# Privacy Policy

**ChatGPT Finish Notifier** v1.0.0  
**Last updated:** 2026-07-11

This extension is designed to operate entirely within your browser. It does not collect, store, or transmit personal data.

## Summary

| Topic | Status |
| ----- | ------ |
| Data collection | **None** |
| Telemetry | **None** |
| Tracking | **None** |
| Analytics | **None** |
| Cookies | **None** |
| Remote servers | **None** |
| External APIs | **None** |

## What the extension does

The extension injects a content script on `https://chatgpt.com/*` to observe page changes and play a local sound when ChatGPT finishes generating a response.

All processing happens locally in your browser. No data leaves your device.

## What the extension does NOT do

- Does not collect user data
- Does not record browsing history
- Does not read or transmit chat messages
- Does not send analytics or telemetry
- Does not set or read cookies
- Does not contact remote servers
- Does not call external APIs
- Does not use a background service or cloud backend

## Permissions

The extension requests access only to `https://chatgpt.com/*` so the content script can run on ChatGPT pages.

This permission is required for the extension to function. It is not used to extract or export data.

## Audio

The notification sound (`audio/ding.mp3`) is bundled with the extension and played locally. No audio data is uploaded or shared.

## Data storage

The extension does not persist user data. Runtime state exists only in memory while ChatGPT tabs are open.

## Third parties

This extension is not affiliated with OpenAI or ChatGPT. It does not integrate with third-party analytics, advertising, or tracking services.

## Changes to this policy

If this policy changes, the update will be documented in the repository changelog and reflected in future releases.

## Contact

For privacy questions, open an issue in the project repository once it is published, or contact the maintainer through the channel listed on the Mozilla Add-ons listing.
