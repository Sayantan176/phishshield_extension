
# 🛡️ PhishShield: AI-Powered Phishing Protection

**PhishShield** is a modern, high-intelligence "reactive guardian" browser extension designed to protect users from sophisticated phishing and social engineering attacks. Unlike traditional scanners that rely on static databases, PhishShield leverages the **Llama-3.3-70b** model via the **Groq API** to analyze intent, tone, and deceptive technical cues in real-time.

## ✨ Key Features

* **Reactive Link Scanning:** Right-click any suspicious link to analyze its destination and look-alike domain risks.


* **Deep Content Analysis:** Highlight suspicious email text or messages to detect psychological tactics and urgent tones often used in social engineering.


* **Structured AI Verdicts:** Receive clear, actionable reports including a risk score (0-10), verdict, specific indicators of risk, and recommended actions.


* **Privacy-Centric Design:** The extension remains dormant until explicitly triggered, ensuring no unnecessary data collection or background tracking.


* **Modern "Glassmorphic" UI:** A clean, stylish interface built with Shadow DOM technology to ensure it looks great on any website without style conflicts.



## 🛠️ Technical Stack

* **Core:** Manifest V3 (Latest browser standard for security and performance).


* **Intelligence Layer:** Groq API (Model: `llama-3.3-70b-versatile`).


* **Frontend:** JavaScript with Shadow DOM for UI isolation.


* **Storage:** Secure local storage for user API keys.



## 🚀 Installation (Developer Mode)

Since this is an open-source tool, you can sideload it directly into any Chromium-based browser (Chrome, Edge, Brave):

1. **Clone the Repository:**
```bash
git clone https://github.com/YOUR_USERNAME/phishshield.git

```


2. **Open Browser Extensions:** Navigate to `chrome://extensions/` in your browser.


3. **Enable Developer Mode:** Toggle the "Developer Mode" switch in the top right corner.


4. **Load the Project:** Click **Load unpacked** and select the `phishshield` folder from your local machine.



## 🔑 Setup & Configuration

1. Obtain a free or paid API key from [Groq Cloud](https://console.groq.com/).


2. Click the **PhishShield icon** in your browser toolbar to open the **Options Page**.


3. Paste your key into the **Groq API Key** field and click **Save Settings**.


4. Your key is stored securely on your local machine using `chrome.storage.local` and is never shared or logged.



## 🔒 Security & Privacy

* **Data Minimization:** PhishShield only processes data when you manually initiate a scan.


* **Direct Processing:** Content is sent directly from your browser to the Groq API for analysis; we do not host personal servers that log your data.


* **No Hardcoding:** The architecture strictly avoids hardcoding sensitive credentials.



## 🤝 Contributing

Contributions are welcome! Whether it's improving the AI system prompt, refining the UI, or adding new detection features, feel free to fork the repo and submit a Pull Request.


*Created with a focus on trust, modern aesthetics, and high-performance AI.* 
