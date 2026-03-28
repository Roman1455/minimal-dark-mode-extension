(function() {
  const styleId = 'minimal-dark-mode-style';
  
  // Comprehensive CSS for full coverage and SPA compatibility
  const css = `
    /* Global Background & Text */
    html, body {
      background-color: #000 !important;
      color: #e0e0e0 !important;
      border-color: #333 !important;
    }

    /* Target all container elements */
    *:not(img):not(video):not(canvas):not(svg):not(a):not(button):not(input) {
      background-color: #000 !important;
      color: #e0e0e0 !important;
      border-color: #333 !important;
      box-shadow: none !important;
      text-shadow: none !important;
    }

    /* Links */
    a, a * {
      background-color: transparent !important;
      color: #4da3ff !important;
      text-decoration-color: #4da3ff !important;
    }
    a:hover, a:hover * {
      color: #80bdff !important;
    }

    /* Form Elements */
    input, textarea, select, button {
      background-color: #1a1a1a !important;
      color: #fff !important;
      border: 1px solid #444 !important;
      border-radius: 4px !important;
    }
    input::placeholder, textarea::placeholder {
      color: #888 !important;
    }
    button:hover {
      background-color: #333 !important;
    }

    /* Media Handling */
    img, video, canvas, svg, [style*="background-image"] {
      filter: brightness(0.7) contrast(1.1) !important;
      transition: filter 0.2s ease-in-out !important;
    }
    img:hover, video:hover, canvas:hover {
      filter: brightness(0.9) contrast(1.1) !important;
    }

    /* Scrollbars */
    ::-webkit-scrollbar {
      width: 12px !important;
      height: 12px !important;
    }
    ::-webkit-scrollbar-track {
      background: #000 !important;
    }
    ::-webkit-scrollbar-thumb {
      background: #333 !important;
      border-radius: 6px !important;
      border: 3px solid #000 !important;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #444 !important;
    }

    /* Code & Pre */
    pre, code {
      background-color: #0d0d0d !important;
      color: #ccc !important;
    }

    /* Fix for transparent backgrounds in SPAs */
    body > div, #root, #__next, [role="main"] {
      background-color: #000 !important;
    }
  `;

  function applyTheme(enabled) {
    let style = document.getElementById(styleId);
    if (enabled) {
      if (!style) {
        style = document.createElement('style');
        style.id = styleId;
        style.textContent = css;
        
        const inject = () => {
          const target = document.head || document.documentElement;
          if (target && !document.getElementById(styleId)) {
            target.appendChild(style);
          }
        };

        inject();
        // Re-inject if DOM changes (useful for some SPAs that clear head)
        const observer = new MutationObserver(inject);
        observer.observe(document.documentElement, { childList: true, subtree: true });
      }
    } else {
      if (style) {
        style.remove();
      }
    }
  }

  // Initial load
  chrome.storage.sync.get('enabled', (data) => {
    applyTheme(data.enabled);
  });

  // Listen for toggle
  chrome.storage.onChanged.addListener((changes) => {
    if (changes.enabled) {
      applyTheme(changes.enabled.newValue);
    }
  });
})();
