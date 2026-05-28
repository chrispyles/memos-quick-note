# Memos Quick Note

A Firefox extension that saves the current page as a memo with one click. It uses [mortis](https://github.com/mudkipme/mortis) to post notes to a self-hosted [Memos](https://github.com/usememos/memos) instance, creating a memo with the page title as the heading and the URL as the body.

**[Install from Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/memos-quick-note/)**

## Dependencies

- **[Memos](https://github.com/usememos/memos)** — the self-hosted, open-source note-taking service where your memos are stored.
- **[mortis](https://github.com/mudkipme/mortis)** — a self-hosted server that exposes a Memos 0.21.0-compatible REST API, which this extension uses to create memos.

Both services must be running and accessible before configuring the extension.

## Setup

1. Deploy Memos and mortis (see each project's documentation for Docker instructions).
2. In Memos, go to **Settings → API Tokens** and generate an access token.
3. Install the extension and open its **Settings** page.
4. Enter the base URL of your mortis instance (e.g. `https://mortis.example.com`) and your Memos access token.
5. Click **Test connection** to verify, then **Save**.

After setup, clicking the extension icon on any page will immediately create a memo and display a success or failure message.

## Usage

Click the extension icon on any page. The extension will:

1. Read the current tab's title and URL.
2. POST a new memo to your mortis instance formatted as:
   ```
   # Page Title

   https://page-url
   ```
3. Show a small popup confirming success or displaying an error.

The default visibility for new memos (Private, Protected, or Public) can be changed in Settings.

## Privacy

All network requests go exclusively to your configured mortis hostname. No data is sent to any third party.

## Built with

This project was built with [Claude Code](https://claude.ai/code).
