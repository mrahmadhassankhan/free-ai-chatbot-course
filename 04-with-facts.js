// Lesson 4: give the bot the shop's facts
import { ask } from "./ai.js";
import { shop } from "./shop.js";

const question = process.argv.slice(2).join(" ") || "How much is a latte?";
const answer = await ask([
  { role: "system", content: `You are the assistant for this coffee shop.\n${shop}` },
  { role: "user", content: question },
]);
console.log(answer);
