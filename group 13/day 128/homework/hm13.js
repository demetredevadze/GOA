// 13)შექმენი ფუნქცია splitWords(text), რომელიც წინადადებას დაყოფს სიტყვების მასივად.

// const text = "JavaScript is awesome";

// შედეგი:

// ["JavaScript", "is", "awesome"]

function splitWords(text) {
  return text.split(" ")
}

const text = "JavaScript is awesome"

console.log(splitWords(text))