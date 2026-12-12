# Chrome Web Store listing

Copy these into the Developer Dashboard when submitting.

## Package

Run `./package.sh` and upload `dist/gmail-dock-badge-<version>.zip`.
Bump `version` in `extension/manifest.json` for every update.

## Store listing tab

- **Name** (from the manifest): Unread Dock Badge for Gmail (Mac)
- **Summary** (from the manifest): Shows your Gmail unread count on the Gmail
  app's Mac Dock icon and bounces it when new mail arrives. Nothing leaves your Mac.
- **Category:** Productivity → Communication (pick "Communication" if offered,
  else "Productivity")
- **Language:** English
- **Description:**

  Installed Gmail as an app from Chrome on your Mac? This makes it behave like a
  real mail app in your Dock.

  • Shows your unread Inbox count as a red badge on the Gmail Dock icon
  • Bounces the Dock icon once when new mail arrives while you're in another app
  • Works with Gmail installed as an app from Chrome, Brave or Edge

  How to use it:
  1. Open mail.google.com in Chrome and install it as an app (install icon in
     the address bar, or ⋮ → Cast, save and share → Install page as app).
  2. Add this extension.
  3. Quit and reopen the Gmail app. Keep it open in the background.

  Private by design: no permissions, no network requests, no data stored. The
  extension reads one number, your unread count, from the open Gmail page.
  Open source (MIT): https://github.com/benjaminrbarnes/gmail-dock-badge-mac

  Found a bug or have an idea? Please open an issue on GitHub and I'll take a
  look: https://github.com/benjaminrbarnes/gmail-dock-badge-mac/issues
  Bug reports, feature requests and pull requests are all welcome.

  Not affiliated with Google. Gmail is a trademark of Google LLC.

- **Icon:** `extension/icons/icon128.png`
- **Screenshots:** `docs/store-screenshot-1280x800.png`
- **Small promo tile** (440×280): optional.

## Privacy practices tab

- **Single purpose:** Shows the Gmail unread count on the installed Gmail web
  app's Dock icon and bounces the icon when new mail arrives.
- **Host permission justification** (content script on mail.google.com): The
  extension needs to run on mail.google.com to read the unread Inbox count
  shown in Gmail's sidebar so it can display it on the app icon. It reads
  nothing else.
- **Remote code:** No, I am not using remote code.
- **Data usage:** check none of the boxes. Certify the three statements (not
  sold, not used for unrelated purposes, not used for credit).
- **Privacy policy URL:**
  https://github.com/benjaminrbarnes/gmail-dock-badge-mac/blob/main/PRIVACY.md

## Distribution tab

- Free, Public, all regions.
