// 1)const numbers = [12, 7, 24, 8, 15, 30];
// .some() — შეამოწმე, არის თუ არა ერთი მაინც 20-ზე მეტი.
// .every() — შეამოწმე, არის თუ არა ყველა რიცხვი დადებითი.
// .filter() — დატოვე მხოლოდ 10-ზე მეტი რიცხვები.
// .map() — ყველა რიცხვი გაამრავლე 2-ზე.

let numbers1 = [12, 7, 24, 8, 15, 30]

console.log(numbers1.some(num => num > 20))
console.log(numbers1.every(num => num > 0))
console.log(numbers1.filter(num => num > 10))
console.log(numbers1.map(num => num * 2))

// 2)const scores = [65, 82, 91, 74, 55, 88];
// .some() — მიიღო თუ არა ვინმემ 90 ან მეტი.
// .every() — ყველა ქულა არის თუ არა 50-ზე მეტი.
// .filter() — დატოვე მხოლოდ 80-ზე მეტი ქულები.
// .reduce() — იპოვე ყველა ქულის ჯამი.

let scores = [65, 82, 91, 74, 55, 88]

console.log(scores.some(score => score >= 90))
console.log(scores.every(score => score > 50))
console.log(scores.filter(score => score > 80))
console.log(scores.reduce((sum, score) => sum + score, 0))

// 3)const numbers = [4, 8, 12, 16, 20, 25];

// გამოიტანე:

// არის თუ არა ერთი მაინც კენტი რიცხვი — .some()
// არის თუ არა ყველა რიცხვი ლუწი — .every()
// დატოვე მხოლოდ ლუწი რიცხვები — .filter()
// თითოეული რიცხვი გაამრავლე 3-ზე — .map()

let numbers3 = [4, 8, 12, 16, 20, 25]

console.log(numbers3.some(num => num % 2 !== 0))
console.log(numbers3.every(num => num % 2 === 0))
console.log(numbers3.filter(num => num % 2 === 0))
console.log(numbers3.map(num => num * 3))

// 4)const names = ["Giorgi", "Nika", "Ana", "Luka", "Dato"];
// .some() — არის თუ არა "Ana" სიაში.
// .every() — ყველა სახელი იწყება თუ არა დიდი ასოთი.
// .filter() — დატოვე მხოლოდ ის სახელები, რომელთა სიგრძეც 4-ზე მეტია.
// .map() — ყველა სახელი გადაიყვანე uppercase-ში.

let names = ["Giorgi", "Nika", "Ana", "Luka", "Dato"]

console.log(names.some(name => name === "Ana"))
console.log(names.every(name => name[0] === name[0].toUpperCase()))
console.log(names.filter(name => name.length > 4))
console.log(names.map(name => name.toUpperCase()))

// 5)const numbers = [5, 12, 18, 3, 25, 40, 7];

// გამოიყენე რამდენიმე iterator:

// შეამოწმე .some()-ით, არის თუ არა 30-ზე მეტი რიცხვი.
// შეამოწმე .every()-ით, არის თუ არა ყველა რიცხვი 3-ზე მეტი.
// .filter()-ით დატოვე მხოლოდ ლუწი რიცხვები.
// .map()-ით ლუწი რიცხვები გაამრავლე 2-ზე.
// .reduce()-ით იპოვე მიღებული რიცხვების ჯამი.

let names1 = ["Giorgi", "Nika", "Ana", "Luka", "Dato"]

console.log(names.some(name => name === "Ana"))
console.log(names.every(name => name[0] === name[0].toUpperCase()))
console.log(names.filter(name => name.length > 4))
console.log(names.map(name => name.toUpperCase()))

// 6)const numbers = [10, 15, 22, 8, 31, 44, 17, 50];

// შექმენი პროგრამა, რომელიც:

// ამოწმებს .some()-ით, არის თუ არა 40-ზე მეტი რიცხვი;
// ამოწმებს .every()-ით, არის თუ არა ყველა რიცხვი დადებითი;
// .filter()-ით იღებს მხოლოდ ლუწ რიცხვებს;
// .map()-ით თითოეულ ლუწ რიცხვს უმატებს 10-ს;
// .reduce()-ით ითვლის საბოლოო array-ს ჯამს.

let numbers = [10, 15, 22, 8, 31, 44, 17, 50]

console.log(numbers.some(num => num > 40))
console.log(numbers.every(num => num > 0))
let evenNumbers = numbers.filter(num => num % 2 === 0)
let result = evenNumbers.map(num => num + 10)
console.log(result)
console.log(result.reduce((sum, num) => sum + num))