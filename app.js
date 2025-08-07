let numeroSecreto = generarNumeroSecreto();
console.log(numeroSecreto);
const inputNumero = document.getElementById('inputNumero');

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function generarNumeroSecreto(){ 
    return Math.floor(Math.random()*10)+1;
}


function verificarIntento(){
    let numeroUsuario = parseInt(document.getElementById('inputNumero').value);
    console.log(numeroUsuario);
    if(numeroSecreto != numeroUsuario){
        alert('Ese no es el numero secreto, intenta nuevamente')
        document.getElementById('inputNumero').value = '';
    }

    return;
}

function reiniciarJuego(){
    location.reload();
    return;
}


asignarTextoElemento('h1', 'Juego del numero secreto');
asignarTextoElemento('p', 'Indica un numero del 1 al 10');