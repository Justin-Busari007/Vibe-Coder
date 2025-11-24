// ==========================================
// Vibe Coding App - AI-Powered Code Generator
// Justin Obasuyi
//
// ==========================================

const API_KEY = "";

let conversationHistory = [];
let generatedCode = "";
let darkMode = false;
let debugMode = false;

function initHTML() {
    const html = `
        <style>
            :root {
                --bg-primary: #f5f5f5;
                --bg-secondary: white;
                --bg-tertiary: #f9f9f9;
                --text-primary: #333;
                --text-secondary: #555;
                --border-color: #ddd;
                --user-msg: #e3f2fd;
                --ai-msg: #f1f1f1;
                --system-msg: #fff3cd;
            }
            
            body.dark-mode {
                --bg-primary: #1a1a1a;
                --bg-secondary: #2d2d2d;
                --bg-tertiary: #242424;
                --text-primary: #e0e0e0;
                --text-secondary: #b0b0b0;
                --border-color: #444;
                --user-msg: #1e3a5f;
                --ai-msg: #3a3a3a;
                --system-msg: #4a3c1f;
            }
            
            body {
                font-family: Arial, sans-serif;
                max-width: 1200px;
                margin: 20px auto;
                padding: 20px;
                background: var(--bg-primary);
                color: var(--text-primary);
                transition: background 0.3s, color 0.3s;
            }
            
            h1 {
                text-align: center;
                color: var(--text-primary);
            }
            
            .controls {
                display: flex;
                justify-content: center;
                gap: 15px;
                margin-bottom: 20px;
            }
            
            .toggle-btn {
                padding: 8px 16px;
                background: var(--bg-secondary);
                color: var(--text-primary);
                border: 2px solid var(--border-color);
                border-radius: 5px;
                cursor: pointer;
                font-size: 14px;
                transition: all 0.3s;
            }
            
            .toggle-btn:hover {
                border-color: #007bff;
            }
            
            .toggle-btn.active {
                background: #007bff;
                color: white;
                border-color: #007bff;
            }
            
            .section {
                background: var(--bg-secondary);
                padding: 20px;
                margin: 15px 0;
                border-radius: 8px;
                border: 1px solid var(--border-color);
                transition: background 0.3s, border 0.3s;
            }
            
            label {
                display: block;
                margin-bottom: 5px;
                font-weight: bold;
                color: var(--text-secondary);
            }
            
            input[type="text"], input[type="password"], textarea {
                width: 100%;
                padding: 10px;
                border: 1px solid var(--border-color);
                border-radius: 5px;
                font-size: 14px;
                box-sizing: border-box;
                background: var(--bg-tertiary);
                color: var(--text-primary);
                transition: background 0.3s, color 0.3s, border 0.3s;
            }
            
            textarea {
                font-family: monospace;
                min-height: 150px;
                resize: vertical;
            }
            
            button {
                padding: 10px 20px;
                background: #007bff;
                color: white;
                border: none;
                border-radius: 5px;
                cursor: pointer;
                font-size: 14px;
                margin-right: 10px;
            }
            
            button:hover {
                background: #0056b3;
            }
            
            button:disabled {
                background: #ccc;
                cursor: not-allowed;
            }
            
            button.debug {
                background: #ff9800;
            }
            
            button.debug:hover {
                background: #e68900;
            }
            
            .chat-box {
                background: var(--bg-tertiary);
                border: 1px solid var(--border-color);
                padding: 15px;
                height: 300px;
                overflow-y: auto;
                margin-bottom: 10px;
                border-radius: 5px;
                transition: background 0.3s, border 0.3s;
            }
            
            .message {
                margin: 8px 0;
                padding: 8px;
                border-radius: 5px;
            }
            
            .user { background: var(--user-msg); }
            .ai { background: var(--ai-msg); }
            .system { background: var(--system-msg); font-size: 13px; }
            .debug { background: #ffebee; color: #c62828; border-left: 3px solid #c62828; }
            
            body.dark-mode .debug { background: #4a1f1f; color: #ff8a80; border-left: 3px solid #ff8a80; }
            
            .output-area {
                margin-top: 15px;
                min-height: 300px;
                border: 2px solid var(--border-color);
                background: var(--bg-secondary);
                transition: background 0.3s, border 0.3s;
                position: relative;
                overflow: hidden;
            }
            
            .debug-panel {
                display: none;
                background: var(--bg-tertiary);
                border: 2px solid #ff9800;
                padding: 15px;
                margin-top: 10px;
                border-radius: 5px;
            }
            
            .debug-panel.active {
                display: block;
            }
            
            .debug-panel h3 {
                margin-top: 0;
                color: #ff9800;
            }
            
            .debug-info {
                font-family: monospace;
                font-size: 12px;
                white-space: pre-wrap;
                background: var(--bg-secondary);
                padding: 10px;
                border-radius: 3px;
                max-height: 200px;
                overflow-y: auto;
            }
        </style>
        
        <h1>Vibe Coder</h1>
        
        <div class="controls">
            <button class="toggle-btn" id="darkModeBtn">Dark Mode</button>
            <button class="toggle-btn" id="debugModeBtn">Debug Mode</button>
        </div>
        
        <div class="section">
            <label>API Key:</label>
            <input type="password" id="apiKey" placeholder="Enter your OpenAI API key (sk-...)" />
        </div>
        
        <div class="section">
            <label>Conversation:</label>
            <div id="chatBox" class="chat-box"></div>
            <textarea id="userInput" placeholder="Describe the code you want (e.g., 'Make a red bouncing ball')"></textarea>
            <br><br>
            <button id="sendBtn">Send</button>
            <button id="clearBtn">Clear Chat</button>
        </div>
        
        <div class="section">
            <label>Generated Code:</label>
            <textarea id="codeArea" readonly></textarea>
            <br><br>
            <button id="runBtn">Run Code</button>
            <button id="copyBtn">Copy Code</button>
            <button id="exportBtn">Export</button>
            <button id="analyzeBtn" class="debug">Analyze Code</button>
            
            <div id="debugPanel" class="debug-panel">
                <h3>Debug Analysis</h3>
                <div id="debugInfo" class="debug-info">No analysis yet...</div>
            </div>
        </div>
        
        <div class="section">
            <label>Output:</label>
            <div id="outputArea" class="output-area"></div>
        </div>
    `;
    
    document.body.innerHTML = html;
    
    const apiKeyInput = document.getElementById('apiKey');
    if (API_KEY) apiKeyInput.value = API_KEY;
    
    document.getElementById('sendBtn').addEventListener('click', handleSend);
    document.getElementById('runBtn').addEventListener('click', handleRun);
    document.getElementById('copyBtn').addEventListener('click', handleCopy);
    document.getElementById('exportBtn').addEventListener('click', handleExport);
    document.getElementById('clearBtn').addEventListener('click', handleClear);
    document.getElementById('darkModeBtn').addEventListener('click', toggleDarkMode);
    document.getElementById('debugModeBtn').addEventListener('click', toggleDebugMode);
    document.getElementById('analyzeBtn').addEventListener('click', analyzeCode);
    
    addMessage("Enter your API key and describe what code you want!", "system");
}

