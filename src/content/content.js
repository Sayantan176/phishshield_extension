let shadowRoot = null;

// Initialize the UI container
function initUI() {
  if (document.getElementById('phishshield-root')) return;
  
  const container = document.createElement('div');
  container.id = 'phishshield-root';
  // Position the root container
  container.style.cssText = "position:fixed !important; top:20px !important; right:20px !important; z-index:2147483647 !important;";
  document.body.appendChild(container);
  
  shadowRoot = container.attachShadow({ mode: 'open' });
}

// Listen for messages from the background script
chrome.runtime.onMessage.addListener((message) => {
  console.log("Content script received message:", message); // Add this
  initUI();
  
  if (message.action === "showLoading") {
    renderUI('<div class="ps-card ps-loading">Scanning content...</div>');
  } 
  else if (message.action === "showResult") {
    const { verdict, risk_score, indicators, recommended_action } = message.data;
    const colorClass = verdict.toLowerCase().includes('safe') ? 'ps-safe' : 
                       verdict.toLowerCase().includes('likely') ? 'ps-phishing' : 'ps-suspicious';

    renderUI(`
      <div class="ps-card">
        <div class="ps-header">
          <span>PhishShield Analysis</span>
          <span class="ps-close" id="ps-close-btn">&times;</span>
        </div>
        <div class="ps-verdict ${colorClass}">${verdict} (Score: ${risk_score}/10)</div>
        <ul class="ps-indicators">
          ${indicators.map(i => `<li>${i}</li>`).join('')}
        </ul>
        <div style="font-size: 0.85rem; border-top: 1px solid #eee; pt-2; margin-top: 10px;">
          <strong>Action:</strong> ${recommended_action}
        </div>
      </div>
    `);
  }
  else if (message.action === "showError") {
    renderUI(`<div class="ps-card" style="border-left: 4px solid red;">Error: ${message.message}</div>`);
  }
});

function renderUI(contentHtml) {
  // Clear previous content
  shadowRoot.innerHTML = '';

  // 1. Add the CSS directly into the Shadow DOM
  const style = document.createElement('style');
  style.textContent = `
    .ps-card {
      width: 320px;
      padding: 20px;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-radius: 16px;
      border: 1px solid #e5e7eb;
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
      font-family: system-ui, -apple-system, sans-serif;
      color: #1f2937;
      animation: slideIn 0.3s ease-out;
    }
    @keyframes slideIn {
      from { transform: translateX(50px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    .ps-header { display: flex; justify-content: space-between; font-weight: bold; margin-bottom: 12px; }
    .ps-verdict { font-size: 1.2rem; font-weight: 800; margin-bottom: 8px; }
    .ps-safe { color: #059669; }
    .ps-suspicious { color: #d97706; }
    .ps-phishing { color: #dc2626; }
    .ps-indicators { margin: 10px 0; padding-left: 20px; font-size: 0.9rem; }
    .ps-action { font-size: 0.85rem; padding-top: 10px; border-top: 1px solid #eee; margin-top: 10px; font-style: italic; }
    .ps-close { cursor: pointer; color: #9ca3af; }
  `;
  shadowRoot.appendChild(style);

  // 2. Create and add the content
  const wrapper = document.createElement('div');
  wrapper.innerHTML = contentHtml;
  shadowRoot.appendChild(wrapper);

  // 3. Add Close Button functionality
  const closeBtn = shadowRoot.getElementById('ps-close-btn');
  if (closeBtn) {
    closeBtn.onclick = () => (document.getElementById('phishshield-root').remove());
  }
}

// Add this at the VERY bottom of content.js
console.log("🚀 PhishShield: Content Script Loaded and Listening");

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("📥 PhishShield received:", message.action);
  
  // This tells the Service Worker we are alive
  sendResponse({ status: "alive" }); 

  if (message.action === "showLoading") {
    initUI();
    renderUI('<div class="ps-card ps-loading">Scanning content...</div>');
  } 
  // ... rest of your logic ...
  return true; // Keeps the connection open for async responses
});