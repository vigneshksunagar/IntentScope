require('dotenv').config();
const express = require('express');
const path = require('path');
const { GoogleGenAI } = require('@google/genai');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// HTML Page Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/analysis', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'analysis.html'));
});

app.get('/features', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'features.html'));
});

app.get('/methodology', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'methodology.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'about.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'contact.html'));
});

// Analyze Endpoint
app.post('/analyze', async (req, res) => {
    try {
        const { jobRole, experienceLevel, industry, interviewQuestion, candidateAnswer } = req.body;

        if (!jobRole || !experienceLevel || !industry || !interviewQuestion || !candidateAnswer) {
            return res.status(400).json({ error: 'All fields are required.' });
        }

        const prompt = `
You are an expert technical interviewer and behavioral communication coach for a high-end enterprise.
Analyze the following candidate interview response. 

Job Role: ${jobRole}
Experience Level: ${experienceLevel}
Industry: ${industry}

Interview Question: "${interviewQuestion}"
Candidate Answer: "${candidateAnswer}"

Provide a structured analysis in JSON format ONLY. Ensure the JSON is valid and strictly matches this structure:
{
  "CommunicationScore": 85,
  "ConfidenceScore": 75,
  "TechnicalClarity": "Brief summary of technical clarity...",
  "Weaknesses": ["Weakness 1", "Weakness 2"],
  "ImprovedAnswer": "A highly professional, improved version of the answer.",
  "InterviewerIntent": "What the interviewer is really looking for by asking this.",
  "SuggestedImprovement": "Actionable feedback for the candidate.",
  "NextLikelyQuestion": "What the interviewer would ask next based on this response."
}
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
            }
        });

        const text = response.text;
        const analysisData = JSON.parse(text);

        res.json(analysisData);

    } catch (error) {
        console.error('Error analyzing response:', error);
        res.status(500).json({ error: 'Failed to analyze response. Please try again later.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
