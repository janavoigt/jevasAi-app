import axios from "axios";
const { apikey } = require("../contants");

const openAiInstance = axios.create({
  headers: {
    Authorization: `Bearer ${apikey}`,
    "Content-Type": "application/json",
  },
});

const openAiEndpoint = "https://api.openai.com/v1/chat/completions";
const dalleEndpoint = "https://api.openai.com/v1/images/generations";

export const apiCall = async (
  prompt: any,
  updatedMessages: { role: string; content: string }[]
) => {
  try {
    const messages = [
      {
        role: "user",
        content:
          'Does this message contain an image generation request? Respond with a simple "yes" or "no". Message: ' +
          prompt,
      },
    ];

    const response = await openAiInstance.post(openAiEndpoint, {
      model: "gpt-5-nano",
      messages: messages,
    });

    let isArt = response.data.choices[0]?.message?.content;
    if (isArt.toLowerCase().includes("yes")) {
      console.log("dalle api");
      return dalleApiCall(prompt, messages || []);
    } else {
      console.log("chat gpt api");
      return chatGptApiCall(prompt, messages || []);
    }
  } catch (error: any) {
    console.log("UNKNOWN ERROR:", error);
    return Promise.resolve({ success: false, msg: error.message });
  }
};

const chatGptApiCall = async (prompt: any, messages: any) => {
  try {
    const response = await openAiInstance.post(openAiEndpoint, {
      model: "gpt-3.5-turbo",
      messages,
    });
    let answer = response.data.choices[0]?.message?.content;
    messages.push({ role: "assistant", content: answer.trim() });
    return Promise.resolve({ success: true, msg: messages });
  } catch (error: any) {
    console.log("CHAT GPT API ERROR:", error);
    return Promise.resolve({ success: false, msg: error.message });
  }
};

const dalleApiCall = async (prompt: any, messages: any) => {
  try {
    const response = await openAiInstance.post(dalleEndpoint, {
      prompt: prompt,
      n: 1,
      size: "512x512",
    });
    let imageUrl = response.data.data[0]?.url;
    console.log("got url of the image:", imageUrl);
    messages.push({ role: "assistant", content: imageUrl });
    return Promise.resolve({ success: true, msg: messages });
  } catch (error: any) {
    console.log("DALLE API ERROR:", error);
    return Promise.resolve({ success: false, msg: error.message });
  }
};
