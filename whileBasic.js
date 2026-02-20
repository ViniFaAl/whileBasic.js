import entradaDados from "readline-sync";

let numero = entradaDados.questionInt("Escolha um numero: ");

while (numero <= 5) {
  console.log(numero);
  numero++;
}
