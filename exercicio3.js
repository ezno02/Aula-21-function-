function maiorIdade() {
    let idade = Number(prompt('Digite sua idade: '))
    
    if (idade >= 18) {
        console.log('Você é maior de idade!');
        return true
    }else {
        console.log('Você é menor de idade!');
        return false
    }
}
maiorIdade()