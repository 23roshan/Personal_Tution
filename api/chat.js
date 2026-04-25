export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: { message: "GROQ_API_KEY not set in Vercel environment variables." }
    });
  }

  try {
    const { messages, system, max_tokens } = req.body;

    // Groq uses OpenAI chat format — put system prompt as first message
    const groqMessages = [];
    if (system) groqMessages.push({ role: "system", content: system });
    if (messages?.length) groqMessages.push(...messages);

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: groqMessages,
        max_tokens: max_tokens || 1024,
        temperature: 0.8
      })
    });

    const data = await response.json();

    if (!response.ok || data.error) {
      return res.status(response.status).json({
        error: { message: data.error?.message || "Groq API error" }
      });
    }

    // Return in Anthropic-style format so frontend works with zero changes
    const replyText = data.choices?.[0]?.message?.content || "Kuch gadbad ho gayi!";
    return res.status(200).json({
      content: [{ type: "text", text: replyText }]
    });

  } catch (err) {
    return res.status(500).json({ error: { message: "Proxy error: " + err.message } });
  }
}
