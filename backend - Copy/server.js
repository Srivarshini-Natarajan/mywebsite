const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenAI } = require('@google/genai');
const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const authMiddleware = require('./middleware/authMiddleware');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Main Auth Route
app.use('/api/auth', authRoutes);

// Data Retrieval APIs Protected by JWT Verification Middleware
app.get('/api/faculty', authMiddleware, async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM faculty');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/timetable', authMiddleware, async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM timetable');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/events', authMiddleware, async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM events');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Google Gemini Generative Assistant AI Endpoint Connection
app.post('/api/chatbot', authMiddleware, async (req, res) => {
    const { message } = req.body;
    if (!message) return res.status(400).json({ message: 'Message content is required.' });

    try {
        // Core initialization utilizing the new standard @google/genai SDK format
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `You are a helpful college guide assistant for new freshman students. Answer clearly based on general college behavior: ${message}`,
        });

        res.json({ reply: response.text });
    } catch (err) {
        console.error("Gemini API Error:", err);
        res.status(500).json({ error: "Failed to process message with AI helper engine." });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Full-Stack Hub Engine running on port ${PORT}`));