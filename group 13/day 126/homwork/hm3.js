// 3)შექმენი Function Expression, რომელიც მასივიდან პირველ ელემენტს შლის shift()-ის გამოყენებით.

// გამოიძახე ფუნქცია.

const Expression = function(array) {
    array.shift()
    return array
}

console.log(Expression([1, 2, 3, 4]))