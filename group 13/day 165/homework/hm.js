// 1)const users = ["Goga", "Nika", "Ana", "Luka", "Mari"];


// 1. გამოიყენეთ Array Destructuring და გამოიტანეთ პირველი ორი მომხმარებელი.
// 2. დანარჩენი მომხმარებლები შეინახეთ ცალკე მასივში Rest-ის გამოყენებით.
// 3. შექმენით ახალი მასივი Spread-ის გამოყენებით, სადაც პირველი ელემენტი იქნება "Admin", შემდეგ კი ყველა ძველი მომხმარებელი.
// 4. შექმენით ფუნქცია, რომელიც Rest-ის საშუალებით მიიღებს რამდენიმე სახელს და დააბრუნებს მათ ერთ მასივად.

const users = ["Goga", "Nika", "Ana", "Luka", "Mari"]

let [name1, name2, ...rest] = users
let list1 = [ "Admin", ...users]
// function pp(d,e,m){
//     return ...pp
// }

// 2)const student = {
//     name: "Nika",
//     age: 17,
//     city: "Tbilisi",
//     grade: 10,
//     subject: "JavaScript"
// };


// 1. Object Destructuring-ის გამოყენებით გამოიტანეთ name და age.
// 2. city გადაარქვით ახალ ცვლადს location.
// 3. დანარჩენი თვისებები შეინახეთ ცალკე ობიექტში Rest-ის გამოყენებით.
// 4. Spread-ის გამოყენებით შექმენით ახალი ობიექტი, სადაც სტუდენტის ასაკი იქნება 18, ხოლო დანარჩენი მონაცემები უცვლელი.
// 5. შექმენით ფუნქცია, რომელიც Rest-ის გამოყენებით მიიღებს დამატებით ინფორმაციას და Spread-ის საშუალებით გააერთიანებს მას სტუდენტის ობიექტთან.


const student = {
    name: "Nika",
    age: 17,
    city: "Tbilisi",
    grade: 10,
    subject: "JavaScript"
}

let {name,age,city: location,...kl} = student

console.log(name, age, location, kl)

let student2 = {
    ...student,
    age: 18
}

console.log(student2)

let sum = {...student, student2}

function gg() {
    return sum
}


// 3)შექმენით ორი მასივი:
// const products1 = ["Laptop", "Mouse", "Keyboard"];
// const products2 = ["Monitor", "Headphones", "Phone"];


// 1. Spread-ის გამოყენებით გააერთიანეთ ორივე მასივი.
// 2. Destructuring-ის გამოყენებით გამოიტანეთ პირველი სამი პროდუქტი.
// 3. დანარჩენი პროდუქტები შეინახეთ ცალკე მასივში Rest-ის გამოყენებით.
// 4. შექმენით ფუნქცია, რომელიც მიიღებს რამდენიმე ახალ პროდუქტს Rest-ის საშუალებით.
// 5. ფუნქციამ Spread-ის გამოყენებით უნდა გააერთიანოს ძველი და ახალი პროდუქტები.

let products1 = ["Laptop", "Mouse", "Keyboard"]
let products2 = ["Monitor", "Headphones", "Phone"]

let cc = [...products1, ...products2]

console.log(cc)

let [a1,a2,a3, ...kk] = cc

console.log(a1,a2,a3, ...kk)

function addProducts(...new1) {
    return [...cc, ...new1]
}

// 4)const user = {
//     username: "Goga",
//     password: "12345",
//     email: "goga@gmail.com",
//     age: 20,
//     country: "Georgia",
//     profession: "Developer"
// };


// 1. Destructuring-ის გამოყენებით გამოიტანეთ username და email.
// 2. password გადაარქვით userPassword.
// 3. დანარჩენი თვისებები შეინახეთ Rest-ის გამოყენებით.
// 4. Spread-ის გამოყენებით შექმენით ახალი ობიექტი, სადაც:
//    - username იქნება "Nika".
//    - age იქნება 25.
//    - profession იქნება "Designer".
//    - დანარჩენი მონაცემები უცვლელი დარჩება.
// 5. შექმენით ფუნქცია updateUser, რომელიც მიიღებს არსებულ ობიექტს და Rest-ის საშუალებით დამატებით ცვლილებებს. ფუნქციამ უნდა დააბრუნოს განახლებული ობიექტი Spread-ის გამოყენებით.

let user = {
    username: "Goga",
    password: "12345",
    email: "goga@gmail.com",
    age: 20,
    country: "Georgia",
    profession: "Developer"
}

let {username,password: userPassword,email,...hm} = user

console.log(username, userPassword, email, hm)

let user2 = {
    username: "Nika",
    age: 25,
    profession: "Designer",
    ...user
}

console.log(user2)

function user3() {
    return {user,user2 }
}



// 5)const games = [
//     "Minecraft",
//     "GTA V",
//     "FIFA",
//     "Fortnite",
//     "CS2"
// ];

// const newGames = [
//     "RDR2",
//     "Valorant",
//     "Cyberpunk"
// ];


// შეასრულეთ შემდეგი დავალებები:
// 1. Spread-ის გამოყენებით გააერთიანეთ ორივე მასივი.
// 2. Destructuring-ით გამოიტანეთ პირველი, მეორე და მესამე თამაში.
// 3. დანარჩენი თამაშები შეინახეთ Rest-ის გამოყენებით.
// 4. შექმენით ფუნქცია addGames, რომელიც Rest-ის გამოყენებით მიიღებს ნებისმიერ რაოდენობის თამაშს.
// 5. ფუნქციამ უნდა დააბრუნოს ახალი მასივი, რომელშიც გაერთიანებული იქნება არსებული და დამატებული თამაშები.
// 6. შექმენით ფუნქცია showGames, რომელსაც გადაეცემა თამაშების მასივი Destructuring-ის გამოყენებით პარამეტრებში და გამოიტანს პირველ თამაშს, მეორე თამაშს და დანარჩენ თამაშებს ცალკე.



let games = [
    "Minecraft",
    "GTA V",
    "FIFA",
    "Fortnite",
    "CS2"
]

let newGames = [
    "RDR2",
    "Valorant",
    "Cyberpunk"
]

let mm = [...games, ...newGames]

console.log(mm)

let [game1, game2, game3, ...game4] = mm

console.log(game1, game2, game3, ...game4)

function addGames() {
    return [...mm]
}

