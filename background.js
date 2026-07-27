// Background service worker for Auto PiP Extension (v2.2)

let previousTabId = null;

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(['autoPipEnabled', 'autoExitPip', 'targetSites'], (result) => {
    const defaults = {};
    if (result.autoPipEnabled === undefined) defaults.autoPipEnabled = true;
    if (result.autoExitPip === undefined) defaults.autoExitPip = false;
    if (result.targetSites === undefined) defaults.targetSites = 'all';

    if (Object.keys(defaults).length > 0) {
      chrome.storage.sync.set(defaults);
    }
  });
});

// Handle keyboard shortcut commands (e.g. Alt+P)
chrome.commands.onCommand.addListener((command) => {
  if (command === 'toggle-pip') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs.length > 0) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'triggerPip' }).catch(() => {
          // Content script not loaded or tab not supported
        });
      }
    });
  }
});

// Track active tab changes
chrome.tabs.onActivated.addListener((activeInfo) => {
  previousTabId = activeInfo.tabId;
});

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  if (tabs.length > 0) {
    previousTabId = tabs[0].id;
  }
});
