// 1)დაბეჭდე ყველა რიცხვი 1-დან 20-მდე.

for (let i = 1; i <= 20; i++) {
  console.log(i)
}

// 2)დაბეჭდე ყველა რიცხვი 30-დან 10-მდე.

for (let o = 30; o >= 10; o--) {
  console.log(o)
}

// 3)დაბეჭდე 10, 20, 30, ..., 100. (for loop ში i++ ის მაგივრად იქნება i+=10)

for (let x = 10; x <= 100; x += 10) {
  console.log(x)
}

// 4)მოცემულია მასივი:

// let fruits = ["Apple", "Banana", "Orange", "Kiwi", "Mango"];

// დაბეჭდე ყველა ელემენტი for ციკლის გამოყენებით.

let fruits = ["Apple", "Banana", "Orange", "Kiwi", "Mango"]

for (let k = 0; k < fruits.length; k++) {
  console.log(fruits[k])
}

// 5)let numbers = [4, 8, 15, 16, 23, 42];

// დაბეჭდე ყველა რიცხვი.


let numbers = [4, 8, 15, 16, 23, 42]

for (let k = 0; k < numbers.length; k++) {
  console.log(numbers[k])
}

// 6)et colors = ["Red", "Green", "Blue", "Black", "White"];

// დაბეჭდე ელემენტები ბოლოდან დასაწყისისკენ.



// 6)et colors = ["Red", "Green", "Blue", "Black", "White"];

// დაბეჭდე ელემენტები ბოლოდან დასაწყისისკენ.

let colors = ["Red", "Green", "Blue", "Black", "White"]

for (let k = colors.length; k >= 0; k++) {
  console.log(colors[k])
}

// 7)let animals = ["Dog", "Cat", "Lion", "Tiger"];

// დაბეჭდე ასე:

// 0 Dog
// 1 Cat
// 2 Lion
// 3 Tiger

let animals = ["Dog", "Cat", "Lion", "Tiger"]

for (let k = 0; k < animals.length; k++) {
  console.log(k, animals[k])
}


// 8)დაბეჭდე ყველა რიცხვი 50-დან 100-მდე.

for (let k = 50; k <= 100; k++) {
  console.log(k)
}

// 9)დაბეჭდე:

// 3
// 6
// 9
// 12
// ...
// 60

for (let k = 3; k <= 60; k += 3) {
  console.log(k)
}

// 10)let countries = ["Georgia", "Italy", "Japan", "Brazil", "Spain"];

// დაბეჭდე ყველა ქვეყანა.

let countries = ["Georgia", "Italy", "Japan", "Brazil", "Spain"]

for (let k = 0; k < countries.length; k++) {
  console.log(countries[k])
}