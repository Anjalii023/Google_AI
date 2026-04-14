# Lumina Fresh - Smart Wellness Assistant
**Author:** [Anjalii023](https://github.com/Anjalii023)

Lumina Fresh is a modern, Single-Page Application (SPA) designed to serve as a comprehensive wellness tracker, paired seamlessly with a "Smart Wellness Assistant" powered by Google's Gemini AI.

## 1. Chosen Vertical
**Health & Wellness**
This project represents a holistic wellness platform. We focused on tracking daily caloric logic, macronutrient balances, mindfulness (Zen), high-intensity goals (Shred, Beast), and movement vitality.

## 2. Approach and Logic
Our approach is built around a "Pastel Wellness" aesthetic combined with context-aware logic:
- **Module-based Architecture**: The interface consists of 12 internal states (Onboarding, Dashboard, Food Log, Stats, Planner, Profile, Activity, Social, etc.) managed by a centralized router in `app.js`.
- **Dynamic Context API**: The AI Assistant does not operate in a vacuum. Under the hood, `assistant.js` constructs a dynamic prompt containing your exact `userGoal` chosen during onboarding and the `currentModule` you are actively looking at. This ensures the AI always understands your visual context before answering.
- **Client-Side Security**: To ensure safe and responsible implementation preventing leaked API keys in public repositories, the Gemini API key is collected natively in the client via a beautiful modal UI and stored securely in browser `localStorage`. 

## 3. How the Solution Works
1. **Frontend Foundation**: The solution uses vanilla HTML, JS, and TailwindCSS (via CDN) to maintain a highly lightweight performance footprint without complex transpilation steps. 
2. **Onboarding**: Upon first load, the user selects a wellness focus (e.g., Shred, Beast, Zap, Zen). This is written to local storage.
3. **Data Dashboard**: Users can interact with the movement ring, swap engine, and explore recipes.
4. **Google Services Integration**: We leverage `@google/generative-ai` via an ES Module import. 
5. **The Smart Assistant**: Tapping the sparkling FAB in the bottom right corner opens "Lumina Guide." The assistant connects dynamically to the `gemini-2.0-flash` model, injecting the context of your goals into its system instructions on the fly to give highly personalized wellness advice.

## 4. Assumptions Made
- We assumed users do not have a dedicated backend running, so API key provision must be done securely by the client at runtime.
- The "Food Log" and tracking numbers on the dashboard are mocked in this iteration to prioritize the smart integration architecture and front-end aesthetic.
- The environment requires modern browsers supporting ES modules to load the Google Generative AI SDK over CDN natively.

## 5. How to Run Locally
Because this project uses vanilla ES Modules without a bundler, no extensive `npm install` is needed, but it *must* be served over HTTP/HTTPS, not using the `file://` protocol.

**Option A (Python):**
```bash
python3 -m http.server 8080
```
**Option B (Node):**
```bash
npx serve .
```

Open `http://localhost:8080/` in your browser. Click the Settings cog strictly inside the Chat Window to insert your Gemini API Key and start chatting with Lumina Guide!
