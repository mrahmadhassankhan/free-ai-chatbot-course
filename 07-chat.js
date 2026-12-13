// Lesson 6: a real conversation that remembers what was said
import readline from "node:readline/promises";
import { ask } from "./ai.js";
import { rules } from "./bot.js";

// The model forgets everything between requests, so we keep the whole chat here.
// It starts with the system message: the rules and the shop facts.
const history = [{ role: "system", content: rules }];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
console.log('Kafe 22 bot. Type "bye" to leave.\n');
rl.setPrompt("You: ");
rl.prompt();

// Each line the customer types arrives here, one at a time
for await (const text of rl) {
  if (text.trim().toLowerCase() === "bye") break;
  history.push({ role: "user", content: text }); // remember the question
  const answer = await ask(history); // send the WHOLE chat
  history.push({ role: "assistant", content: answer }); // remember the reply
  console.log(`Bot: ${answer}\n`);
  rl.prompt();
}
rl.close();
