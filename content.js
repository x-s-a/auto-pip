// Auto PiP Isolated Script (v2.9)

let settings = {
  autoPipEnabled: true,
  autoExitPip: false,
  targetSites: 'all'
};

function broadcastSettingsToMainWorld() {
  window.postMessage({
    type: 'AUTO_PIP_SETTINGS_UPDATE',
    autoPipEnabled: settings.autoPipEnabled,
    autoExitPip: settings.autoExitPip,
    targetSites: settings.targetSites
  }, '*');
}

function loadSettings() {
  if (chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(['autoPipEnabled', 'autoExitPip', 'targetSites'], (data) => {
      if (data.autoPipEnabled !== undefined) settings.autoPipEnabled = data.autoPipEnabled;
      if (data.autoExitPip !== undefined) settings.autoExitPip = data.autoExitPip;
      if (data.targetSites !== undefined) settings.targetSites = data.targetSites;
      broadcastSettingsToMainWorld();
    });
  }
}

loadSettings();

if (chrome.storage && chrome.storage.onChanged) {
  chrome.storage.onChanged.addListener((changes) => {
    if (changes.autoPipEnabled) settings.autoPipEnabled = changes.autoPipEnabled.newValue;
    if (changes.autoExitPip) settings.autoExitPip = changes.autoExitPip.newValue;
    if (changes.targetSites) settings.targetSites = changes.targetSites.newValue;
    broadcastSettingsToMainWorld();
  });
}

// Handle trigger requests from Popup and Background Command
if (chrome.runtime && chrome.runtime.onMessage) {
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'triggerPip') {
      window.postMessage({ type: 'AUTO_PIP_TOGGLE_TRIGGER' }, '*');
      sendResponse({ success: true });
      return true;
    }
  });
}
