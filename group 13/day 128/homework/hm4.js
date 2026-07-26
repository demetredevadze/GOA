// 4. unshift()

// შექმენი ფუნქცია addFirst(arr, value), რომელიც მასივის დასაწყისში დაამატებს ახალ ელემენტს.

// const names = ["Luka", "Nika", "Ana"]


function addFirst(arr, value) {
  arr.unshift(value)
  return arr
}

const names = ["Luka", "Nika", "Ana"]

console.log(addFirst(names, "Gio"))