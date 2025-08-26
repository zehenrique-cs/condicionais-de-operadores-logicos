let idade = parseInt(prompt("digite sua idade"))
let ingresso = prompt("voce tem ingresso?[S/N]") .toLowerCase()

if (ingresso === "s") {
    ingresso = true
    if(idade >= 18 && ingresso == true) {
        alert("voce pode entrar")
    } else { 
        alert(" voce nao pode entrar...")
    }
    alert("deu true")
} else if (ingresso === "n") {
    ingresso = false 
    alert("deu false")
} else {
    alert("voce digitou algo errado. fim do programa.")
}