// 6)შექმენი Function Expression, რომელიც შეამოწმებს გადაცემული მნიშვნელობა მასივია თუ არა Array.isArray()-ის გამოყენებით.

// გამოიძახე ფუნქცია:

// მასივზე
// სტრინგზე
// რიცხვზე

const Array = function(value) {
    return Array.isArray(value)
}

console.log(Array([1, 2, 3]))
console.log(Array("Hello"))
console.log(Array(25))