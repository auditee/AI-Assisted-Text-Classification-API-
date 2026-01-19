const { classifyUsingAI } = require("../services/aiService");

exports.classifyText = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const result = await classifyUsingAI(text);
    res.json(result);

  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};
