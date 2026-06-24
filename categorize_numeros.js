for (let numero = 0; numero <= 100; numero++) {

    // Verifica se o número está dentro do intervalo de 0 a 100
    if (numero >= 0 && numero <= 100) {

        // Verifica se o número é par ou ímpar
        if (numero % 2 === 0) {
            console.log(numero + " é par e está dentro do intervalo de 0 a 100.");
        } else {
            console.log(numero + " é ímpar e está dentro do intervalo de 0 a 100.");
        }

    } else {
        console.log(numero + " está fora do intervalo.");
    }
}