const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

exports.gerarResposta = async (prompt) => {
  try {
    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant", // 👈 modelo atualizado
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return response.choices[0].message.content;

  } catch (error) {
    console.error("Erro Groq:", error);
    throw new Error("Erro ao chamar IA");
  }
};