function toggleDarkMode() {
    darkMode = !darkMode;
    document.body.classList.toggle('dark-mode', darkMode);
    const btn = document.getElementById('darkModeBtn');
    btn.classList.toggle('active', darkMode);
    btn.textContent = darkMode ? 'Light Mode' : 'Dark Mode';
    addMessage(`Dark mode ${darkMode ? 'enabled' : 'disabled'}`, "system");
}

function toggleDebugMode() {
    debugMode = !debugMode;
    const btn = document.getElementById('debugModeBtn');
    btn.classList.toggle('active', debugMode);
    addMessage(`Debug mode ${debugMode ? 'enabled' : 'disabled'}. ${debugMode ? 'Extra logging and analysis will be shown.' : ''}`, "system");
}

function addMessage(text, type) {
    const chatBox = document.getElementById('chatBox');
    const msg = document.createElement('div');
    msg.className = `message ${type}`;
    msg.textContent = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function handleSend() {
    const userInput = document.getElementById('userInput');
    const apiKey = document.getElementById('apiKey').value.trim() || API_KEY;
    const message = userInput.value.trim();
    
    if (!apiKey) {
        addMessage("Please enter your API key first!", "system");
        return;
    }
    
    if (!message) return;
    
    addMessage(message, "user");
    userInput.value = '';
    
    conversationHistory.push({ role: "user", content: message });
    
    const sendBtn = document.getElementById('sendBtn');
    sendBtn.disabled = true;
    sendBtn.textContent = "Generating...";
    
    if (debugMode) {
        addMessage(`[DEBUG] Sending request to API with ${conversationHistory.length} messages in history`, "debug");
    }
    
    try {
        const response = await callAPI(apiKey);
        addMessage(response, "ai");
        conversationHistory.push({ role: "assistant", content: response });
        
        const code = extractCode(response);
        if (code) {
            generatedCode = code;
            document.getElementById('codeArea').value = code;
            addMessage("Code generated! Click 'Run Code' to execute.", "system");
            
            if (debugMode) {
                addMessage(`[DEBUG] Extracted ${code.length} characters of code`, "debug");
            }
        }
    } catch (error) {
        addMessage(`Error: ${error.message}`, "system");
        if (debugMode) {
            addMessage(`[DEBUG] Full error: ${error.stack || error}`, "debug");
        }
    } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = "Send";
    }
}

async function callAPI(apiKey) {
    const systemMsg = {
        role: "system",
        content: "You are a code generator. Generate JavaScript code based on user requests. Wrap code in ```javascript``` blocks. A variable named 'container' is ALREADY provided – never declare it. Use container.appendChild() instead of document.body.appendChild(). Prefer to size canvases and main visuals using container.clientWidth and container.clientHeight. Keep code simple and working."
    };
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'gpt-4o',
            messages: [systemMsg, ...conversationHistory],
            max_tokens: 1000
        })
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'API request failed');
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
}

