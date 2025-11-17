// function chamandoMensagem() {
//     console.log('Bem Vindo!');
//     console.log('Esta é a função mais simples de todas!');
//     console.log('Sim, isto é uma função');

// }
// chamandoMensagem()
// chamandoMensagem()
// chamandoMensagem()

function somaPrompt() {
    let num1 = Number(prompt('Digite o primeiro numero: '))
    let condicao = prompt('Digite o condicional da conta(+, -, * ou /): ')
    let num2 = Number(prompt('Digite o segundo numero: '))

    if (condicao === '+') {
        return num1 + num2
    } else if (condicao === '-') {
        return num1 - num2
    } else if (condicao === '/') {
        return num1 / num2
    } else if (condicao === '*') {
        return num1 * num2
    } else {
        return 'condicional desconhecida. tente uma destas opções: +, -, * ou /'
    }
}
// console.log(somaPrompt());

function calculator() {
    let total = 0
    let num
    let condicional
    do {
        num = Number(prompt('Digite o numero:'))
        condicional = prompt('Digite a condição(= para finalizar):')
        if (condicional === '+') {
            total += num
        } else if (condicional === '-') {
            total -= num
        } else if (condicional === '/') {
            total /= num
        } else if (condicional === '*') {
            total *= num
        } else if (condicional === '=') {
            console.log(total)
        }
    } while (condicional != '=')
}
// calculator()