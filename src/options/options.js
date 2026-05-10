// Save settings to chrome.storage
function saveOptions() {
  const apiKey = document.getElementById('apiKey').value;
  chrome.storage.local.set({ apiKey: apiKey }, () => {
    const status = document.getElementById('status');
    status.textContent = 'Settings saved!';
    status.style.color = '#059669';
    setTimeout(() => { status.textContent = ''; }, 2000);
  });
}

// Restore settings from storage
function restoreOptions() {
  chrome.storage.local.get('apiKey', (res) => {
    if (res.apiKey) {
      document.getElementById('apiKey').value = res.apiKey;
    }
  });
}

document.addEventListener('DOMContentLoaded', restoreOptions);
document.getElementById('save').addEventListener('click', saveOptions);