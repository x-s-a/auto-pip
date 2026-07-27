document.addEventListener('DOMContentLoaded', () => {
  const autoPipToggle = document.getElementById('autoPipToggle');
  const autoExitToggle = document.getElementById('autoExitToggle');
  const tabAll = document.getElementById('tabAll');
  const tabYoutube = document.getElementById('tabYoutube');
  const triggerPipBtn = document.getElementById('triggerPipBtn');
  const siteStatus = document.getElementById('siteStatus');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');

  let toastTimeout = null;

  function safeSetText(element, text) {
    if (element) {
      element.textContent = text;
    }
  }

  // Load saved preferences
  if (chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(['autoPipEnabled', 'autoExitPip', 'targetSites'], (data) => {
      if (autoPipToggle) autoPipToggle.checked = data.autoPipEnabled !== false;
      if (autoExitToggle) autoExitToggle.checked = data.autoExitPip === true;

      const targetScope = data.targetSites || 'all';
      updatePillTabUI(targetScope);
    });
  }

  // Pill Tab Switchers
  if (tabAll) {
    tabAll.addEventListener('click', () => {
      chrome.storage.sync.set({ targetSites: 'all' });
      updatePillTabUI('all');
      showToast('Scope: All Sites');
    });
  }

  if (tabYoutube) {
    tabYoutube.addEventListener('click', () => {
      chrome.storage.sync.set({ targetSites: 'youtube_only' });
      updatePillTabUI('youtube_only');
      showToast('Scope: YouTube Only');
    });
  }

  function updatePillTabUI(scope) {
    if (scope === 'youtube_only') {
      if (tabYoutube) tabYoutube.classList.add('active');
      if (tabAll) tabAll.classList.remove('active');
    } else {
      if (tabAll) tabAll.classList.add('active');
      if (tabYoutube) tabYoutube.classList.remove('active');
    }
  }

  // Toggle main Auto PiP setting
  if (autoPipToggle) {
    autoPipToggle.addEventListener('change', () => {
      const enabled = autoPipToggle.checked;
      chrome.storage.sync.set({ autoPipEnabled: enabled });
      showToast(enabled ? 'Auto PiP Enabled' : 'Auto PiP Disabled');
    });
  }

  // Toggle Auto Exit setting
  if (autoExitToggle) {
    autoExitToggle.addEventListener('change', () => {
      chrome.storage.sync.set({ autoExitPip: autoExitToggle.checked });
      showToast('Settings Updated');
    });
  }

  // Single Action Button Listener
  if (triggerPipBtn) {
    triggerPipBtn.addEventListener('click', () => {
      if (!chrome.tabs) return;
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (!tabs || !tabs[0]) return;
        chrome.tabs.sendMessage(tabs[0].id, { action: 'triggerPip' }, (response) => {
          if (chrome.runtime.lastError) {
            showToast('Open a video/YouTube tab to test');
            return;
          }

          if (response && response.success) {
            showToast('PiP Mode Applied');
          } else {
            showToast((response && response.message) || 'No active video found');
          }
        });
      });
    });
  }

  // Check active tab host info safely
  if (chrome.tabs) {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs && tabs[0] && tabs[0].url) {
        try {
          const url = new URL(tabs[0].url);
          const domain = url.hostname.replace('www.', '');
          safeSetText(siteStatus, `Connected: ${domain}`);
        } catch (e) {
          safeSetText(siteStatus, 'Connected Site');
        }
      }
    });
  }

  // Toast notification with smooth Entry and Exit animations
  function showToast(msg) {
    if (!toast) return;
    if (toastMsg) safeSetText(toastMsg, msg);

    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }

    // Trigger Entry animation
    toast.classList.remove('hidden', 'hiding');
    toast.classList.add('show');

    // Trigger Exit animation after 1800ms
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
      toast.classList.add('hiding');

      // Hide from DOM flow after Exit animation completes (240ms)
      setTimeout(() => {
        toast.classList.remove('hiding');
        toast.classList.add('hidden');
      }, 240);
    }, 1800);
  }
});
