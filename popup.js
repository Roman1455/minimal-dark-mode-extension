const toggleBtn = document.getElementById('toggleBtn');

// Load initial state
chrome.storage.sync.get('enabled', (data) => {
  const isEnabled = !!data.enabled;
  updateUI(isEnabled);
});

toggleBtn.addEventListener('click', () => {
  chrome.storage.sync.get('enabled', (data) => {
    const newState = !data.enabled;
    chrome.storage.sync.set({ enabled: newState }, () => {
      updateUI(newState);
    });
  });
});

function updateUI(isEnabled) {
  toggleBtn.textContent = isEnabled ? 'ON' : 'OFF';
  toggleBtn.className = isEnabled ? 'on' : 'off';
}
