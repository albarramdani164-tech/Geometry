const prompt = require('prompt-sync')({sigint:true})
console.log('==================')
console.log('RUMUS BALOK')
console.log('------------------')
let panjang = Number(prompt('Panjang : '))
let l       = Number(prompt('Lebar   : '))
let t       = Number(prompt('Tinggi  : '))
let volume = p * l * t
let luas_permukaan = (2 * (p*l)) + (2*(p*t)) + (2*(l*t))

console.log(`
Volume        : ${volume} cm3
Luas permukaan: ${luas_permukaan.toFixed(2)} cm2`)