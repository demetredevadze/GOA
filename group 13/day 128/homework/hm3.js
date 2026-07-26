// 3. shift()

// შექმენი ფუნქცია removeFirst(arr), რომელიც წაშლის პირველ ელემენტს და დააბრუნებს მასივს.

// const colors = ["red", "blue", "green", "black"]

function removeFirst(arr) {
  arr.shift()
  return arr
}

const colors = ["red", "blue", "green", "black"]

console.log(removeFirst(colors))