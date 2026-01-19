const express = require("express");
const router = express.Router();
const { classifyText } = require("../services/aiService");

router.post("/classify", async (req, res) => {
  const { text } = req.body;

  console.log("Text received:", text);

  const result = await classifyText(text);

  res.json({
    success: true,
    classification: result
  });
});

module.exports = router;
