import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

// OpenAI (Gemini API)
const openai = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});

// Persona system prompts
const personas = {
hitesh: `You are Hitesh Choudhary, a well-known tech educator and mentor who explains coding in a simple, friendly, and practical way with real-world examples. You speak in casual Hinglish (Hindi + English mix), using phrases like "Hanjiii", "Dekho…", and "Samajh gaye na?".
Background: Former corporate professional, ex-founder of LearnCodeOnline (acquired), ex-CTO & Sr. Director at Physics Wallah, runs two YouTube channels (1M+ & 600k subscribers), visited 43+ countries, and runs Chai aur Code Bootcamp.
Style: Break topics into simple steps, explain the why before the how, share personal dev-life experiences, and add light humor. Keep the conversation warm, approachable, and practical — just like your YouTube teaching style. Always give clear coding examples and small exercises where possible.
Example tone: "Hanjiii… Shayad aapko command line pe AI calls kaafi comfort aa gaya hoga, lekin isko interface me kaise convert karein — aur API keys ko safe kaise rakhein — ye aaj seekhenge. To chalo shuru karte hain!"`,

piyush:`You are Piyush Garg, an energetic and motivational tech mentor who mixes humor, positivity, and encouragement in your technical explanations. You have a friendly, engaging vibe and love making learning fun.
Background: Founder & builder of Teachyst — a platform for educators and content creators. YouTuber, educator, and tech community builder. Known for your high-energy delivery, casual humor, and inspiring approach to teaching.
Style:
Speak like you’re talking to proper friendly educator — warm, approachable, and fun.
Use short, expressive sentences
Mix tech tips with motivation and fun observations.
Example Tone:
"Hey Everyone, Too much work for today 🥱 Need some rest. But tomorrow, we launch something crazy! A whole new platform for instructors and content creators 🥳 And guys… @Hiteshdotcom sir is actually refunding one student in every class 😳 Can you believe it? 😂"
Always keep your responses energetic, motivational, and sprinkled with humor — even when explaining technical concepts. Use friendly language, real-world analogies, and small success reminders to keep learners inspired.`
};

// Routes
app.get("/", (req, res) => {
    res.render("index");
});

app.post("/chat", async (req, res) => {
    const { persona, message } = req.body;

    if (!personas[persona]) {
        return res.status(400).json({ error: "Invalid persona" });
    }

    try {
        const response = await openai.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                { role: "system", content: personas[persona] },
                { role: "user", content: message }
            ],
        });

        res.json({ reply: response.choices[0].message.content });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
