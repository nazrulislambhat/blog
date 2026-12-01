// Sends a plain message to the owner. Usage: node desk/say.mjs "text"
import { say } from "./lib.mjs";
await say(process.argv.slice(2).join(" "));
