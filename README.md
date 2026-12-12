# Gmail Dock Badge

A tiny Chrome extension that puts Gmail's unread inbox count on the installed
Gmail app's Dock icon (macOS) using `navigator.setAppBadge()`.

- One content script, about 40 lines. No permissions, no network, no storage.
- Reads the count from the Inbox link in Gmail's sidebar ("Inbox 3 unread"),
  so it stays right while you browse other labels. Falls back to the window
  title ("Inbox (3) - …").

## Install (unpacked)

1. Open `chrome://extensions` and turn on **Developer mode** (top right).
2. Click **Load unpacked** and choose the `extension` folder.
3. Quit and reopen the Gmail app (installed from Chrome).

## Limits

- English Gmail only for now (it matches the word "Inbox").
- Web apps can't make the Dock icon bounce; that needs native code. Gmail's own
  desktop notifications (Gmail Settings → Desktop notifications) still pop up
  as the Gmail app.
