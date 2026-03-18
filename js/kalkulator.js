const kalkulator = (operator, ...angka) => {
    switch (operator) {
        case '+':
            return angka.reduce((a, b) => a + b);
        case '-':
            return angka.reduce((a, b) => a - b);
        case '*':
            return angka.reduce((a, b) => a * b);
        case '/':
            return angka.reduce((a, b) => a / b);
        case '%':
            return angka.reduce((a, b) => a % b);
        default:
            return "Tidak dikenali";
    }
};

console.log(kalkulator('+', 1, 2, 3));
console.log(kalkulator('-', 10, 2));   
console.log(kalkulator('*', 2, 3, 4)); 
console.log(kalkulator('/', 20, 2));   
console.log(kalkulator('%', 10, 3));   