import { GoogleGenerativeAI } from 'https://esm.run/@google/generative-ai';

let genAI = null;
let chatSession = null;

document.addEventListener("DOMContentLoaded", () => {
    const fab = document.getElementById('ai-assistant-fab');
    const chatWindow = document.getElementById('ai-chat-window');
    const closeBtn = document.getElementById('ai-close-btn');
    const settingsBtn = document.getElementById('ai-settings-btn');
    const modal = document.getElementById('api-key-modal');
    const modalContent = document.getElementById('api-key-modal-content');
    const saveKeyBtn = document.getElementById('save-api-key-btn');
    const cancelKeyBtn = document.getElementById('cancel-api-key-btn');
    const keyInput = document.getElementById('gemini-api-key-input');
    
    const chatForm = document.getElementById('ai-chat-form');
    const chatInput = document.getElementById('ai-chat-input');
    const chatSubmit = document.getElementById('ai-chat-submit');
    const chatMessages = document.getElementById('ai-chat-messages');

    // Make FAB visible if we are NOT in onboarding
    // Listen to global nav changes from app.js indirectly or just check on load
    setInterval(() => {
        if (window.currentModule !== 'ONBOARDING') {
            fab.classList.remove('hidden');
        } else {
            fab.classList.add('hidden');
            closeChat();
        }
    }, 500);

    // Initialization check
    function initGemini() {
        const storedKey = localStorage.getItem('gemini_api_key');
        if (storedKey) {
            try {
                genAI = new GoogleGenerativeAI(storedKey);
                chatInput.disabled = false;
                chatSubmit.disabled = false;
                chatInput.placeholder = "Ask your wellness coach...";
            } catch (e) {
                console.error("Invalid API Key format", e);
                genAI = null;
            }
        } else {
            chatInput.disabled = true;
            chatSubmit.disabled = true;
            chatInput.placeholder = "Please set API Key in settings ⚙️";
        }
    }
    initGemini();

    // UI Toggles
    function openChat() {
        chatWindow.classList.remove('translate-y-[120%]', 'opacity-0');
        chatWindow.classList.add('translate-y-0', 'opacity-100');
    }

    function closeChat() {
        chatWindow.classList.remove('translate-y-0', 'opacity-100');
        chatWindow.classList.add('translate-y-[120%]', 'opacity-0');
    }

    function openModal() {
        modal.classList.remove('hidden');
        keyInput.value = localStorage.getItem('gemini_api_key') || '';
        setTimeout(() => {
            modalContent.classList.remove('scale-95', 'opacity-0');
            modalContent.classList.add('scale-100', 'opacity-100');
        }, 10);
    }

    function closeModal() {
        modalContent.classList.remove('scale-100', 'opacity-100');
        modalContent.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }

    fab.addEventListener('click', openChat);
    closeBtn.addEventListener('click', closeChat);
    settingsBtn.addEventListener('click', openModal);
    cancelKeyBtn.addEventListener('click', closeModal);

    saveKeyBtn.addEventListener('click', () => {
        const val = keyInput.value.trim();
        if (val) {
            localStorage.setItem('gemini_api_key', val);
            initGemini();
            // Start fresh session next time
            chatSession = null; 
            closeModal();
            addMessage("API Key saved securely! How can I help you?", "ai");
        }
    });

    // Chat Logic
    function getContextPrompt() {
        // Collect dynamic state from the SPA
        const goal = localStorage.getItem('userGoal') || 'General Wellness';
        const module = window.currentModule || 'Unknown';
        
        return `You are "Lumina Guide", a supportive, concise, and helpful AI Wellness Coach deployed inside the Lumina Fresh Single Page Application.
Current User Context:
- Main Goal: ${goal}
- Current View: ${module}
- Persona: Calm, encouraging, slightly pastel-goth but elegant. Use short responses (2-3 sentences max) with an occasional emoji. 
- You should give advice specifically tailored to their Main Goal. For example, if Goal is "Shred", recommend high protein or high intensity. If "Zen", recommend mindfulness.
- If asked about what they are looking at, refer to the "Current View" above.`;
    }

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = sender === 'user' 
            ? 'bg-secondary text-white rounded-2xl rounded-tr-none px-4 py-3 text-sm shadow-sm max-w-[85%] self-end'
            : 'bg-surface-container rounded-2xl rounded-tl-none px-4 py-3 text-sm text-on-surface shadow-sm max-w-[85%] self-start border border-outline-variant/10';
        div.textContent = text;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!genAI) {
            openModal();
            return;
        }

        const msg = chatInput.value.trim();
        if (!msg) return;

        addMessage(msg, 'user');
        chatInput.value = '';
        chatInput.disabled = true;
        chatSubmit.disabled = true;
        
        // Show loading state
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'text-on-surface-variant text-xs italic animate-pulse self-start';
        loadingDiv.textContent = 'Thinking...';
        chatMessages.appendChild(loadingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        try {
            if (!chatSession) {
                const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
                chatSession = model.startChat({
                    history: [
                        {
                            role: "user",
                            parts: [{ text: getContextPrompt() }]
                        },
                        {
                            role: "model",
                            parts: [{ text: "Understood. I am Lumina Guide, ready to help." }]
                        }
                    ],
                });
            }

            const result = await chatSession.sendMessage(msg);
            const response = await result.response;
            const textHTML = response.text();
            
            loadingDiv.remove();
            addMessage(textHTML, 'ai');

        } catch (error) {
            console.error("Gemini API Error:", error);
            loadingDiv.remove();
            addMessage("Oops, I encountered an issue connecting to the wellness cloud. Please check your API key or connection.", "ai");
            chatSession = null; // reset session in case of auth error
        } finally {
            chatInput.disabled = false;
            chatSubmit.disabled = false;
            chatInput.focus();
        }
    });

});
