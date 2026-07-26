// 8)შექმენი Arrow Function.

// ფუნქციამ:

// ჯერ დაამატოს ელემენტი unshift()-ით;
// შემდეგ წაშალოს პირველი ელემენტი shift()-ით;
// დაბეჭდოს საბოლოო მასივი.

const Arrow = (array, value) => {
    array.unshift(value)
    array.shift()
    console.log(array)
}

Arrow([2, 3, 4], 1)