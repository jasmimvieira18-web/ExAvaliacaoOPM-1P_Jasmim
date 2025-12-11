let numeroSorte = Math.floor(Math.random() * 100) + 1
let popuptexto = 'Olá Mundo!Adivinha o número em que estou a pensar.'
alert = Math.floor(popuptexto)

let adivinhar = prompt("Adivinha o numero em que estou a pensar!")
let numero = prompt("Inser um número de 1 a 100")

let certo = errado;

if (adivinhar > 100 || adivinhar <= 1) {
    alert("Esse número não é válido, recomeça.")
} else {
    while (!ganhou) {
        if (numeroSorte === adivinhar) {
            alert('Certo!!!!')
            ganhou = true;
        } else if (numeroSorte > adivinhar && numeroSorte - adivinhar <= 18
            || numeroSorte < adivinhar && adivinhar - numeroSorte <= 18) {
            alert('Quase lá!!!!')

            adivinhar = prompt('Adivinha o número em que estou a pensar, entre 1 e 10:')
            adivinhar = Math.floor((adivinhar))
        } else if (numeroSorte > adivinhar) {
            alert('Muito abaixo!')

            adivinhar = prompt('Adivinha o número em que estou a pensar, entre 1 e 10:')
            adivinhar = Math.floor((adivinhar))
        } else {
            alert('Muito acima!')

            adivinhar = prompt('Adivinha o número em que estou , entre 1 e 10:')
            adivinhar = Math.floor((adivinhar))
        }
    }
}