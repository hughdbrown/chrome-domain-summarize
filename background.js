chrome.runtime.onInstalled.addListener(() => {
  console.log('Domain Tab Summarizer extension installed');
});

chrome.action.onClicked.addListener((tab) => {
  console.log('Extension icon clicked');
});