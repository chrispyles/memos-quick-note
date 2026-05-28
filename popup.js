'use strict';

const statusArea = document.getElementById('statusArea');
const pageTitleEl = document.getElementById('pageTitle');

document.getElementById('settingsBtn').addEventListener('click', () => {
  browser.runtime.openOptionsPage();
  window.close();
});

function makeIcon(type) {
  const wrap = document.createElement('div');
  wrap.className = 'icon';
  const inner = document.createElement('div');
  if (type === 'loading') {
    inner.className = 'spinner';
  } else if (type === 'success') {
    inner.className = 'check-icon';
  } else if (type === 'error') {
    inner.className = 'x-icon';
    inner.textContent = '✕';
  } else if (type === 'unconfigured') {
    inner.className = 'warn-icon';
    inner.textContent = '!';
  }
  wrap.appendChild(inner);
  return wrap;
}

function showState(type, label, detail) {
  statusArea.textContent = '';

  const textDiv = document.createElement('div');
  textDiv.className = `text-content ${type}`;

  const labelDiv = document.createElement('div');
  labelDiv.className = 'status-label';
  labelDiv.textContent = label;

  const detailDiv = document.createElement('div');
  detailDiv.className = 'status-detail';
  detailDiv.textContent = detail;

  textDiv.appendChild(labelDiv);
  textDiv.appendChild(detailDiv);

  statusArea.appendChild(makeIcon(type));
  statusArea.appendChild(textDiv);
}

async function run() {
  const [config, tabs] = await Promise.all([
    browser.storage.sync.get(['mortisHost', 'apiKey', 'visibility']),
    browser.tabs.query({ active: true, currentWindow: true }),
  ]);

  if (!config.mortisHost || !config.apiKey) {
    showState('unconfigured', 'Not configured', 'Open Settings to add your mortis hostname and API key.');
    return;
  }

  const tab = tabs[0];
  const title = tab.title || tab.url;
  const url = tab.url;

  showState('loading', 'Saving…', title);

  const host = config.mortisHost.replace(/\/+$/, '');
  const visibility = config.visibility || 'PRIVATE';
  const content = `# ${title}\n\n${url}`;

  let response;
  try {
    response = await fetch(`${host}/api/v1/memo`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({ content, visibility }),
    });
  } catch (err) {
    showState('error', 'Connection failed', `Could not reach ${host}. Check your settings.`);
    return;
  }

  if (!response.ok) {
    let detail = `Server returned ${response.status}`;
    try {
      const body = await response.json();
      if (body.message) detail = body.message;
      else if (body.error) detail = body.error;
    } catch (_) {}
    showState('error', 'Failed to save', detail);
    return;
  }

  showState('success', 'Saved!', title);
}

run();
