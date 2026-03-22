let etapa = 0;

const perguntas = [
  "Quem é a pessoa mais especial pra você?",
  "Quem é a pessoa mais linda do mundo que está fazendo aniversário hoje?",
  "Sabe quem é a pessoa que mais te ama no mundo?"
];

const respostas = [
  "daniel",
  "ysabella",
  "daniel"
];

const musica = document.getElementById("musica");

// 🎵 iniciar com animação
document.body.addEventListener("click", iniciarExperiencia, { once: true });

function iniciarExperiencia() {
  musica.play().catch(() => {});

  document.querySelector(".box").classList.add("show");

  criarCoracoes();
}

function verificar() {
  let input = document.getElementById("resposta").value.toLowerCase().trim();

  if (input === respostas[etapa]) {
    etapa++;
    document.getElementById("resposta").value = "";

    if (etapa < perguntas.length) {
      document.getElementById("pergunta").innerText = perguntas[etapa];
    } else {
      document.getElementById("pergunta").innerText = "Acertou tudo! 💖";
      document.getElementById("resposta").style.display = "none";
      document.querySelector("button").style.display = "none";
      document.getElementById("link").style.display = "block";
    }
  } else {
    alert("Resposta errada 😢 tenta de novo!");
  }
}

// 💖 animação de corações
function criarCoracoes() {
  setInterval(() => {
    const coracao = document.createElement("div");
    coracao.classList.add("coracao");
    coracao.innerText = "💖";

    coracao.style.left = Math.random() * 100 + "vw";
    coracao.style.fontSize = Math.random() * 20 + 20 + "px";

    document.body.appendChild(coracao);

    setTimeout(() => {
      coracao.remove();
    }, 4000);
  }, 300);
}