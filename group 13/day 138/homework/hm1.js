// 1) შექმენი while ციკლი, რომელიც 1-დან 20-მდე რიცხვების ჯამს იპოვის
let num1 = 1
let sum1 = 0

while (num1 <= 20) {
  sum1 += num1
  num1++
}

console.log(sum1)

// 2) while-ის გამოყენებით დაბეჭდე 1-დან 30-მდე ყველა ლუწი რიცხვი
let num2 = 2

while (num2 <= 30) {
  console.log(num2)
  num2 += 2
}

// 3) შექმენი ცვლადი let number = 15. while-ის გამოყენებით დაბეჭდე რიცხვები 15-დან 1-მდე უკუსვლით
let num3 = 15

while (num3 >= 1) {
  console.log(num3)
  num3--
}

// 4) შექმენით სია და გამოიტანეთ სიის ყველა ელემენტი while loop-ით
let names1 = ["Giorgi", "Nika", "Ana", "Luka", "Dato"]
let index1 = 0

while (index1 < names1.length) {
  console.log(names1[index1])
  index1++
}

// 5) შექმენით სია, სადაც იქნება როგორც სტრინგები, ასევე რიცხვები. გამოიტანეთ მხოლოდ სტრინგ ტიპის მონაცემები
let items1 = ["Giorgi", 15, "Nika", 20, "Ana", 30]
let index2 = 0

while (index2 < items1.length) {
  if (typeof items1[index2] === "string") {
    console.log(items1[index2])
  }
  index2++
}

// 6) შექმენით სია, სადაც იქნება როგორც სტრინგები, ასევე რიცხვები. გამოიტანეთ მხოლოდ ის ელემენტები, რომლებიც არიან სტრინგები და მათი სიგრძე ნაკლებია 5-ზე
let items2 = ["Gio", 15, "Nika", 20, "Ana", "Luka", 30]
let index3 = 0

while (index3 < items2.length) {
  if (typeof items2[index3] === "string" && items2[index3].length < 5) {
    console.log(items2[index3])
  }
  index3++
}

// 7) do...while-ის გამოყენებით დაბეჭდე 1-დან 10-მდე რიცხვები
let num4 = 1

do {
  console.log(num4)
  num4++
} while (num4 <= 10)

// 8) do...while-ის გამოყენებით გააკეთე უკუთვლა
// 10
// 9
// 8
// ...
// 1

let num5 = 10

do {
  console.log(num5)
  num5--
} while (num5 >= 1)

// 9) do...while-ის გამოყენებით იპოვე 1-დან 50-მდე ყველა კენტი რიცხვი
let num6 = 1

do {
  if (num6 % 2 !== 0) {
    console.log(num6)
  }
  num6++
} while (num6 <= 50)

// 10) შექმენი while ციკლი, რომელიც დაბეჭდავს 1-დან 20-მდე რიცხვებს, მაგრამ როდესაც მივა 13-ზე, გამოიყენოს break
// შედეგი უნდა იყოს:

// 1 2 3 4 5 6 7 8 9 10 11 12

let num7 = 1

while (num7 <= 20) {
  if (num7 === 13) {
    break
  }

  console.log(num7)
  num7++
}

// 13) while + break გამოყენებით იპოვე 1-დან 100-მდე პირველი რიცხვი, რომელიც 7-ზე იყოფა
let num8 = 1

while (num8 <= 100) {
  if (num8 % 7 === 0) {
    console.log(num8)
    break
  }

  num8++
}

// 14) მოცემულია let number = 1. while ციკლით შეამოწმე რიცხვები 1-დან 100-მდე. როგორც კი იპოვი რიცხვს, რომელიც 3-ზეც იყოფა და 5-ზეც, დაბეჭდე ის და გააჩერე ციკლი break-ით
let num9 = 1

while (num9 <= 100) {
  if (num9 % 3 === 0 && num9 % 5 === 0) {
    console.log(num9)
    break
  }

  num9++
}

// 15) დაიწყე let sum = 0 და let number = 1. while-ის გამოყენებით დაამატე რიცხვები sum-ში. როგორც კი sum გახდება 100-ზე მეტი, გამოიყენე break. ბოლოს დაბეჭდე sum
let sum2 = 0
let num10 = 1

while (num10 <= 100) {
  sum2 += num10

  if (sum2 > 100) {
    break
  }

  num10++
}

console.log(sum2)