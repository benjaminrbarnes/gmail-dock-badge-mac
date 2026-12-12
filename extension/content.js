// Gmail Dock Badge: mirrors Gmail's unread inbox count onto the installed
// app's Dock icon with navigator.setAppBadge(). No network, no storage.
(() => {
  if (!("setAppBadge" in navigator)) return;

  // 1) The Inbox link in the left nav carries the count in its aria-label,
  //    e.g. "Inbox 3 unread", and keeps it while you browse other labels.
  // 2) Fallback: the window title, "Inbox (3) - you@gmail.com - Gmail",
  //    which only shows the inbox count while the inbox is open.
  function readInboxCount() {
    // (The Gmail logo also links to #inbox, labelled "Gmail": skip it.)
    const link = [...document.querySelectorAll('a[href$="#inbox"][aria-label]')]
      .find((a) => /^Inbox\b/i.test(a.getAttribute("aria-label")));
    if (link) {
      const m = link.getAttribute("aria-label").match(/(\d[\d,.\s]*)\s*unread/i);
      return m ? parseInt(m[1].replace(/\D/g, ""), 10) : 0;
    }
    const t = document.title.match(/^Inbox \((\d[\d,.\s]*)\)/);
    if (t) return parseInt(t[1].replace(/\D/g, ""), 10);
    if (/^Inbox\b/.test(document.title)) return 0;
    return null; // unknown: leave the badge as it is
  }

  let last;
  function apply(n) {
    const p = n > 0 ? navigator.setAppBadge(n) : navigator.clearAppBadge();
    p.catch(() => {}); // not running as an installed app: nothing to badge
  }

  function update() {
    const n = readInboxCount();
    if (n === null || n === last) return;
    // Count went up after the first reading: new mail. Ask for a Dock bounce.
    if (last !== undefined && n > last) {
      chrome.runtime.sendMessage({ type: "new-mail" }).catch(() => {});
    }
    last = n;
    apply(n);
  }

  new MutationObserver(update).observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["aria-label"],
  });
  // Every 15 s: catch anything the observer missed, and reapply the badge,
  // because macOS drops Dock badges when the Dock restarts.
  setInterval(() => {
    update();
    if (last !== undefined) apply(last);
  }, 15000);
  update();
})();
