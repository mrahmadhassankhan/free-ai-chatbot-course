// Lesson 2: your first message to an AI model
import { ask } from "./ai.js";

const answer = await ask([{ role: "user", content: "In one sentence, what is a latte?" }]);
console.log(answer);
