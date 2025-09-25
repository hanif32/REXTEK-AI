import { Groq } from "groq-sdk";

const apiKey = import.meta.env.VITE_GROQ_API_KEY;

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY || "fallback-api-key",
  dangerouslyAllowBrowser: true,
});

export const requestToGroqAI = async (content, mode = "simple") => {
  try {
    const modeInstruction =
      mode === "detailed"
        ? "Jelaskan jawabanmu secara panjang, lengkap, dan detail."
        : "Berikan jawaban singkat dan sederhana.";

    const reply = await groq.chat.completions.create({
      messages: [
        { role: "system", content: modeInstruction },
        { role: "user", content },
      ],
      model: "llama-3.1-8b-instant",
    });

    return reply.choices[0].message.content;
  } catch (error) {
    console.error("Error fetching data from Groq AI:", error);
    return "Terjadi kesalahan. Silahkan coba lagi nanti.";
  }
};



// import { GroqError } from "groq-sdk";

// const GROQ_API = import.meta.env.VITE_GROQ;

// const groq = new GroqError({
//   apiKey: GROQ_API,
// });

// export const requestToGroqAI = async(content) => {
//     const reply = await groq.chat.completions.create({
//         messages: [{
//             role: "user",
//             content,
//         }],
//         model: "llama3-8b-8192",
//     });
//     return reply.choices[0].message.content;
// };

