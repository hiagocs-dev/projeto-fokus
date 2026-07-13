const html = document.querySelector('html')
const focoBt = document.querySelector('.app__card-button--foco')
const descansoCurtoBt = document.querySelector('.app__card-button--curto')
const descansoLongoBt = document.querySelector('.app__card-button--longo')
const tempoNaTela = document.querySelector('#timer')
const titulo = document.querySelector('.app__title')
const startPauseBt = document.querySelector('.app__card-primary-button')
const banner = document.querySelector('.app__image')
const botoes = document.querySelectorAll('.app__card-button')
const musicaFocoInput = document.querySelector('#alternar-musica')
const iniciarOuPausarBt = document.querySelector('#start-pause span')
const iniciarOuPausarImg = document.querySelector('.app__card-primary-butto-icon')
const musica = new Audio('/sons/luna-rise-part-one.mp3')
const tempoFinalizado = new Audio('/sons/beep.mp3')
const audioPlay = new Audio('/sons/play.wav')
const audioPause = new Audio('/sons/pause.mp3')
musica.loop = true
let intervaloId = null

//timer dos botoes
let tempoDecorridoEmSegundos = 5

musicaFocoInput.addEventListener('change', () => {
    if (musica.paused) {
        musica.play()
    } else {
        musica.pause()
    }
})

focoBt.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 5
    alterarContexto('foco')
    focoBt.classList.add('active')
    mostrarTempoNaTela()
})

descansoCurtoBt.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 300
    alterarContexto('descanso-curto')
    descansoCurtoBt.classList.add('active')
    mostrarTempoNaTela()
})

descansoLongoBt.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 900
    alterarContexto('descanso-longo')
    descansoLongoBt.classList.add('active')
    mostrarTempoNaTela()
})

function alterarContexto(contexto) {
    mostrarTempoNaTela()
    botoes.forEach(function (contexto){
        contexto.classList.remove('active')
    })
    html.setAttribute('data-contexto', contexto)
    banner.setAttribute('src', `/imagens/${contexto}.png`)

    switch (contexto) {
        case 'foco':
            titulo.innerHTML = `
                Otimize sua produtividade,
                <strong class="app__title-strong">mergulhe no que importa.</strong>
            `
            break;
        case 'descanso-curto':
            titulo.innerHTML = `
                Que tal dar uma respirada? 
                <strong class="app__title-strong">Faça uma pausa curta!</strong>
            `
            break;
        case 'descanso-longo':
            titulo.innerHTML = `
                Hora de voltar à superfície. 
                <strong class="app__title-strong">Faça uma pausa longa.</strong>
            `
            break;
        default:
            break;
    }
}

function contagemRegressiva() {
    if (tempoDecorridoEmSegundos == 0) {
        //tempoFinalizado.play()
        alert('Tempo finalizado')
        const focoAtivo = html.getAttribute('data-contexto') == 'foco'
        if (focoAtivo) {
            const evento = new CustomEvent('FocoFinalizado')
            document.dispatchEvent(evento)
        }
        zerar()
        return
    }
    tempoDecorridoEmSegundos -= 1
    mostrarTempoNaTela()
}

startPauseBt.addEventListener('click', iniciarOuPausar)

function iniciarOuPausar() {
    if (intervaloId) {
        audioPause.play()
        zerar()
        return
    } 
    audioPlay.play()
    intervaloId = setInterval(contagemRegressiva, 1000)
    iniciarOuPausarBt.textContent = 'Pausar'
    iniciarOuPausarImg.src = '/imagens/pause.png'
}

function zerar() {
    clearInterval(intervaloId)
    iniciarOuPausarBt.textContent = 'Começar'
    iniciarOuPausarImg.src = '/imagens/play_arrow.png'
    intervaloId = null
}

function mostrarTempoNaTela() {
    let timer = new Date(tempoDecorridoEmSegundos * 1000)
    let tempoFormatado = timer.toLocaleTimeString('pt-Br', {minute: '2-digit', second: '2-digit'})
    tempoNaTela.innerHTML = `${tempoFormatado}`
}

mostrarTempoNaTela()