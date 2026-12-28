import fs from "fs";

const fileName = fs.readdirSync("/input")[0];
const input = fs.readFileSync("/input/" + fileName);
const answer = input.map((byte) => (byte > 64 && byte < 91) || (byte > 96 && byte < 123) ? byte ^ 32 : byte);
fs.writeFileSync("/output/" + fileName.replace(".in", ".out"), answer);
