// 9)შექმენი Function Expression, რომელიც:

// იღებს მასივს;
// ამატებს ერთ ელემენტს push()-ით;
// ამატებს ერთ ელემენტს unshift()-ით;
// შლის ბოლო ელემენტს pop()-ით;
// შლის პირველ ელემენტს shift()-ით;
// ბოლოს ბეჭდავს:
// საბოლოო მასივს;
// მის length-ს;
// Array.isArray()-ის შედეგს.

// გამოიძახე ფუნქცია.

const Expression = function(array, value1, value2) {
    array.push(value1)
    array.unshift(value2)
    array.pop()
    array.shift()

    console.log(array)
    console.log(array.length)
    console.log(Array.isArray(array))
}

Expression([2, 3, 4], 5, 1)