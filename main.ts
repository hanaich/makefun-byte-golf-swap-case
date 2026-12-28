import fs from "fs";
const [name] = fs.readdirSync("/input");
fs.writeFileSync("/output/" + name.replace(".in", ".out"), fs.readFileSync("/input/" + name).map((byte) => byte > 64 && byte < 91 || byte > 96 && byte < 123 ? byte ^ 32 : byte));
