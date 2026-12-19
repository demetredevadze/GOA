// 1)შექმენი ფუნქცია studentGrades(), რომელსაც პირველ არგუმენტად გადაეცემა მოსწავლის სახელი, ხოლო დანარჩენი არგუმენტები Rest ოპერატორით შეინახე grades სიაში.

// მოთხოვნები:
// 1. დაბეჭდე მოსწავლის სახელი.
// 2. დაბეჭდე ყველა მიღებული ქულა.
// 3. გამოთვალე ქულების ჯამი.
// 4. გამოთვალე ქულების რაოდენობა.
// 5. ფუნქცია გამოიძახე მინიმუმ 3 სხვადასხვა მოსწავლისთვის.

function studentGrades(name1, ...grades){
    console.log(name1)
    console.log(grades)
    let sum = 0
    for(let i of grades){
        sum+=i
    }
    console.log(sum)

}


studentGrades("nika", 10, 9, 8, 10)
studentGrades("ana", 9, 10, 10, 8)
studentGrades("giorgi", 7, 8, 9, 10)
// 2)შექმენი ფუნქცია calculateCart(), რომელსაც პირველ არგუმენტად გადაეცემა მომხმარებლის სახელი, ხოლო დანარჩენი არგუმენტები იქნება შეძენილი პროდუქტების ფასები.

// მოთხოვნები:
// 1. Rest ოპერატორით შეინახე ყველა ფასი.
// 2. დაბეჭდე მომხმარებლის სახელი.
// 3. გამოთვალე ყველა პროდუქტის ჯამური ღირებულება.
// 4. დაბეჭდე ყველაზე ძვირადღირებული პროდუქტის ფასი.(გამოიყენეთ spread და Math.max())
// 5. ფუნქცია გამოიძახე სხვადასხვა რაოდენობის პროდუქტებით.

function calculateCart( name2, ...rest){
    console.log(name2)
    let sum = 0
    for(let i of rest){
        sum+=i
    }
    console.log(Math.max(...rest))
}

calculateCart("nika", 50, 100, 200)
calculateCart("ana", 30, 80)
calculateCart("giorgi", 150, 250, 100, 300, 50)

// 3)შექმენი ფუნქცია createTeam(), რომელსაც პირველ არგუმენტად გადაეცემა გუნდის სახელი, ხოლო დანარჩენი არგუმენტები იქნება მოთამაშეების სახელები.

// მოთხოვნები:
// 1. Rest ოპერატორით შეინახე ყველა მოთამაშე.
// 2. დაბეჭდე გუნდის სახელი.
// 3. for ციკლით დაბეჭდე ყველა მოთამაშე.
// 4. დაითვალე მოთამაშეების რაოდენობა.
// 5. ფუნქციას გადაეცი მინიმუმ 5 მოთამაშე.

function createTeam(teamname, ...gamer){
    console.log(teamname)
    for(let i of gamer){
        console.log(i)
    }
    console.log(gamer.lenght)
}

createTeam("goa", "nika", "ana", "giorgi", "luka", "dato")

// 4)let trip = [
//   "Goga",
//   "Paris",
//   "Monday",
//   "Tuesday",
//   "Wednesday",
//   "Thursday",
//   "Friday"
// ];


// მოთხოვნები:
// 1. დესტრუქციის გამოყენებით შეინახე მოგზაურის სახელი და დანიშნულების ადგილი.
// 2. დანარჩენი დღეები Rest ოპერატორით შეინახე days სიაში.
// 3. დაბეჭდე მოგზაურის ინფორმაცია.
// 4. for ციკლით დაბეჭდე მოგზაურობის ყველა დღე.
// 5. დაბეჭდე რამდენდღიანია მოგზაურობა.

let trip = ["Goga","Paris","Monday","Tuesday","Wednesday","Thursday","Friday"]
let [name1,name2,...rest]= trip

console.log(name1, name2, rest)
for(let i of rest){
    console.log(i)
}
console.log(rest.length + " days")
// 5)let computer = [
//   "Asus",
//   "Intel i7",
//   "16GB RAM",
//   "RTX 4060",
//   "1TB SSD",
//   "750W Power Supply",
//   "Liquid Cooling"
// ];


// მოთხოვნები:
// 1. პირველი ორი ელემენტი ცალკე ცვლადებში შეინახე დესტრუქციით.
// 2. დანარჩენი ელემენტები Rest ოპერატორით შეინახე parts სიაში.
// 3. დაბეჭდე კომპიუტერის ბრენდი და პროცესორი.
// 4. for ციკლით დაბეჭდე ყველა დარჩენილი ნაწილი.
// 5. შექმენი ახალი სია newComputer, სადაც Spread ოპერატორით გააერთიანებ პირველ ორ ელემენტსა და parts სიას.

let computer = [
  "Asus",
  "Intel i7",
  "16GB RAM",
  "RTX 4060",
  "1TB SSD",
  "750W Power Supply",
  "Liquid Cooling"
]

let [p1, p2, ...rest2] = computer

console.log(p1)
console.log(p2)

