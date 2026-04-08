chrome.contextMenus.create({
  id: "copy-image-url-clean",
  title: "画像URLをコピー（nameパラメータなし）",
  contexts: ["image"],
  documentUrlPatterns: [
    "https://twitter.com/*",
    "https://x.com/*",
    "https://mobile.twitter.com/*",
  ],
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== "copy-image-url-clean") return;

  const url = new URL(info.srcUrl);
  url.searchParams.delete("name");
  const cleanUrl = url.toString();

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (text) => navigator.clipboard.writeText(text),
    args: [cleanUrl],
  });
});
