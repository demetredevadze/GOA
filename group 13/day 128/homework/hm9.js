// 9. slice()

// შექმენი ფუნქცია copyPart(arr), რომელიც დააბრუნებს მხოლოდ მეორე, მესამე და მეოთხე ელემენტებს.

// const arr = [1, 2, 3, 4, 5, 6];

function copyPart(arr) {
  return arr.slice(1, 4)
}

const arr = [1, 2, 3, 4, 5, 6]

console.log(copyPart(arr))