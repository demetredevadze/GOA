// 1)let user = ["Goga", "Chalauri", 22, "Georgia", "Tbilisi"];



// დავალება:
// - დესტრუქციის გამოყენებით შეინახეთ სახელი და გვარი ცალკე ცვლადებში.
// - გამოტოვეთ ასაკი და ქვეყანა.
// - შეინახეთ მხოლოდ ქალაქი.
// - დაბეჭდეთ სახელი, გვარი და ქალაქი.

// let user = ["Goga", "Chalauri", 22, "Georgia", "Tbilisi"]

// let [name1, name2, , , name3] = user

// console.log(name1, name2, name3)

// 2)let product = ["Laptop", 2500, "Electronics", 2, "HP"];


// დავალება:
// - შეინახეთ პროდუქტის სახელი და ფასი.
// - გამოტოვეთ კატეგორია.
// - შეინახეთ რაოდენობა და ბრენდი.
// - დაბეჭდეთ მიღებული ცვლადები.

// let product = ["Laptop", 2500, "Electronics", 2, "HP"]

// let [name1, name2, , name3, name4] = product

// console.log(name1, name2, name3, name4)

// 3)let athlete = ["Nika", 18, "Football", 95, 12, "Georgia"];


// დავალება:
// - შეინახეთ სპორტსმენის სახელი.
// - გამოტოვეთ ასაკი და სპორტის სახეობა.
// - შეინახეთ ქულა და გატანილი გოლების რაოდენობა.
// - გამოტოვეთ ქვეყანა.
// - დაბეჭდეთ ყველა შენახული მნიშვნელობა.

// let athlete = ["Nika", 18, "Football", 95, 12, "Georgia"]

// let [name1, , , name2, name3, ] = athlete

// console.log(name1, name2, name3)

// 4)let movie = ["Interstellar", 2014, "Sci-Fi", 169, 8.7, "Christopher Nolan"];


// დავალება:
// - შეინახეთ ფილმის სახელი და გამოშვების წელი.
// - გამოტოვეთ ჟანრი.
// - შეინახეთ ხანგრძლივობა.
// - გამოტოვეთ რეიტინგი.
// - შეინახეთ რეჟისორის სახელი.
// - დაბეჭდეთ ინფორმაცია შემდეგი ფორმით:
// Movie: Interstellar
// Year: 2014
// Duration: 169 minutes
// Director: Christopher Nolan

// let movie = ["Interstellar", 2014, "Sci-Fi", 169, 8.7, "Christopher Nolan"]

// let [name1, name2, , name3, , name4] = movie

// console.log("Movie: "+ name1)
// console.log("Year: " + name2)
// console.log("Duration: " + name3 + "minutes")
// console.log("Director:" + name4)


// 5)let character = ["Shadow", 100, 80, 15, 5, "Warrior", true];


// დავალება:
// - შეინახეთ პერსონაჟის სახელი.
// - შეინახეთ მისი Health და Energy.
// - გამოტოვეთ Damage.
// - შეინახეთ Level.
// - გამოტოვეთ პერსონაჟის კლასი.
// - შეინახეთ ბოლო მნიშვნელობა, რომელიც განსაზღვრავს პერსონაჟი ცოცხალია თუ არა.
// - დაბეჭდეთ ყველა შენახული მნიშვნელობა.

// let character = ["Shadow", 100, 80, 15, 5, "Warrior", true]

// let [name1, name2, name3, , name4, , name5] = character

// console.log(name1, name2, name3, name4, name5)

// 6)let student = ["Ana", "Beridze", 17, "JavaScript", 95, "Tbilisi", "GOA"];


// დავალება:
// - გამოიყენეთ მხოლოდ ერთი დესტრუქციის ოპერაცია.
// - შეინახეთ სახელი და გვარი.
// - გამოტოვეთ ასაკი.
// - შეინახეთ პროგრამირების ენა და ქულა.
// - გამოტოვეთ ქალაქი.
// - შეინახეთ სასწავლებლის სახელი.
// - მიღებული ცვლადებით დაბეჭდეთ წინადადება:
// Ana Beridze studies JavaScript at GOA and got 95 points.

// let student = ["Ana", "Beridze", 17, "JavaScript", 95, "Tbilisi", "GOA"]

// let [name1, name2, , name3, name4, , name5] = student

// console.log(name1 + name2 + " studies " + name3 +  " at "+ name5+ " and got " + name4 + " points")

// =====ქვემოთ მოცემულ დავალებებში დაგჭირდებათ დესტრუქციის დროს ცვლადის სახელის შეცვლის თვისება====
// 7)let user = {
//     firstName: "Goga",
//     lastName: "Chalauri",
//     age: 22,
//     city: "Tbilisi",
//     country: "Georgia"
// };

// დავალება:
// - დესტრუქციის გამოყენებით შეინახეთ სახელი და გვარი.
// - firstName შეინახეთ ცვლადში სახელად name.
// - age შეინახეთ ცვლადში სახელად userAge.
// - დანარჩენი ორი მნიშვნელობა შეინახეთ ჩვეულებრივი სახელებით.
// - დაბეჭდეთ ყველა ცვლადი.

