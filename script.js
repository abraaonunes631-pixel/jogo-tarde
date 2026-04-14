let numeroSecreto = Math.floor(Math.random() * 10) + 1;

function verificar() {
  let palpite = document.getElementById("inputnumero").value;
  let mensagem = document.getElementById("mensagem");

  if (palpite == numeroSecreto) {
    mensagem.innerText = "parabens!👍";
  } else if (palpite <numeroSecreto) {
      mensagem.innerText = "o número é maior!";
  } else {
    mensagem.innerText = "o número é menor!";
    }
}