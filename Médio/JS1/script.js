const form = document.getElementById('form')

const nome = document.getElementById('nome')
const email = document.getElementById('email')
const senha = document.getElementById('senha')
const rsenha = document.getElementById('rsenha')

const erroNome = document.getElementById('erro-nome')
const erroEmail = document.getElementById('erro-email')
const erroSenha = document.getElementById('erro-senha')
const erroRSenha = document.getElementById('erro-rsenha')

function validarNome() {
    const valor = nome.value.trim()

    if (valor.length === 0) {
        mostrarErro(nome, erroNome, 'Nome é obrigatório')
        return false
    }

    if (valor.length < 3) {
        mostrarErro(nome, erroNome, 'Nome deve ter pelo menos 3 caracteres')
        return false
    }
    mostrarSucesso(nome, erroNome)
    return true
}

function validarEmail() {
    const valor = email.value.trim()
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (valor.length === 0) {
        mostrarErro(email, erroEmail, 'E-mail obrigatório')
        return false
    }

    if (!regex.test(valor)) {
        mostrarErro(email, erroEmail, 'E-mail inválido')
        return false
    }

    mostrarSucesso(email, erroEmail)
    return true
}

function validarSenha() {
    const valor = senha.value

    if (valor.length === 0) {
        mostrarErro(senha, erroSenha, 'Senha é obrigatória')
        return false
    }
    
    if (valor.length < 8) {
        mostrarErro(senha, erroSenha, 'Senha deve ter pelo menos 8 caracteres')
        return false
    }
    mostrarSucesso(senha, erroSenha)
    return true
}

function validarRSenha() {
    const valor1 = rsenha.value
    const valor2 = senha.value

    if (valor1.length === 0) {
        mostrarErro(rsenha, erroRSenha, 'Confirmação de senha é obrigatória!')
        return false
  }

    if (valor1 !== valor2) {
        mostrarErro(rsenha, erroRSenha, 'As senhas não coincidem!')
        return false
    }

    mostrarSucesso(rsenha, erroRSenha)
    return true
}

function mostrarErro(input, span, mensagem) {
    input.classList.remove('valido')
    input.classList.add('invalido')
    span.textContent = mensagem
}

function mostrarSucesso(input, span) {
    input.classList.remove('invalido')
    input.classList.add('valido')
    span.textContent = ''
}

nome.addEventListener('input', validarNome)
email.addEventListener('input', validarEmail)
senha.addEventListener('input', validarSenha)
rsenha.addEventListener('input', validarRSenha)

form.addEventListener('submit', function(e){
  e.preventDefault()
  
  const tudo_valido = validarNome() & validarEmail() & validarSenha() & validarRSenha()

  if (tudo_valido) {
    alert('Cadastro realizado com Sucesso!')
  }
})