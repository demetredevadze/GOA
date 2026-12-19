// // let student = {
// //   name: "Goga",
// //   age: 17,
// //   city: "Tbilisi"
// // };

// // let extraInfo = {
// //   hobby: "Programming",
// //   grade: 11
// // };


// // შეასრულეთ შემდეგი დავალებები:
// // 1. Spread ოპერატორის გამოყენებით გააერთიანეთ ორივე ობიექტი ახალ studentInfo ობიექტში.
// // 2. შექმენით ახალი updatedStudent ობიექტი, რომელშიც studentInfo-ის ყველა თვისება იქნება და დამატებით დაემატება school: "GOA".
// // 3. შექმენით ახალი finalStudent ობიექტი, რომელშიც updatedStudent-ის ყველა თვისება იქნება, მაგრამ age იქნება 18.
// // 4. გამოიტანეთ სამივე ახალი ობიექტი კონსოლში.


// let student = {
//   name: "Goga",
//   age: 17,
//   city: "Tbilisi"
// }

// let extraInfo = {
//   hobby: "Programming",
//   grade: 11
// }

// let studentInfo = {
//     ...student,
//     ...extraInfo
// }

// let updatedStudent = {
//     ...studentInfo,
//     school: "GOA"
// }

// let finalStudent = {
//     ...updatedStudent,
    
// }
// finalStudent.age = 18


// 3)let personalInfo = {
//   name: "Goga",
//   age: 17
// };

// let education = {
//   school: "GOA",
//   grade: 11
// };

// let contact = {
//   email: "goga@gmail.com"
// };

// შექმენით ახალი ობიექტი student, რომელშიც გაერთიანებული იქნება სამივე ობიექტის ინფორმაცია Spread ოპერატორის გამოყენებით.

// შექმენით newStudent ობიექტი, რომელშიც იქნება student-ის ყველა ინფორმაცია და დამატებით დაემატება city: "Tbilisi".

// შექმენით shortInfo ობიექტი, რომელშიც Spread-ის გამოყენებით გადაიტანთ მხოლოდ student ობიექტის თვისებებს და შეცვლით name-ს მნიშვნელობით "Ana".

let personalInfo = {
  name: "Goga",
  age: 17
}

let education = {
  school: "GOA",
  grade: 11
}

let contact = {
  email: "goga@gmail.com"
}


let student = {
  ...personalInfo,
  ...education,
  ...contact
}


let newStudent = {
  ...student,
  city: "Tbilisi"
}


let shortInfo = {
  ...student,
  name: "Ana"
}

console.log(student)
console.log(newStudent)
console.log(shortInfo)