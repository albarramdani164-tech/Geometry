const prompt = require("prompt-sync")({ sigint: true});
console.log("<---------------------->")
console.log("  RUMUS PRIMA SEGITIGA  ")
console.log("<---------------------->")
const PHI = 3.14
let LA = Number(prompt('luas alas : '))
let t = Number(prompt('tinggi : '))
let KA = Number(prompt('keliling alas : '))

let v = l * t
let l = (2 * LA) + (KA * t)

console.log(`
    Volume        : ${v.toFixed(2)} cm3
    Luas Permukaan: ${l} cm2
    `) 