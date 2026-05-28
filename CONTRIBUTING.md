# Contributing

## Environment setup

No build step or package manager is required. The extension is plain HTML, CSS, and JavaScript.

You will need:

- [Firefox](https://www.mozilla.org/firefox/) (version 77 or later)
- A running [Memos](https://github.com/usememos/memos) instance
- A running [mortis](https://github.com/mudkipme/mortis) instance connected to that Memos instance

The quickest way to spin up both services is with Docker Compose. See the mortis repository for an example `docker-compose.yml` that runs both together.

Once the services are up, generate an access token in Memos under **Settings → API Tokens**. You will use this token when configuring the extension during testing.

## Testing the extension

Load the extension as a temporary add-on in Firefox:

1. Open `about:debugging` in Firefox.
2. Click **This Firefox** in the left sidebar.
3. Click **Load Temporary Add-on…**.
4. Select `manifest.json` from this repository.

The extension will remain loaded until Firefox is closed. To reload it after making changes, click the **Reload** button next to the extension on the `about:debugging` page.

After loading:

1. Click the extension icon in the toolbar to open the popup.
2. Click **Settings** and enter your mortis hostname and Memos API token.
3. Click **Test connection** to verify the credentials, then **Save**.
4. Navigate to any page and click the extension icon. The popup should display a success message and a new memo should appear in your Memos instance.

Test the following cases before submitting a pull request:

- Saving a memo successfully
- Clicking the icon before the extension is configured (should show the "Not configured" state)
- Entering an incorrect hostname or token (the "Test connection" button should report a failure)
- Clicking the icon when the mortis server is unreachable (should show "Connection failed")

## Bundling for Mozilla submission

Mozilla requires a zip archive of the extension source. Run the following from the repository root:

```bash
zip -r memos-quick-note.zip . \
  --exclude "*.git*" \
  --exclude "*.DS_Store" \
  --exclude "memos-quick-note.zip" \
  --exclude "CONTRIBUTING.md"
```

Upload `memos-quick-note.zip` on the [Add-on Developer Hub](https://addons.mozilla.org/developers/) when creating or updating the submission. Because the extension contains no build step or minification, the source zip is identical to the submission zip; Mozilla's reviewer checklist does not require a separate source upload for this extension.
