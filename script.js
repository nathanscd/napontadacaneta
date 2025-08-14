//menu

const open = document.getElementById('menu-icon');
const close = document.getElementById('close-btn');
const menu = document.getElementById('menu');

open.addEventListener('click', () => {
    menu.classList.add('show');
});

close.addEventListener('click', () => {
    menu.classList.remove('show');
});

//aulas
const aula1 = document.getElementById('aula1');

function abriraula1(){
    aula1.classList.add('show');
}

function fecharaula1(){
    aula1.classList.remove('show');
}
    
//temas semanais
const tema1 = document.getElementById('tema1-open-conteiner');

function opentema1(){
    tema1.classList.add('show');
}

function closetema1(){
    tema1.classList.remove('show');
}