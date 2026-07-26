// 6. shift() + unshift()

// შექმენი ფუნქცია replaceFirst(arr, value), რომელიც:

// წაშლის პირველ ელემენტს.
// მის ნაცვლად ჩასვამს ახალ ელემენტს.
// const animals = ["cat", "dog", "bird"];

function replaceFirst(arr, value) {
  arr.shift()
  arr.unshift(value)
  return arr
}

const animals = ["cat", "dog", "bird"]

console.log(replaceFirst(animals, "lion"))