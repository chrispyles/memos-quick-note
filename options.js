'use strict';

const form = document.getElementById('settingsForm');
const mortisHostInput = document.getElementById('mortisHost');
const apiKeyInput = document.getElementById('apiKey');
const visibilitySelect = document.getElementById('visibility');
const saveBtn = document.getElementById('saveBtn');
const testBtn = document.getElementById('testBtn');
const toast = document.getElementById('toast');

function showToast(type, message) {
  toast.className = `toast ${type}`;
  toast.textContent = message;
  if (type === 'success') {
    setTimeout(() => { toast.className = 'toast'; }, 3000);
  }
}

function getFormValues() {
  return {
    mortisHost: mortisHostInput.value.trim().replace(/\/+$/, ''),
    apiKey: apiKeyInput.value.trim(),
    visibility: visibilitySelect.value,
  };
}

function validate({ mortisHost, apiKey }) {
  let valid = true;
  mortisHostInput.classList.remove('error');
  apiKeyInput.classList.remove('error');

  if (!mortisHost) {
    mortisHostInput.classList.add('error');
    valid = false;
  }
  if (!apiKey) {
    apiKeyInput.classList.add('error');
    valid = false;
  }
  return valid;
}

async function testConnection({ mortisHost, apiKey }) {
  const response = await fetch(`${mortisHost}/api/v1/user/me`, {
    headers: { 'Authorization': `Bearer ${apiKey}` },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || body.error || `HTTP ${response.status}`);
  }
  return response.json();
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const values = getFormValues();
  if (!validate(values)) {
    showToast('error', 'Please fill in all fields.');
    return;
  }
  await browser.storage.sync.set(values);
  showToast('success', 'Saved!');
});

testBtn.addEventListener('click', async () => {
  const values = getFormValues();
  if (!validate(values)) {
    showToast('error', 'Please fill in all fields.');
    return;
  }

  testBtn.disabled = true;
  saveBtn.disabled = true;
  showToast('testing', 'Testing…');

  try {
    await testConnection(values);
    showToast('success', 'Connected!');
  } catch (err) {
    showToast('error', `Failed: ${err.message}`);
  } finally {
    testBtn.disabled = false;
    saveBtn.disabled = false;
  }
});

async function loadSettings() {
  const config = await browser.storage.sync.get(['mortisHost', 'apiKey', 'visibility']);
  if (config.mortisHost) mortisHostInput.value = config.mortisHost;
  if (config.apiKey) apiKeyInput.value = config.apiKey;
  if (config.visibility) visibilitySelect.value = config.visibility;
}

loadSettings();
