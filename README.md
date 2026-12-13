# Your First AI Chatbot in 60 Minutes

Free course by [Hassan AI Labs](https://hassanailabs.com). You build a chatbot for **Kafe 22**, a sample coffee shop. It answers only from the shop's own facts, and when it doesn't know something it says so instead of making it up.

Watch the lessons:
- English: https://www.youtube.com/playlist?list=PLap4Oa2uVlmU
- Urdu: https://www.youtube.com/playlist?list=PLGsfF37RkU90

## What you need
- Node.js 20 or newer
- Basic JavaScript (a function and an object)
- A free AI key from Google AI Studio: https://aistudio.google.com/apikey (no card needed)

## Setup
```bash
git clone https://github.com/mrahmadhassankhan/free-ai-chatbot-course.git
cd free-ai-chatbot-course
cp .env.example .env
```
Open `.env` and paste your key after `AI_KEY=`. Never share this file or push it to GitHub. `.gitignore` already keeps it out.

## Steps and files
| Step | File | Run |
|---|---|---|
| Why chatbots make things up | (video only) | |
| Your first message to an AI | `ai.js`, `03-first-message.js` | `npm run first` |
| Give the bot the shop's facts | `shop.js`, `04-with-facts.js` | `npm run facts` |
| Rules that keep it honest | `bot.js` | `npm run bot -- "Do you deliver?"` |
| Test it with 10 tricky questions | `06-test.js` | `npm test` |
| A real conversation with memory | `07-chat.js` | `npm run chat` |

## The whole idea in one line
The model does the talking. Your data gives the facts.

## Free limits
Free Gemini keys allow a limited number of requests per day. If you hit the limit, wait until tomorrow or use a free Groq key instead (see `.env.example`).

## License
MIT. Use it, change it, build your own bot with it.
