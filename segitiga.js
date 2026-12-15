const prompt = require("prompt-sync")({ sigint: true });
console.log('==================')
console.log("KALKULATOR SEGITIGA");
console.log("==================");
let a = Number(prompt("alas : "))
let t = Number(prompt("tinggi : "))
let s = Number(prompt("sisi : "))
let luas = 1/2 * a * t
let keliling = s * s * s
console.log(`
Luas     : ${luas} cm2
Keliling : ${keliling} cm`)