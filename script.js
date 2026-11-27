let felicidade = 0;

const btnLanche = document.getElementById("btn-lanche");
const btnBrincar = document.getElementById("btn-brincar");
const btnRecomecar = document.getElementById("btn-recomecar");
const contadorTexto = document.getElementById("contador");
const mensagemTexto = document.getElementById("mensagem");

function atualizarJogo(pontosGanhos) {
  felicidade += pontosGanhos;
  contadorTexto.textContent = `Felicidade: ${felicidade}`;

  if (felicidade >= 5) {
    mensagemTexto.textContent = "🎉 Seu bichinho está feliz!";
    btnLanche.disabled = true;
    btnBrincar.disabled = true;
  }
}

btnLanche.addEventListener("click", () => {
  atualizarJogo(1);
});

btnBrincar.addEventListener("click", () => {
  atualizarJogo(2);
});

btnRecomecar.addEventListener("click", () => {
  felicidade = 0;
  contadorTexto.textContent = "Felicidade: 0";
  mensagemTexto.textContent = "";
  btnLanche.disabled = false;
  btnBrincar.disabled = false;
});
