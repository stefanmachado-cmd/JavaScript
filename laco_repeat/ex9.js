const resposta = ["azul", "verde", "laranja"];
let indice = 0;
let cor = resposta[indice];
while (cor !== "laranja") {
    console.log("Resposta errada, tente novamente!");
    indice++;
    cor = resposta[indice];
}
console.log("Cor correta!");
