// 1)შექმენი Function Declaration, რომელიც მასივში ამატებს ახალ ელემენტს push()-ის გამოყენებით.

// პარამეტრები:

// array (სადაც ემატება ელემენტი)
// value (რაც ემატება)

// ფუნქცია უნდა გამოიძახო და გადასცე შესაბამისი არგუმენტები 

function Declaration(array, value) {
    array.push(value)
    return array
}

console.log(Declaration([1, 2, 3], 4))