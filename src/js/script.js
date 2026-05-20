const containerProdutos = document.getElementById("produtos-container");
const containerCarrinho = document.getElementById("carrinho-container");
const totalElemento = document.getElementById("total");

const estaEmPages = window.location.pathname.includes("/pages/");
const assetsPath = estaEmPages ? "../src/assets/" : "./src/assets/";

const produtos = [
    {
        id: 1,
        nome: "Shineray SE3",
        preco: 10990,
        imagem: "shineray.png",
        descricao: "Scooter elétrica de 2000W com autonomia de 80 km."
    },
    {
        id: 2,
        nome: "Voltz EV1 Sport",
        preco: 14990,
        imagem: "voltz.png",
        descricao: "Scooter elétrica de 3000W com velocidade de até 75 km/h."
    },
    {
        id: 3,
        nome: "Leva EG1",
        preco: 25500,
        imagem: "egblack.png",
        descricao: "Moto elétrica esportiva com velocidade máxima de 110 km/h."
    },
    {
        id: 4,
        nome: "Watts W160S",
        preco: 25990,
        imagem: "watts.png",
        descricao: "Moto elétrica de 10.000W com velocidade máxima de 120 km/h."
    },
    {
        id: 5,
        nome: "Watts W125",
        preco: 15992,
        imagem: "watts2.png",
        descricao: "Moto elétrica equivalente a 125cc com autonomia de até 160 km."
    }
];

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function salvarCarrinho() {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function adicionarCarrinho(id) {
    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    carrinho.push(produto);
    salvarCarrinho();
    alert(`${produto.nome} adicionado ao carrinho!`);
}

function removerCarrinho(index) {
    carrinho.splice(index, 1);
    salvarCarrinho();
    mostrarCarrinho();
    calcularTotalAutomatico();
}

function mostrarProdutos() {
    if (!containerProdutos) return;

    const html = produtos.map(item => `
        <div class="card">
            <img src="${assetsPath}${item.imagem}" alt="${item.nome}">
            <h3>${item.nome}</h3>
            <p>${item.descricao}</p>
            <p class="card-preco"><strong>R$ ${item.preco.toFixed(2)}</strong></p>
            <button onclick="adicionarCarrinho(${item.id})">
                Adicionar ao carrinho
            </button>
        </div>
    `).join("");

    containerProdutos.innerHTML = html;
}

function mostrarCarrinho() {
    if (!containerCarrinho) return;

    if (carrinho.length === 0) {
        containerCarrinho.innerHTML = "<p>Seu carrinho está vazio.</p>";
        return;
    }

    const html = carrinho.map((item, index) => `
        <div class="card carrinho-card">
            <img src="${assetsPath}${item.imagem}" alt="${item.nome}">
            <div>
                <h3>${item.nome}</h3>
                <p>${item.descricao}</p>
                <p>R$ ${item.preco.toFixed(2)}</p>
                <button onclick="removerCarrinho(${index})">
                    Remover
                </button>
            </div>
        </div>
    `).join("");

    containerCarrinho.innerHTML = html;
}

function calcularTotalAutomatico() {
    if (!totalElemento) return;

    const total = carrinho.reduce((acc, item) => acc + item.preco, 0);
    totalElemento.innerText = `Total: R$ ${total.toFixed(2)}`;
}

function aplicarDesconto() {
    if (!totalElemento) return;

    const total = carrinho.reduce((acc, item) => acc + item.preco, 0);
    const desconto = total * 0.9;
    totalElemento.innerText = `Total com desconto: R$ ${desconto.toFixed(2)}`;
}

mostrarProdutos();
mostrarCarrinho();
calcularTotalAutomatico();

window.adicionarCarrinho = adicionarCarrinho;
window.removerCarrinho = removerCarrinho;
window.aplicarDesconto = aplicarDesconto;