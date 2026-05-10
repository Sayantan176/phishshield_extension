import { GROQ_API_URL, MODEL_NAME, SYSTEM_PROMPT } from '../utils/constants.js';

// 1. Create Context Menus when the extension is installed
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "scanLink",
    title: "Scan Link with PhishShield",
    contexts: ["link"]
  });
  
  chrome.contextMenus.create({
    id: "scanText",
    title: "Scan Text with PhishShield",
    contexts: ["selection"]
  });
});

// 2. Listen for clicks on the context menu
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  console.log("Context menu clicked!", info); // Add this
  const content = info.linkUrl || info.selectionText;
  
  // We'll notify the content script to show a loading state soon
  chrome.tabs.sendMessage(tab.id, { action: "showLoading" });

  try {
    const result = await performAIScan(content);
    // Send the AI result to the content script to display it
    chrome.tabs.sendMessage(tab.id, { action: "showResult", data: result });
  } catch (error) {
    chrome.tabs.sendMessage(tab.id, { action: "showError", message: error.message });
  }
});

// 3. The function that talks to the Groq API
async function performAIScan(content) {
  const { apiKey } = await chrome.storage.local.get("apiKey");
  if (!apiKey) throw new Error("API Key not found.");

  const response = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: MODEL_NAME,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Analyze this: ${content}` }
      ],
      // Adding parameters from your documentation:
      temperature: 1,
      max_completion_tokens: 1024,
      top_p: 1,
      stream: false, // Keep false to avoid complex streaming logic
      response_format: { type: "json_object" } // Required for our UI
    })
  });

  const data = await response.json();
  return JSON.parse(data.choices[0].message.content);
}