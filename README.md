# Unread Dock Badge for Gmail (Mac)

[![Available in the Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Install-4285F4?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/unread-dock-badge-for-gma/pjfbdglilchjghcnpneggclhneohmncj)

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

**[Add to Chrome from the Chrome Web Store](https://chromewebstore.google.com/detail/unread-dock-badge-for-gma/pjfbdglilchjghcnpneggclhneohmncj)** (also works in Brave and Edge).

Or from this repo:

1. Download or clone this repo.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick the `extension` folder. In the file picker,
   press **⌘⇧G** to paste a path.

### 3. Reopen the Gmail app

Quit the Gmail app (⌘Q) and open it again. The badge shows within a few
seconds.

## Checklist: badge, bounce and banners

The extension does the badge and the bounce. Pop-up banners come from Gmail
itself, so they need Gmail's own setting. Go down this list once.

**Badge and bounce (this extension)**

- [ ] Gmail is installed as an app from Chrome and has its own Dock icon.
- [ ] The extension is on in `chrome://extensions`.
- [ ] You quit (⌘Q) and reopened the Gmail app after installing or updating
      the extension.
- [ ] The Gmail app stays open. Minimized or in the background is fine; quit is
      not. Tip: right-click its Dock icon → **Options → Open at Login**.

**Pop-up banners for new mail (Gmail's own feature)**

- [ ] **Gmail setting:** in the Gmail app, ⚙️ → **See all settings** →
      **General** → **Desktop notifications** → **New mail notifications on**
      → **Save Changes** at the bottom of the page. This is off by default.
- [ ] **Chrome permission:** in the Gmail app, click the icon at the left of
      the title bar (or **⋮ → Site settings**) and set **Notifications** to
      **Allow**.
- [ ] **macOS permission:** System Settings → **Notifications** → find
      **Gmail** (or **Google Chrome**) → turn on **Allow notifications** and
      pick **Banners** or **Alerts**.
- [ ] **Focus is off:** Focus / Do Not Disturb in Control Center hides banners.

## FAQ

**The badge doesn't show.**
Go through the first checklist. The badge only shows on the installed Gmail
app, not on a Gmail tab in a normal Chrome window. Make sure the Gmail app has
the page loaded (press ⌘R in it), then wait up to 15 seconds.

**The badge disappeared after a restart or a Dock change.**
macOS clears Dock badges when the Dock restarts. The extension puts it back
within 15 seconds, as long as the Gmail app is open.

**The number doesn't match what I expect.**
It's the Inbox unread count, the same number Gmail shows next to **Inbox** in
its sidebar. With inbox tabs (Primary, Promotions...) Gmail counts only
Primary. Mail that skips the inbox (filters, archived) isn't counted.

**The Dock icon doesn't bounce.**
macOS only bounces an app that isn't in front, so switch to another app first.
It bounces once per increase in the unread count; reading mail never bounces
it. The Gmail app must be open.

**I get the bounce but no pop-up banner.**
Banners come from Gmail, not this extension. Go through the "Pop-up banners"
checklist; the Gmail setting is off by default.

**Does it work in Brave, Edge or Arc?**
It should work in any Chromium browser that installs web apps with their own
Dock icon (Chrome, Brave, Edge). Arc doesn't install web apps that way.

**Does it work in Safari?**
No. Safari web apps can't run extensions.

**Does it read my email?**
No. It reads one number from the page, makes no network requests and stores
nothing. The code is two short files in `extension/`.

**Still stuck?**
[Open an issue](https://github.com/benjaminrbarnes/gmail-dock-badge-mac/issues)
with your browser and macOS versions.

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
