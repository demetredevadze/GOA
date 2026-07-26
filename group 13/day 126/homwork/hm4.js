// 4)შექმენი Arrow Function, რომელიც მასივის დასაწყისში ამატებს ელემენტს unshift()-ით.

// ფუნქციას გადაეცეს:

// array
// value

// შემდეგ გამოიძახე.

const Arrow = (array, value) => {
    array.unshift(value)
    return array
}

console.log(Arrow([2, 3, 4], 1))