//Ejercicio 1: saludo personalizado

// const saludar => (nombre) => console.log('¡Hola, ' + nombre + '!');


function saludar(nombre) {
    return console.log('¡Hola, ' + nombre + '!')
}

saludar('Alba')

//Ejercico 2: Suma de números

function suma(a, b) {
    return a + b;
}

console.log(suma(7, 8));

//Ejercicio 3: Números pares

function esPar(a){
    return a % 2 === 0 ? true : false;
}
console.log(esPar(9));

// 4: Mayor de tres números

let mayor

function mayorDeTres(a, b, c){   
    if (a >= b && a >= c){
        mayor = a
    } else if (b >= a && b >= c) {
        mayor = b
    } else {
        mayor = c
    } return console.log(mayor + ' es el número mayor')
} 
    
    mayorDeTres(7, 9, 3)
    mayorDeTres(7, 8, 7)
    mayorDeTres(7, 10, 10)


// 5: Conversión de grados: Celsius a Farenheit

function celsiusAFarenheit(celsius) {
    let f = (celsius * 1.8) + 32
    // return f
    console.log(celsius + ' grados Celsius son ' + f + ' grados Farenheit')
}

// console.log(celsius + ' grados Celsius son ' + f + ' grados Farenheit')
celsiusAFarenheit(1)