const containerProdutos = document.getElementById("produtos-container");

const produtos = [
    {
        nome: "",
        preco: ,
        imagem: "",
        descricao: ""
    },
    {
        nome: "",
        preco: ,
        imagem: "",
        descricao: ""
    },
    {
        nome: "",
        preco: ,
        imagem: "",
        descricao: ""
    },
    {
        nome: "",
        preco: ,
        imagem: "",
        descricao: ""
    },
    {
        nome: "",
        preco: ,
        imagem: "",
        descricao: ""
    }
];

function mostrarProdutos() {

    if (!containerProdutos) return;

    const html = produtos.map(item => `
        <div class="card">
            <img src="${item.imagem}" alt="${item.nome}" style="width: 100%; height: 200px; object-fit: contain;">
            <h3>${item.nome}</h3>
            <p>${item.descricao}</p>
            <p>R$ ${item.preco.toFixed(2)}</p>
        </div>
    `).join("");

    containerProdutos.innerHTML = html;
}

mostrarProdutos();

const containerCarrinho = document.getElementById("carrinho-container");
const totalElemento = document.getElementById("total");

function mostrarCarrinho() {

    if (!containerCarrinho) return;

    const html = produtos.map(item => `
        <div class="card">
            <h3>${item.nome}</h3>
            <p>${item.descricao}</p>
            <p>R$ ${item.preco.toFixed(2)}</p>
        </div>
    `).join("");

    containerCarrinho.innerHTML = html;
}

function calcularTotalAutomatico() {

    if (!totalElemento) return;

    const total = produtos.reduce((acc, item) => acc + item.preco, 0);

    totalElemento.innerText = `Total: R$ ${total.toFixed(2)}`;
}

function aplicarDesconto() {

    if (!totalElemento) return;

    const total = produtos.reduce((acc, item) => acc + item.preco, 0);
    const desconto = total * 0.9;

    totalElemento.innerText = `Total com desconto: R$ ${desconto.toFixed(2)}`;
}

mostrarCarrinho();
calcularTotalAutomatico();

window.aplicarDesconto = aplicarDesconto;
