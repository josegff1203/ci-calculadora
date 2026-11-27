
function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

module.exports = { sumar, restar };

if (require.main === module) {
    console.log("Calculadora funcionando");
    console.log("Suma:", sumar(5, 3));
    console.log("Resta:", restar(10, 4));
}
