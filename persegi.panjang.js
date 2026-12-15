const prompt = require("prompt-sync")({ sigint: true });
console.log('==================')
console.log("KALKULATOR PERSEGI PANJANG");
console.log("==================");
let s = Number(prompt("Sisi : "))
let k = Number(prompt("keliling : "))
let luas = s * s
let keliling = 4 * s
console.log(`
Luas     : ${luas} cm2
Keliling : ${keliling} cm`)