// შექმენი ფუნქცია addNumber(arr, num), რომელიც მასივის ბოლოში დაამატებს გადაცემულ რიცხვს და დააბრუნებს განახლებულ მასივს.

function addNumber(arr, num) {
  arr.push(num)
  return arr
}

console.log(addNumber([1, 2, 3], 4))