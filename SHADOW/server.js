require("dotenv").config();
const express = require("express");
const OpenAI = require("openai");

const app = express();
app.use(express.json());

// CORS sans installer de paquet supplémentaire
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

app.use(express.static(__dirname));

const apiKey = process.env.OPENAI_API_KEY;
const openai = apiKey ? new OpenAI({ apiKey: apiKey }) : null;

app.post("/api/question", async (req, res) => {
  try {
    const question = req.body.question;

    if (!question || typeof question !== "string") {
      return res.status(400).json({ erreur: "ECRIS UNE QUESTION." });
    }

    if (!openai) {
      return res.status(503).json({
        erreur: "La clé API n'est pas configurée sur le serveur.",
      });
    }

    const reponse = await openai.responses.create({
      model: "gpt-6.2-astra", // vérifie que ce nom de modèle est exact
      instructions:
        "Tu es EDUSCHOOL AI, un assistant scolaire qui explique les cours simplement.",
      input: question,
    });

    res.json({ reponse: reponse.output_text });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ erreur: "Impossible de répondre pour le moment." });
  }
});

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "EDUSCHOOL fonctionne correctement !",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("EDUSCHOOL AI est prêt sur le port " + PORT + " !");
});

















