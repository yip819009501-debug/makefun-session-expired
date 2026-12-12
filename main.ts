import { writeFileSync as emit } from "node:fs";
const line = "Your session has expired, said the login page, as if we hadn't " + "just spent forty minutes together filling out its form.";
emit("/output/entry.txt", line);
console.log("session entry:", line);