for (let i of rest2) {
  console.log(i)
}

let pp = [p1, p2, ...rest2]

console.log(pp)



// 6)let menu = [
//   "Restaurant A",
//   "Tbilisi",
//   "Pizza",
//   "Burger",
//   "Pasta",
//   "Salad",
//   "Sushi",
//   "Fries"
// ];


// მოთხოვნები:
// 1. დესტრუქციით შეინახე რესტორნის სახელი და ქალაქი.
// 2. პირველი კერძი ცალკე ცვლადში შეინახე.
// 3. დარჩენილი კერძები Rest ოპერატორით შეინახე otherFoods სიაში.
// 4. დაბეჭდე რესტორნის ინფორმაცია.
// 5. დაბეჭდე ყველა კერძი.
// 6. Spread ოპერატორით შექმენი ახალი სია, სადაც ყველა კერძი იქნება გაერთიანებული.

let menu = [
  "Restaurant A",
  "Tbilisi",
  "Pizza",
  "Burger",
  "Pasta",
  "Salad",
  "Sushi",
  "Fries"
]

let [m1, m2, ...rest3] = menu

console.log(m1)
console.log(m2)

console.log(rest3)

for (let i of rest3) {
  console.log(i)
}

let sum = [m1, ...rest3]

console.log(sum)

// 7)let car = {
//   brand: "BMW",
//   model: "M4",
//   year: 2023,
//   color: "Black",
//   engine: "3.0 Turbo",
//   horsepower: 510,
//   transmission: "Automatic"
// };


// მოთხოვნები:
// 1. დესტრუქციით ცალკე ცვლადებში შეინახე brand და model.
// 2. დანარჩენი თვისებები Rest ოპერატორით შეინახე otherInfo ობიექტში.
// 3. დაბეჭდე მანქანის ბრენდი და მოდელი.
// 4. Object.keys()-ით გამოიტანე დარჩენილი თვისებების სახელები.
// 5. Object.values()-ით გამოიტანე დარჩენილი თვისებების მნიშვნელობები.

let car = {
  brand: "BMW",
  model: "M4",
  year: 2023,
  color: "Black",
  engine: "3.0 Turbo",
  horsepower: 510,
  transmission: "Automatic"
}

let { brand, model, ...other } = car

console.log(brand)
console.log(model)

console.log(Object.keys(other))

console.log(Object.values(other))

// 8)let student = {
//   firstName: "Nika",
//   lastName: "Beridze",
//   age: 17,
//   city: "Batumi",
//   school: "Public School 5",
//   grade: 11,
//   favoriteSubject: "Programming",
//   hobby: "Football"
// };


// მოთხოვნები:
// 1. დესტრუქციით ცალკე ცვლადებში შეინახე სახელი და გვარი.
// 2. დანარჩენი თვისებები Rest ოპერატორით შეინახე studentInfo ობიექტში.
// 3. დაბეჭდე მოსწავლის სრული სახელი.
// 4. Object.keys()-ით გამოიტანე დარჩენილი თვისებების სახელები.
// 5. შექმენი ახალი ობიექტი updatedStudent, სადაც Spread ოპერატორით გააერთიანებ საწყის მონაცემებს და დაამატებ ახალ თვისებას email.

let student = {
  firstName: "Nika",
  lastName: "Beridze",
  age: 17,
  city: "Batumi",
  school: "Public School 5",
  grade: 11,
  favoriteSubject: "Programming",
  hobby: "Football"
}

let { firstName, lastName, ...rest4 } = student

console.log(firstName, lastName)

console.log(Object.keys(rest4))

let updatedStudent = {
  ...student,
  email: "nika@gmail.com"
}

console.log(updatedStudent)

// 9)let game = {
//   title: "Minecraft",
//   developer: "Mojang",
//   genre: "Sandbox",
//   price: 30,
//   platform: "PC",
//   releaseYear: 2011,
//   rating: 9,
//   multiplayer: true
// };


// მოთხოვნები:
// 1. დესტრუქციით ცალკე ცვლადებში შეინახე title, developer და price.
// 2. დანარჩენი თვისებები Rest ოპერატორით შეინახე gameDetails ობიექტში.
// 3. დაბეჭდე თამაშის სახელი, შემქმნელი და ფასი.
// 4. Object.keys() და Object.values() გამოიყენე gameDetails ობიექტზე.
// 5. Spread ოპერატორით შექმენი ახალი ობიექტი newGame, რომელშიც თამაშის ფასი იქნება 20, ხოლო დანარჩენი ინფორმაცია უცვლელი დარჩება.

let game = {
  title: "Minecraft",
  developer: "Mojang",
  genre: "Sandbox",
  price: 30,
  platform: "PC",
  releaseYear: 2011,
  rating: 9,
  multiplayer: true
}

let { title, developer, price, ...rest5 } = game

console.log(title)
console.log(developer)
console.log(price)

console.log(Object.keys(rest5))
console.log(Object.values(rest5))

let game2 = {
  ...game,
  price: 20
}

console.log(game2)