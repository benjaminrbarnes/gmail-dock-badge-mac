# Unread Dock Badge for Gmail (Mac)

Turn the Gmail web app you installed from Chrome into a proper Mac mail app:

- **Unread count on the Dock icon**, like Mail.app shows it.
- **Dock icon bounces once** when new mail arrives while you're in another app.

It's a tiny, open source Chrome extension: two short scripts you can read in a
minute. It asks for no permissions, sends nothing anywhere and stores nothing.
Works in Chrome and other Chromium browsers that install web apps (Brave, Edge).

## Setup

### 1. Install Gmail as an app

In Chrome, open [mail.google.com](https://mail.google.com), then use the
install icon at the right end of the address bar (or **⋮ → Cast, save and
share → Install page as app**). Gmail now has its own Dock icon.

### 2. Install the extension

From the Chrome Web Store: *(link coming soon)*

Or from this repo:

1. Download or clone this repo.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick the `extension` folder. In the file picker,
   press **⌘⇧G** to paste a path.

### 3. Reopen the Gmail app

Quit the Gmail app (⌘Q) and open it again. The badge shows within a few
seconds.

## Make the Dock icon bounce

The bounce works out of the box once the extension is installed. Check that:

1. **The Gmail app is open.** It can be in the background or minimized, but
   it has to be running: the extension reads the count from the open Gmail
   window. Closing the window stops both the badge updates and the bounce.
2. **You're in a different app.** macOS only bounces an app's icon when that
   app isn't in front.
3. **The extension is on** in `chrome://extensions`. After installing or
   updating it, quit and reopen the Gmail app once.

The icon bounces once each time your unread count goes up. Reading mail (count
going down) never bounces it.

For a banner as well, turn on Gmail's own notifications: Gmail → ⚙️ → See all
settings → General → **Desktop notifications** → "New mail notifications on".

## Keep it open at login (optional)

Right-click the Gmail icon in the Dock → **Options → Open at Login**.

## How it works

- `content.js` runs on mail.google.com. It reads your unread count from the
  Inbox link in Gmail's sidebar ("Inbox 3 unread"), falling back to the window
  title ("Inbox (3) - …"), and passes it to
  [`navigator.setAppBadge()`](https://developer.mozilla.org/docs/Web/API/Navigator/setAppBadge),
  which Chrome shows on the installed app's Dock icon.
- When the count goes up, `background.js` calls
  `chrome.windows.update(windowId, { drawAttention: true })`, which Chrome on
  Mac turns into a Dock bounce.

## Limits

- Gmail in English only for now (it looks for the word "Inbox"). Pull requests
  for other languages are welcome.
- The count is your Inbox unread count, the number Gmail shows next to Inbox.
- Safari web apps aren't supported: Safari has no extension hook into them.

## Feedback

Found a bug, or want a feature? [Open an issue](https://github.com/benjaminrbarnes/gmail-dock-badge-mac/issues).
Pull requests are welcome too.

## Privacy

No data is collected, stored or sent. See [PRIVACY.md](PRIVACY.md).

## License

MIT. Not affiliated with or endorsed by Google. Gmail is a trademark of
Google LLC.
