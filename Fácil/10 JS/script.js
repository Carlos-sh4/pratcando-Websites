const num = document.getElementById('numero')
const btnInc = document.getElementById('btn-inc')
const btnDec = document.getElementById('btn-dec')
const btnReset = document.getElementById('btn-reset')
const historico = document.getElementById('hist')

let contagem = 0
let lastAction = null
let Actions = []

function atualizar() {

    if (contagem >= 10) {
        btnInc.disabled = true
    } else {
        btnInc.disabled = false
    }

    if (contagem <= -10) {
        btnDec.disabled = true
    } else {
        btnDec.disabled = false
    }

    num.textContent = contagem

    if (contagem > 0) {
        num.style.color = 'blue'
    } else if (contagem < 0) {
        num.style.color = 'red'
    } else {
        num.style.color = 'black'
    }
}

function registro() {
    Actions.push(lastAction)

    if (Actions.length > 5) {
        Actions.shift()
    }

    historico.textContent = Actions.join(' ')
}

btnInc.addEventListener('click', function() {
    contagem++
    atualizar()
    lastAction = " +"
    registro()
})

btnDec.addEventListener('click', function() {
    contagem--
    atualizar()
    lastAction = " -"
    registro()
})

btnReset.addEventListener('click', function() {
    contagem = 0
    atualizar()
    lastAction = " 0"
    registro()
})