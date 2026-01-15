let carrinho = [];
let total = 0;

/* CARRINHO */
function addCarrinho(nome, preco) {
  carrinho.push({ nome, preco });
  total += preco;
  render();
}

function render() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";
  carrinho.forEach(item => {
    const li = document.createElement("li");
    li.innerText = `${item.nome} - R$${item.preco}`;
    lista.appendChild(li);
  });
  document.getElementById("total").innerText = total;
}

/* LOGIN */
function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;
  if (user && pass) {
    localStorage.setItem("usuario", user);
    document.getElementById("loginStatus").innerText = "Logado com sucesso";
  } else {
    document.getElementById("loginStatus").innerText = "Erro no login";
  }
}

/* PAGAMENTO */
function pix() {
  alert("PIX Núcleo Underground × 559\nChave: 11958724098");
}

function mp() {
  window.open("https://link.mercadopago.com.br/seulink");
}

/* DROP CONTAGEM */
let tempo = 3600;
setInterval(() => {
  tempo--;
  document.getElementById("contador").innerText =
    tempo > 0 ? tempo + " segundos" : "DROP ENCERRADO";
}, 1000);
