const form = document.getElementsById('form')

const nome = document.getElementsById('nome')
const email = document.getElementsById('email')
const senha = document.getElementsById('senha')

const erroNome = document.getElementsById('erro-nome')
const erroEmail = document.getElementsById('erro-email')
const erroSenha = document.getElementsById('erro-senha')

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