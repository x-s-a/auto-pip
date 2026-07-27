// Auto PiP Main World Script (v2.4 - Instant Alt+P / Mac Option+P Fix)
(function () {
  window.__autoPipEnabled = true;
  window.__autoExitPip = false;

  // 1. Override Document.prototype.exitPictureInPicture to prevent YouTube from closing PiP on tab focus
  const originalExitPip = Document.prototype.exitPictureInPicture || document.exitPictureInPicture;

  Document.prototype.exitPictureInPicture = function () {
    if (window.__autoPipEnabled !== false && !window.__autoExitPip) {
      console.log('[Auto-PiP] Blocked YouTube from automatically closing PiP window.');
      return Promise.resolve();
    }
    return originalExitPip.apply(this, arguments);
  };

  // 2. Override HTMLVideoElement prototype properties
  try {
    Object.defineProperty(HTMLVideoElement.prototype, 'autoPictureInPicture', {
      get() {
        return window.__autoPipEnabled !== false;
      },
      set(val) {},
      configurable: true,
      enumerable: true
    });

    Object.defineProperty(HTMLVideoElement.prototype, 'disablePictureInPicture', {
      get() {
        return false;
      },
      set(val) {},
      configurable: true,
      enumerable: true
    });
  } catch (e) {
    console.warn('[Auto-PiP] Prototype override warning:', e);
  }

  // 3. Force attributes on all video elements
  function enforceVideoAttributes(video) {
    if (!video || !(video instanceof HTMLVideoElement)) return;
    if (window.__autoPipEnabled !== false) {
      try {
        video.setAttribute('autopictureinpicture', '');
        video.removeAttribute('disablepictureinpicture');
      } catch (e) {}
    }
  }

  function applyToAllVideos() {
    document.querySelectorAll('video').forEach(enforceVideoAttributes);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyToAllVideos);
  } else {
    applyToAllVideos();
  }

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (node.nodeType === 1) {
          if (node.tagName === 'VIDEO') enforceVideoAttributes(node);
          else if (node.querySelectorAll) node.querySelectorAll('video').forEach(enforceVideoAttributes);
        }
      }
    }
  });

  observer.observe(document.documentElement || document.body || document, {
    childList: true,
    subtree: true
  });

  // 4. Instant PiP Toggle function in MAIN world
  function togglePipInMainWorld() {
    const video = document.querySelector('.html5-main-video') || document.querySelector('video');
    if (!video) return;

    if (document.pictureInPictureElement) {
      document.exitPictureInPicture().catch(() => {});
    } else {
      enforceVideoAttributes(video);
      video.requestPictureInPicture().catch(() => {
        const ytPipBtn = document.querySelector('.ytp-pip-button');
        if (ytPipBtn) {
          try { ytPipBtn.click(); } catch(e) {}
        }
      });
    }
  }

  // 5. Instant Keyboard Shortcut Handler (Alt+P / Option+P on Mac/Windows)
  function handleKeydownShortcut(e) {
    const activeEl = document.activeElement;
    if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.isContentEditable)) {
      return;
    }

    // Check for P key across all platforms: e.code === 'KeyP', e.keyCode === 80, e.key === 'p'/'P'/'π'
    const isPKey = e.code === 'KeyP' || e.keyCode === 80 || (e.key && (e.key.toLowerCase() === 'p' || e.key === 'π'));
    
    if (e.altKey && isPKey) {
      e.preventDefault();
      e.stopPropagation();
      togglePipInMainWorld();
    }
  }

  window.addEventListener('keydown', handleKeydownShortcut, true);
  document.addEventListener('keydown', handleKeydownShortcut, true);

  // 6. Tab Visibility Switch Handler
  document.addEventListener('visibilitychange', () => {
    if (window.__autoPipEnabled === false) return;

    const video = document.querySelector('.html5-main-video') || document.querySelector('video');
    if (!video) return;

    if (document.hidden) {
      enforceVideoAttributes(video);

      if (!video.paused && !video.ended && document.pictureInPictureElement !== video) {
        video.requestPictureInPicture().catch(() => {
          const ytPipBtn = document.querySelector('.ytp-pip-button');
          if (ytPipBtn) {
            try { ytPipBtn.click(); } catch(e) {}
          }
        });
      }
    }
  });

  // 7. Message listener for settings and toggle triggers
  window.addEventListener('message', (event) => {
    if (event.data) {
      if (event.data.type === 'AUTO_PIP_SETTINGS_UPDATE') {
        window.__autoPipEnabled = event.data.autoPipEnabled !== false;
        window.__autoExitPip = event.data.autoExitPip === true;
        applyToAllVideos();
      } else if (event.data.type === 'AUTO_PIP_TOGGLE_TRIGGER') {
        togglePipInMainWorld();
      }
    }
  });
})();
