// let fruits1 = ["Apple", "Banana", "Orange"];
// let fruits2 = ["Kiwi", "Mango", "Peach"];


// შეასრულეთ შემდეგი დავალებები:
// 1. Spread ოპერატორის გამოყენებით გააერთიანეთ ორივე მასივი ახალ allFruits მასივში.
// 2. შექმენით ახალი myFruits მასივი, რომლის პირველი ელემენტი იქნება "Strawberry", შემდეგ იქნება allFruits-ის ყველა ელემენტი.
// 3. შექმენით ახალი finalFruits მასივი, რომელშიც იქნება myFruits-ის ყველა ელემენტი და ბოლოს დაემატება "Watermelon".
// 4. გამოიტანეთ სამივე ახალი მასივი კონსოლში.


let fruits1 = ["Apple", "Banana", "Orange"]
let fruits2 = ["Kiwi", "Mango", "Peach"]


let allFruits = [...fruits1,  ...fruits2]

let myFruits = ["Strawberry" , ...allFruits]

let finalFruits = [...myFruits , "Watermelon"]


console.log([...finalFruits, ...myFruits, ...allFruits])