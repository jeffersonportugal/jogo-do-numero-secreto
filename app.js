let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
textosNovoJogo();

function exibirTextoNaTela (tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    // o responsiveVoice não funcionou no Edge
    // responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
    
    // vai fazer o sistema ler os textos
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function textosNovoJogo(){
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número de 1 a 10:');

}

function verificarChute() {
    let chute = document.querySelector('input').value;
    //console.log(numeroSecreto);

    if (chute == numeroSecreto){
        exibirTextoNaTela ('h1', 'Parabéns');
        let palavraTentativas = tentativas == 1 ? " tentativa" : " tentativas"; 
        let mensagemTentativas = `Você acertou o número secreto em ${tentativas} ${palavraTentativas}`
        exibirTextoNaTela ('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //exibirTextoNaTela ('h1', 'Você Errou!');
        if (chute > numeroSecreto){
            exibirTextoNaTela ('p', 'O número secreto é menor que '+chute);
            
        } else {
            exibirTextoNaTela ('p', 'O número secreto é maior que '+chute);
        }
        tentativas ++;
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeNumerosNaLista = listaDeNumerosSorteados.length;
    
    if (quantidadeDeNumerosNaLista == numeroLimite){
        listaDeNumerosSorteados = [];
    }
    
    if (listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo (){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    textosNovoJogo();
    document.getElementById('reiniciar').setAttribute('disabled',true);

}