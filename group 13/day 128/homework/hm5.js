// 5. push() + pop()

// შექმენი ფუნქცია replaceLast(arr, value), რომელიც:

// წაშლის ბოლო ელემენტს.
// მის ნაცვლად დაამატებს ახალ მნიშვნელობას.
// const numbers = [10, 20, 30, 40];

function replaceLast(arr, value) {
  arr.pop()
  arr.push(value)
  return arr
}

const numbers = [10, 20, 30, 40]

console.log(replaceLast(numbers, 50))