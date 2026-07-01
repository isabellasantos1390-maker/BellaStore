// ======================
// BellaStore - script.js
// ======================

// Recupera o carrinho salvo
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// Atualiza o contador em todas as páginas
atualizarContador();

function adicionarCarrinho(nome, preco) {
    carrinho.push({
        nome: nome,
        preco: preco
    });

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    atualizarContador();

    alert(nome + " foi adicionado ao carrinho!");
}

function atualizarContador() {
    const contador = document.getElementById("contador");

    if (contador) {
        contador.innerText = carrinho.length;
    }
}

function carregarCarrinho() {

    const lista = document.getElementById("listaCarrinho");
    const total = document.getElementById("total");

    if (!lista || !total) return;

    lista.innerHTML = "";

    let soma = 0;

    carrinho.forEach((produto) => {

        lista.innerHTML += `
            <div class="card">
                <h3>${produto.nome}</h3>
                <p>R$ ${produto.preco.toFixed(2)}</p>
            </div>
        `;

        soma += produto.preco;

    });

    total.innerHTML = "Total: R$ " + soma.toFixed(2);
}

function finalizarCompra(){

    if(carrinho.length==0){

        alert("Seu carrinho está vazio.");

        return;

    }

    alert("Compra realizada com sucesso!");

    carrinho=[];

    localStorage.removeItem("carrinho");

    atualizarContador();

    carregarCarrinho();

}
