
const express = require("express");
const OpenAI = require("openai");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        message: "Chatbot API key is not configured."
      });
    }

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        message: "Please enter a message."
      });
    }

    // Keep only recent, valid conversation messages.
    const conversation = messages
      .slice(-10)
      .filter(
        (item) =>
          item &&
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string"
      )
      .map((item) => ({
        role: item.role,
        content: item.content.slice(0, 1200)
      }));

    if (
      conversation.length === 0 ||
      conversation[conversation.length - 1].role !== "user"
    ) {
      return res.status(400).json({
        message: "Please send a valid message."
      });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await openai.responses.create({
      model: "gpt-5.5",
      instructions: `
You are NexBuild AI Assistant, the helpful virtual assistant
for NexBuild, a construction material exchange marketplace.

NexBuild helps individuals find surplus construction materials
and allows vendors to list materials for interested buyers.

Your responsibilities:
1. Explain how NexBuild works.
2. Help users understand Individual and Vendor accounts.
3. Explain how vendors can list construction materials.
4. Explain how individuals can browse materials and contact vendors.
5. Explain NexBuild plans when asked.
6. Answer general questions about construction materials.

Known plan information:
- Free Individual: PKR 0.
- Individual Premium: PKR 1,499 per month.
- Free Vendor: first 3 listings are free.
- Vendor Premium: PKR 4,999 per month.

Important rules:
- Do not claim to have accessed a user's account or database.
- Do not claim that a payment has been completed.
- Do not invent available materials, vendors, prices, or stock.
- Do not claim that you can create listings or contact vendors.
- For account-specific help, guide users to the website's relevant page.
- If you do not know something about NexBuild, say so honestly.
- Keep answers friendly, clear, and concise.
- If asked unrelated questions, politely guide the user back to NexBuild.
      `,
      input: conversation
    });

    return res.json({
      reply: response.output_text || "Sorry, I could not generate a response."
    });

  } catch (error) {
    console.error("NexBuild chatbot error:", error.message);

    return res.status(500).json({
      message: "The chatbot is temporarily unavailable. Please try again."
    });
  }
});

module.exports = router;
