import fs from "fs"

const name = fs.readdirSync("/input")[0]
const input = fs.readFileSync("/input/" + name, "utf8")
fs.writeFileSync("/output/" + name.replace(".in", ".out"), input.replace(/[a-zA-Z]/g, (letter) => String.fromCharCode(letter.charCodeAt(0) ^ 32)))
