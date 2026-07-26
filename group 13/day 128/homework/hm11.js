// 11)შექმენი ფუნქცია makeSentence(arr), რომელიც სიტყვების მასივიდან შექმნის წინადადებას.

// const words = ["JavaScript", "is", "awesome"];

// შედეგი:

// "JavaScript is awesome"


function makeSentence(arr) {
  return arr.join(" ")
}

const words = ["JavaScript", "is", "awesome"]

console.log(makeSentence(words))