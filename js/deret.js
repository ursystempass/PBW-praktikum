let n = 10; // jumlah deret yang mau ditampilkan
let a = 0, b = 1;

console.log("Deret Fibonacci:");

for (let i = 0; i < n; i++) {
    console.log(a);
    let temp = a + b;
    a = b;
    b = temp;
}