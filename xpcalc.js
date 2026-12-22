let heroi = "Julian Loki"
let xp = 1000
let nivel = ""

// // 1000 cai em bronze, já que o enunciado não definiu exatamente

if (xp < 1000){
    nivel = "Ferro"
} else if (xp <= 2000){
    nivel = "Bronze"
} else if (xp <= 5000){
    nivel =  "Prata"
} else if (xp <= 7000){
    nivel = "Ouro"
} else if (xp <= 8000){
    nivel = "Platina"
} else if (xp <= 9000){
    nivel = "Ascendente"
} else if (xp <= 10000){
   nivel = "Imortal"
} else if (xp >= 10001){
    nivel = "Radiante"
}

console.log("O herói de nome " + heroi + " está no nível " + nivel)