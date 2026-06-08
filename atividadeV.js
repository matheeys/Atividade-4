// Função para adicionar números e operadores na tela
function adicionar(valor) {
    const display = document.getElementById('display');
    display.value += valor;
}

// Função para limpar a tela
function limpar() {
    document.getElementById('display').value = '';
}

// Função para realizar o cálculo
function calcular() {
    const display = document.getElementById('display');
    try {
        // A função eval() pega a string
        let resultado = eval(display.value);
        
        // Verifica se o resultado é válido
        if (resultado !== undefined) {
            display.value = resultado;
        }
    } catch (erro) {
        // Se o usuário digitar algo inválido
        display.value = 'Erro';
    }
}