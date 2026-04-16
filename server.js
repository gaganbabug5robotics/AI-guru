const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
    const userMessage = req.body.message;

    // Replace with OpenAI or Ollama
    const reply = "AI response to: " + userMessage;

    res.json({ reply });
});

app.listen(3000, () => console.log("Server running on port 3000"));