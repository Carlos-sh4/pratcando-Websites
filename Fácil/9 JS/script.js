const num1 = document.getElementById('num1')
const num2 = document.getElementById('num2')
const resultado = document.getElementById('resultado')
const botoes = document.querySelectorAll('.btn-op')

let opAtual = null;

 botoes.forEach(function(botao) {
    botao.addEventListener('click', function () {
        botoes.forEach(function(b) {
            b.classList.remove('ativo')
    })
    botao.classList.add('ativo')
    opAtual = botao.dataset.op
    calcular()
    })
 })

 function calcular() {
    const a = parseFloat(num1.value)
    const b = parseFloat(num2.value)

    if (isNaN(a) || isNaN(b) || opAtual === null) {
        resultado.textContent = '-'
        return
    }

    let res

    if (opAtual === '+') res = a + b
    if (opAtual === '-') res = a - b
    if (opAtual === '*') res = a * b
    if (opAtual === '/') {  
        if (b === 0) {
            resultado.textContent = 'Erro: divisão por Zero'
            return
        } 
        res = a / b
    }

    resultado.textContent = parseFloat(res.toFixed(10))
}

num1.addEventListener('input', calcular)
num2.addEventListener('input', calcular)