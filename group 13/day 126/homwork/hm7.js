
// 7)შექმენი Function Expression.

// ფუნქციამ:

// დაამატოს ახალი ელემენტი push()-ით;
// დაბეჭდოს ახალი მასივი;
// დაბეჭდოს მასივის სიგრძე (length).


const Expression = function(array, value) {
    array.push(value)
    console.log(array)
    console.log(array.length)
}

Expression([1, 2, 3], 4)