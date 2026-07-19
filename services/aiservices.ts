import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.EXPO_PUBLIC_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function askAI(prompt: string) {
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    return (
      chatCompletion.choices[0]?.message?.content ?? "No response received."
    );
  } catch (error) {
    console.error("Groq Error:", error);
    return "Error connecting to AI.";
  }
}
