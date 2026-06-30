const botaoMenu = document.getElementById("menu-botao");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", function () {
    menu.classList.toggle("cabecalho__menu--ativo");
});