// let user = {
//     firstName: "Goga",
//     lastName: "Chalauri",
//     age: 22,
//     city: "Tbilisi",
//     country: "Georgia"
// }

// let {firstName: name, lastName, age: userAge, city, country} = user

// console.log(name, lastName, userAge, city, country)

// 8)let product = {
//     title: "Gaming Laptop",
//     price: 3500,
//     brand: "Asus",
//     category: "Electronics",
//     stock: 12
// };


// დავალება:
// - title შეინახეთ ცვლადში სახელად productName.
// - price შეინახეთ ჩვეულებრივად.
// - brand შეინახეთ ცვლადში სახელად manufacturer.
// - stock შეინახეთ ცვლადში სახელად quantity.
// - დაბეჭდეთ მიღებული ინფორმაცია.

// let product = {
//     title: "Gaming Laptop",
//     price: 3500,
//     brand: "Asus",
//     category: "Electronics",
//     stock: 12
// }

// let {title: productName, price, brand: manufacturer, stock: quantity} = product

// console.log(productName, price, manufacturer, quantity)

// 9)let student = {
//     name: "Nika",
//     surname: "Beridze",
//     subject: "JavaScript",
//     score: 92,
//     attendance: 85,
//     group: "Group 50"
// };


// დავალება:
// - სახელი შეინახეთ ცვლადში სახელად studentName.
// - გვარი შეინახეთ ცვლადში სახელად studentSurname.
// - საგანი და ქულა შეინახეთ ჩვეულებრივი სახელებით.
// - attendance შეინახეთ ცვლადში სახელად attendanceRate.
// - დაბეჭდეთ წინადადება:
// Nika Beridze got 92 points in JavaScript.

// let student = {
//     name: "Nika",
//     surname: "Beridze",
//     subject: "JavaScript",
//     score: 92,
//     attendance: 85,
//     group: "Group 50"
// }

// let {name: studentName, surname: studentSurname, subject, score, attendance: attendanceRate} = student

// console.log(studentName +studentSurname +" got " +score +" points in " +subject)

// 10)let car = {
//     model: "BMW M5",
//     year: 2023,
//     color: "Black",
//     speed: 320,
//     price: 95000,
//     fuel: "Petrol"
// };


// დავალება:
// - model შეინახეთ ცვლადში სახელად carModel.
// - წელი და ფერი შეინახეთ ჩვეულებრივად.
// - speed შეინახეთ ცვლადში სახელად maxSpeed.
// - price შეინახეთ ცვლადში სახელად carPrice.
// - საწვავის ტიპი შეინახეთ ჩვეულებრივად.
// - დაბეჭდეთ ყველა მნიშვნელობა.

// let car = {
//     model: "BMW M5",
//     year: 2023,
//     color: "Black",
//     speed: 320,
//     price: 95000,
//     fuel: "Petrol"
// }

// let {model: carModel, year, color, speed: maxSpeed, price: carPrice, fuel} = car

// console.log(carModel, year, color, maxSpeed, carPrice, fuel)

// 11)let character = {
//     name: "Shadow",
//     health: 100,
//     energy: 80,
//     damage: 25,
//     level: 5,
//     weapon: "Sword"
// };


// დავალება:
// - სახელი შეინახეთ ცვლადში სახელად heroName.
// - health შეინახეთ ცვლადში სახელად HP.
// - Energy და Damage შეინახეთ ჩვეულებრივად.
// - level შეინახეთ ცვლადში სახელად heroLevel.
// - იარაღი შეინახეთ ჩვეულებრივად.
// - დაბეჭდეთ პერსონაჟის სრული ინფორმაცია.

// let character = {
//     name: "Shadow",
//     health: 100,
//     energy: 80,
//     damage: 25,
//     level: 5,
//     weapon: "Sword"
// }

// let {name: heroName, health: HP, energy, damage, level: heroLevel, weapon} = character

// console.log(heroName, HP, energy, damage, heroLevel, weapon)

// 12)let employee = {
//     firstName: "Luka",
//     lastName: "Maisuradze",
//     position: "Frontend Developer",
//     salary: 3000,
//     experience: 4,
//     company: "TechVision",
//     city: "Tbilisi"
// };


// დავალება:
// - გამოიყენეთ მხოლოდ ერთი დესტრუქციის ოპერაცია.
// - firstName შეინახეთ ცვლადში სახელად name.
// - lastName შეინახეთ ცვლადში სახელად surname.
// - position შეინახეთ ცვლადში სახელად job.
// - salary შეინახეთ ცვლადში სახელად monthlySalary.
// - experience შეინახეთ ჩვეულებრივი სახელით.
// - company შეინახეთ ცვლადში სახელად workplace.
// - city შეინახეთ ჩვეულებრივი სახელით.
// - მიღებული ცვლადებით დაბეჭდეთ თანამშრომლის სრული ინფორმაცია.


// let employee = {
//     firstName: "Luka",
//     lastName: "Maisuradze",
//     position: "Frontend Developer",
//     salary: 3000,
//     experience: 4,
//     company: "TechVision",
//     city: "Tbilisi"
// }

// let {firstName: name, lastName: surname, position: job, salary: monthlySalary, experience, company: workplace, city} = employee

// console.log(name, surname, job, monthlySalary, experience, workplace, city)