function extractCode(text) {
    const match = text.match(/```(?:javascript|js)?\n([\s\S]*?)```/);
    return match ? match[1].trim() : null;
}

function handleRun() {
    if (!generatedCode) {
        addMessage("No code to run yet!", "system");
        return;
    }
    
    const outputArea = document.getElementById('outputArea');
    outputArea.innerHTML = '';

    const originalAppendChild = outputArea.appendChild.bind(outputArea);
    outputArea.appendChild = function(node) {
        try {
            if (node && node.tagName === 'CANVAS') {
                const containerWidth = outputArea.clientWidth || 900;
                const originalWidth = node.width || 900;
                const originalHeight = node.height || 400;
                const aspect = originalWidth / originalHeight || 2.25;

                const canvasWidth = containerWidth;
                const canvasHeight = canvasWidth / aspect;

                // Internal resolution
                node.width = canvasWidth;
                node.height = canvasHeight;

                node.style.width = '100%';
                node.style.height = 'auto';
                node.style.display = 'block';
            } else if (node && node.style) {
                node.style.maxWidth = '100%';
            }
        } catch (e) {
        }
        return originalAppendChild(node);
    };
    
    if (debugMode) {
        addMessage(`[DEBUG] Executing code...`, "debug");
        const startTime = performance.now();
        
        try {
            const func = new Function('container', generatedCode);
            func(outputArea);
            const endTime = performance.now();
            addMessage(`Code executed successfully!`, "system");
            addMessage(`[DEBUG] Execution time: ${(endTime - startTime).toFixed(2)}ms`, "debug");
        } catch (error) {
            const endTime = performance.now();
            addMessage(`Runtime error: ${error.message}`, "system");
            addMessage(`[DEBUG] Error at line: ${error.lineNumber || 'unknown'}, execution time: ${(endTime - startTime).toFixed(2)}ms`, "debug");
            addMessage(`[DEBUG] Stack trace: ${error.stack}`, "debug");
        }
    } else {
        try {
            const func = new Function('container', generatedCode);
            func(outputArea);
            addMessage("Code executed successfully!", "system");
        } catch (error) {
            addMessage(`Runtime error: ${error.message}`, "system");
        }
    }
}

async function analyzeCode() {
    if (!generatedCode) {
        addMessage("No code to analyze yet!", "system");
        return;
    }
    
    const apiKey = document.getElementById('apiKey').value.trim() || API_KEY;
    if (!apiKey) {
        addMessage("Please enter your API key first!", "system");
        return;
    }
    
    const analyzeBtn = document.getElementById('analyzeBtn');
    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";
    
    addMessage("Analyzing code for potential issues...", "system");
    
    try {
        const analysis = await callDebugAPI(apiKey);
        
        const debugPanel = document.getElementById('debugPanel');
        const debugInfo = document.getElementById('debugInfo');
        debugPanel.classList.add('active');
        debugInfo.textContent = analysis;
        
        addMessage("Code analysis complete! Check the debug panel below.", "system");
        addMessage("Would you like me to fix these issues? Just describe what to fix in the chat!", "system");
    } catch (error) {
        addMessage(`Analysis error: ${error.message}`, "system");
    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "🔍 Analyze Code";
    }
}

async function callDebugAPI(apiKey) {
    const debugPrompt = {
        role: "system",
        content: "You are a code critic and debugger. Analyze the provided JavaScript code for: 1) Potential bugs, 2) Performance issues, 3) Best practice violations, 4) Security concerns. Be concise but thorough."
    };
    
    const codeMessage = {
        role: "user",
        content: `Analyze this code:\n\n\`\`\`javascript\n${generatedCode}\n\`\`\``
    };
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'gpt-4o',
            messages: [debugPrompt, codeMessage],
            max_tokens: 500
        })
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'API request failed');
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
}

function handleCopy() {
    if (!generatedCode) return;
    navigator.clipboard.writeText(generatedCode);
    addMessage("Code copied to clipboard!", "system");
}

function handleExport() {
    if (!generatedCode) {
        addMessage("No code to export yet!", "system");
        return;
    }
    
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated Code - Vibe Coding App</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: Arial, sans-serif;
        }
        #container {
            width: 100vw;
            height: 100vh;
        }
    </style>
</head>
<body>
    <div id="container"></div>
    <script>
        const container = document.getElementById('container');
        
        // Generated code starts here
        ${generatedCode}
        // Generated code ends here
    </script>
</body>
</html>`;
    
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vibe-code-${Date.now()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    addMessage("Code exported as standalone HTML file!", "system");
}

function handleClear() {
    conversationHistory = [];
    generatedCode = "";
    document.getElementById('chatBox').innerHTML = '';
    document.getElementById('codeArea').value = '';
    document.getElementById('outputArea').innerHTML = '';
    document.getElementById('debugPanel').classList.remove('active');
    addMessage("Chat cleared. Start fresh!", "system");
}

initHTML();