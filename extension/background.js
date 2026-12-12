// Bounces the Dock icon when new mail arrives. chrome.windows.update with
// drawAttention asks macOS for user attention (one Dock bounce) on the
// Gmail app's window; it does nothing if that window already has focus.
chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg && msg.type === "new-mail" && sender.tab && sender.tab.windowId >= 0) {
    chrome.windows.update(sender.tab.windowId, { drawAttention: true }).catch(() => {});
  }
});
