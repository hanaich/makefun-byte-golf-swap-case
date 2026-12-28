import fs from "fs"
const [file] = fs.readdirSync("/input")
fs.writeFileSync("/output/" + file.replace(".in", ".out"), fs.readFileSync("/input/" + file).map((byte) => byte > 64 && byte < 91 || byte > 96 && byte < 123 ? byte ^ 32 : byte))
