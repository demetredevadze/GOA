// 1)
// let scores = [45, 67, 32, 89, 54, 71, 38, 90];

// .forEach()-ის გამოყენებით:

// დაბეჭდე თითოეული ქულა;
// თუ ქულა 50-ზე ნაკლებია, დაბეჭდე "Failed";
// თუ 50 ან მეტია, დაბეჭდე "Passed".

let scores = [45, 67, 32, 89, 54, 71, 38, 90]

scores.forEach(function(score) {
  if (score < 50) {
    console.log("Failed")
  } 
  else {
    console.log("Passed")
  }
})

// 2)let names = ["goga", "nika", "luka", "ana", "giorgi"];

// .forEach()-ის გამოყენებით დაბეჭდე თითოეული სახელი ასე:

// 1. GOGA
// 2. NIKA
// 3. LUKA
// ...

let names = ["goga", "nika", "luka", "ana", "giorgi"];

names.forEach(function(name, index) {
    console.log((index + 1) + ". " + name)
})

// გამოიყენე .toUpperCase().

// 3)let prices = [20, 35, 50, 80, 120, 200];

// .map()-ით შექმენი ახალი მასივი, სადაც ყველა ფასი გაზრდილი იქნება 20-ით.

let prices = [20, 35, 50, 80, 120, 200]

const number = prices.map((items) => items + 20)

// 4)დავალება 7 — რიცხვების გაფილტვრა

// let numbers = [12, 45, 7, 89, 23, 56, 91, 34, 18];

// .filter()-ის გამოყენებით დატოვე მხოლოდ ის რიცხვები, რომლებიც:

// 20-ზე მეტია და 80-ზე ნაკლები.

let numbers = [12, 45, 7, 89, 23, 56, 91, 34, 18]

const number = numbers.filter((items) => items > 20 && items < 80)

// 5)let names = ["Giorgi", "Ana", "Alexander", "Nika", "Gabriel", "Luka"];

// .filter()-ით დატოვე მხოლოდ ის სახელები, რომელთა სიგრძეც 5 ან მეტია.

let names = ["Giorgi", "Ana", "Alexander", "Nika", "Gabriel", "Luka"]

const name = names.filter((items) => items.length >= 5)

// 6)let words = ["apple", "banana", "avocado", "orange", "apricot", "grape"];

// .filter()-ის გამოყენებით დატოვე მხოლოდ ის სიტყვები, რომლებიც იწყება "a" ასოთი.

let words = ["apple", "banana", "avocado", "orange", "apricot", "grape"]

const word = words.filter((items) => items.startsWith("a"))

// 7)let numbers = [12, 18, 25, 31, 45, 60, 72];

// .findIndex()-ით იპოვე პირველი რიცხვის ინდექსი, რომელიც 40-ზე მეტია.

let numberss = [12, 18, 25, 31, 45, 60, 72]

const numbe = numberss.findIndex((items) => items => 40)

// 8)let names = ["Nika", "Giorgi", "Ana", "Luka", "Saba", "Goga"];

// .findIndex()-ის გამოყენებით იპოვე "Saba"-ს ინდექსი.

// დამატებითი პირობა: თუ ასეთი სახელი არ არსებობს, დაბეჭდე:

// Name not found

// 9)let numbers = [15, 22, 8, 4, -3, 17, -9, 30];

// .findIndex()-ით იპოვე პირველი უარყოფითი რიცხვის ინდექსი.

let numbers = [15, 22, 8, 4, -3, 17, -9, 30]

const index = numbers.findIndex((items) => items < 0)

// 10)დავალება 13 — ყველა რიცხვის ჯამი

// let numbers = [15, 8, 23, 42, 7, 19];

// .reduce()-ის გამოყენებით იპოვე ყველა რიცხვის ჯამი.

// 11)let numbers = [12, 7, 18, 5, 22, 31, 40, 9];

// .reduce()-ის გამოყენებით დაითვალე მხოლოდ ლუწი რიცხვების ჯამი.

// 12)let numbers = [5, 12, 18, 7, 24, 31, 40, 9, 16];

// გამოიყენე .filter() და .map(), რომ:

// დატოვო მხოლოდ ლუწი რიცხვები;
// შემდეგ თითოეული გაამრავლო 3-ზე;
// საბოლოოდ დაბეჭდო ახალი მასივი.

let numbers = [5, 12, 18, 7, 24, 31, 40, 9, 16]

const newNumbers = numbers.filter((items) => items % 2 === 0).map((items) => items * 3)

// 13)let numbers = [10, 25, 40, 15, 60, 7, 80, 13];

// გამოიყენე .filter() და .reduce():

// დატოვე მხოლოდ 20-ზე მეტი რიცხვები;
// იპოვე მათი ჯამი.

// 14)let numbers = [5, 12, 7, 20, 33, 40, 15, 8, 50];

// ერთ დავალებაში გამოიყენე:

// .filter()
// .map()
// .reduce()

// პირობები:

// დატოვე მხოლოდ ლუწი რიცხვები;
// თითოეული ლუწი რიცხვი გაამრავლე 2-ზე;
// მიღებული რიცხვების ჯამი დაითვალე.

// 15)let numbers = [4, 11, 18, 25, 32, 47, 54, 61];
// .findIndex()-ით იპოვე პირველი რიცხვის ინდექსი, რომელიც 30-ზე მეტია.
// .filter()-ით შექმენი ახალი მასივი, სადაც დარჩება მხოლოდ 20-ზე მეტი რიცხვები.
// ორივე შედეგი დაბეჭდე.

let numbersss = [4, 11, 18, 25, 32, 47, 54, 61]

const index = numbersss.findIndex((items) => items > 30)

const newNumbers = numbersss.filter((items) => items > 20)