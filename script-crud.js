
const btnAdicionarTarefa = document.querySelector('.app__button--add-task')
const btnCancelarTarefa = document.querySelector('.app__form-footer__button--cancel')
const formAdicionarTarefa = document.querySelector('.app__form-add-task')
const textarea = document.querySelector('.app__form-textarea')
const ulTarefas = document.querySelector('.app__section-task-list')
const paragrafoDescricao = document.querySelector('.app__section-active-task-description')
let tarefas = JSON.parse(localStorage.getItem('tarefas')) || []
let tarefaSelecionada = null
let liTarefaSelecionada = null
const btnRemoveConcluidas = document.querySelector('#btn-remover-concluidas')
const btnRemoveTodas = document.querySelector('#btn-remover-todas')

function atualizaLocalStorage() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
}

function criarTarefa(tarefa) {
    const li = document.createElement('li')
    li.classList.add('app__section-task-list-item')

    const svg = document.createElement('svg')
    svg.innerHTML = `
        <svg class="app__section-task-icon-status" width="24" height="24" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="#FFF"></circle>
            <path d="M19 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z"
                fill="#01080E"></path>
        </svg>
    `

    const paragrafo = document.createElement('p')
    paragrafo.classList.add('app__section-task-list-item-description')
    paragrafo.textContent = tarefa.descricao

    const button = document.createElement('button')
    button.classList.add('app_button-edit')
    
    button.onclick = () => {
        const novaDescricao = prompt('Qual será a nova tarefa?')
        if (novaDescricao) {
            paragrafo.textContent = novaDescricao
            tarefa.descricao = novaDescricao
            atualizaLocalStorage()
        } else {
            paragrafo.textContent = tarefa.descricao
        }
    }

    const imagemBt = document.createElement('img')
    imagemBt.setAttribute('src', '/imagens/edit.png')
    button.append(imagemBt)
    
    li.append(svg)
    li.append(paragrafo)
    li.append(button)

    if (tarefa.completa) {
        li.classList.add('app__section-task-list-item-complete')
        button.setAttribute('disabled', 'disabled')
    } else {
        li.onclick = () => {
            document.querySelectorAll('.app__section-task-list-item-active').forEach(element => {
                element.classList.remove('app__section-task-list-item-active')
            });
            if (tarefaSelecionada == tarefa) {
                paragrafoDescricao.textContent = ''
                tarefaSelecionada = null
                liTarefaSelecionada = null
                return
            }
            tarefaSelecionada = tarefa
            liTarefaSelecionada = li
            paragrafoDescricao.textContent = tarefa.descricao
            li.classList.add('app__section-task-list-item-active')
        }
    }

    return li
}

btnAdicionarTarefa.addEventListener('click', () => {
    formAdicionarTarefa.classList.toggle('hidden')
})

formAdicionarTarefa.addEventListener('submit', (event) => {
    event.preventDefault()
    const tarefa = {
        descricao: textarea.value,
    }
    tarefas.push(tarefa)
    const criaElementoTarefa = criarTarefa(tarefa)
    ulTarefas.append(criaElementoTarefa)
    atualizaLocalStorage()
    textarea.value = ''
    formAdicionarTarefa.classList.add('hidden')
})

btnCancelarTarefa.addEventListener('click', () => {
    textarea.value = ''
    formAdicionarTarefa.classList.add('hidden')
}) 

tarefas.forEach(tarefa => {
    const criaElementoTarefa = criarTarefa(tarefa)
    ulTarefas.append(criaElementoTarefa)
})

document.addEventListener('FocoFinalizado', () => {
    if (tarefaSelecionada && liTarefaSelecionada) {
        liTarefaSelecionada.classList.remove('app__section-task-list-item-active')
        liTarefaSelecionada.classList.add('app__section-task-list-item-complete')
        liTarefaSelecionada.querySelector('button').setAttribute('disabled', 'disabled')
        tarefaSelecionada.completa = true
        atualizaLocalStorage()
    }
})

const removerTarefas = (somenteCompletas) => {
    const seletor = somenteCompletas ? ".app__section-task-list-item-complete" : ".app__section-task-list-item"
    document.querySelectorAll(seletor).forEach(elemento => {
        elemento.remove()
    })
    tarefas = somenteCompletas ? tarefas.filter(tarefa => !tarefa.completa) :  []
    atualizaLocalStorage()
}

btnRemoveConcluidas.onclick = () => removerTarefas(true)
btnRemoveTodas.onclick = () => removerTarefas(false)