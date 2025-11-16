/*
 * ChatbotService handles sending user chat history to the Google Gemini API
 * and returns a structured chatbot response.
 * 
 * It formats messages according to the API requirements and parses the response.
 * Also removes markdown formatting.
*/

import dotenv from 'dotenv'
dotenv.config()

const API_URL = process.env.GOOGLE_API_URL
const API_KEY = process.env.GOOGLE_API_KEY
/*
 - Service that sends user messages to the Gemini API
 - and returns the assistant's reply.
 */
class ChatbotService {
  async retrieve(chatHistory) {
    try {
        // Format messages for Gemini API
        const formattedMessages = chatHistory.map(({ role, text }) => ({
          role,
          parts: [{ text }],
        }))

        // retrieve the model's reply


        const response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-goog-api-key': API_KEY,
          },
          body: JSON.stringify({ contents: formattedMessages }),
        })

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Gemini API error: ${errorText}`);
        }

        const data = await response.json()
        const candidate = data.candidates?.[0]

        let botText = ''

        if (candidate?.content?.parts?.[0]?.text) {
          botText = candidate.content.parts[0].text;
        } else if (candidate?.content?.text) {
          botText = candidate.content.text
        } else {
          botText = "Sorry, I couldn't understand the response."
        }

        botText = botText.replace(/\*\*(.*?)\*\*/g, '$1'); // remove markdown bold

        return { reply: botText }
      }
      catch (err) {
        throw (err)
      }
    } 
}

export default new ChatbotService();
