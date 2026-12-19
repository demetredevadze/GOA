// 1)let students = ["Goga", "Ana", "Nika", "Luka"];

// let newStudents = ["Saba", "Mariam"];

// let absentStudents = ["Gio", "Data"];


// შეასრულეთ შემდეგი დავალებები:
// 1. შექმენით ახალი allStudents მასივი, რომელშიც გაერთიანებული იქნება students და newStudents.
// 2. შექმენით classList მასივი, რომლის:
//    - პირველი ელემენტი იქნება "Teacher";
//    - შემდეგ იქნება allStudents-ის ყველა ელემენტი;
//    - ბოლო ელემენტი იქნება "Director".
// 3. შექმენით finalList მასივი, რომელშიც ჯერ იქნება absentStudents-ის ყველა ელემენტი, შემდეგ კი classList-ის ყველა ელემენტი.
// 4. შექმენით backupList მასივი finalList-ის საფუძველზე და ბოლოში დაამატეთ "Guest".
// 5. გამოიტანეთ ყველა ახალი მასივი კონსოლში.

// let students = ["Goga", "Ana", "Nika", "Luka"]
// let newStudents = ["Saba", "Mariam"]
// let absentStudents = ["Gio", "Data"]

// let allStudents = [...students, ...newStudents]
// let classList = ["Teacher", ...allStudents, "Director"]
// let finalList = [...absentStudents, ...classList]
// let backupList = [...finalList, "Guest"]
// -------------------------------------------------------------------------------------------------------------
// 2)let products = ["Laptop", "Phone", "Tablet"];

// let newProducts = ["Mouse", "Keyboard"];

// let saleProducts = ["Monitor", "Headphones"];


// შეასრულეთ შემდეგი დავალებები:
// 1. შექმენით ახალი storeProducts მასივი, რომელშიც გაერთიანებული იქნება products და saleProducts.
// 2. შექმენით updatedProducts მასივი, რომლის დასაწყისში იქნება "Smart Watch", შემდეგ კი storeProducts-ის ყველა ელემენტი.
// 3. შექმენით finalProducts მასივი, რომელშიც ჯერ იქნება updatedProducts-ის ყველა ელემენტი, შემდეგ კი newProducts-ის ყველა ელემენტი.
// 4. შექმენით backupProducts მასივი finalProducts-ის საფუძველზე და ბოლოში დაამატეთ "Camera" და "Speaker".
// 5. გამოიტანეთ ყველა ახალი მასივი კონსოლში.

// let products = ["Laptop", "Phone", "Tablet"]

// let newProducts = ["Mouse", "Keyboard"]

// let saleProducts = ["Monitor", "Headphones"]

// let storeProducts = [...products, ...saleProducts]
// let updatedProducts = ["Smart Watch", ...storeProducts]
// let finalProducts = [...updatedProducts, ...newProducts]
// let backupProducts = [...finalProducts, "Camera", "Speaker"]

// -------------------------------------------------------------------------------------------------------------
// 3)let teamA = ["Goga", "Nika", "Luka"];
// let teamB = ["Ana", "Mariam", "Saba"];
// let teamC = ["Gio", "Data"];


// შეასრულეთ:
// 1. გააერთიანეთ სამივე გუნდი ახალ allPlayers მასივში.
// 2. შექმენით newTeam, რომლის პირველი ელემენტი იქნება "Captain", შემდეგ კი ყველა მოთამაშე.
// 3. შექმენით finalTeam, რომლის ბოლოშიც დაემატება "Coach" და "Assistant".
// 4. შექმენით backupTeam და გადაიტანეთ მასში finalTeam-ის ყველა ელემენტი.
// 5. გამოიტანეთ ყველა მასივი.

let teamA = ["Goga", "Nika", "Luka"]
let teamB = ["Ana", "Mariam", "Saba"]
let teamC = ["Gio", "Data"]

let allPlayers = [...teamA, ...teamB, ...teamC]
let newTeam = ["Captain", ...allPlayers]
let finalTeam = [...allPlayers, "Coach", "Assistant"]
let backupTeam = [...finalTeam]

// -----------------------------------------------------------------------------------------------------------
// 4)
// 4)let firstDay = ["Tbilisi", "Mtskheta"];
// let secondDay = ["Kutaisi", "Batumi"];
// let thirdDay = ["Zugdidi", "Mestia"];


// შეასრულეთ:
// 1. შექმენით trip მასივი, რომელშიც გაერთიანდება სამივე დღის ქალაქები.
// 2. შექმენით newTrip, რომლის დასაწყისში იქნება "Start" და შემდეგ ყველა ქალაქი.
// 3. შექმენით finalTrip, რომლის ბოლოშიც დაემატება "Finish".
// 4. შექმენით shortTrip, რომელშიც ჯერ იქნება "Tbilisi", შემდეგ secondDay-ის ყველა ელემენტი და ბოლოს thirdDay-ის ყველა ელემენტი.

let firstDay = ["Tbilisi", "Mtskheta"]
let secondDay = ["Kutaisi", "Batumi"]
let thirdDay = ["Zugdidi", "Mestia"]

let trip = [...firstDay, ...secondDay, ...thirdDay]
let newTrip = ["Start", ...trip]
let finalTrip = [...newTrip, "Finish"]
let shortTrip = ["Tbilisi", ...secondDay, ...thirdDay]

// -----------------------------------------------------------------------------------------------------------

// 5)let students = ["Goga", "Ana", "Nika", "Luka", "Mariam"];

// let newStudents = ["Saba", "Gio"];

// let grades = [95, 88, 76, 92, 85];


// შეასრულეთ შემდეგი დავალებები:
// 1. Spread ოპერატორის გამოყენებით გააერთიანეთ students და newStudents ახალ allStudents მასივში.
// 2. Destructuring-ის გამოყენებით allStudents-დან ცალკე ცვლადებში შეინახეთ პირველი ორი მოსწავლის სახელი.
// 3. დანარჩენი მოსწავლეები შეინახეთ otherStudents მასივში Rest Destructuring-ის გამოყენებით.
// 4. grades მასივიდან Destructuring-ის გამოყენებით შეინახეთ პირველი ქულა ცალკე ცვლადში, დანარჩენი ქულები კი otherGrades მასივში.
// 5. Spread ოპერატორის გამოყენებით შექმენით finalList მასივი, რომლის დასაწყისში იქნება "Teacher", შემდეგ allStudents-ის ყველა ელემენტი და ბოლოს "Director".
// 6. გამოიტანეთ ყველა ცვლადი და მასივი კონსოლში.


let students = ["Goga", "Ana", "Nika", "Luka", "Mariam"]

let newStudents = ["Saba", "Gio"]

let grades = [95, 88, 76, 92, 85]

let allStudents = [...students, ...newStudents]
let [one, two,] = allStudents
let [firstGrade, ...otherGrades] = grades
let finalList = ["Teacher", ...allStudents, "Director"]

// -----------------------------------------------------------------------------------------------------------
// 6)let student = {
//   name: "Goga",
//   age: 17,
//   city: "Tbilisi"
// };

// let education = {
//   school: "GOA",
//   grade: 11
// };

// let hobbies = {
//   hobby1: "Programming",
//   hobby2: "Football"
// };


// შეასრულეთ შემდეგი დავალებები:
// 1. Spread ოპერატორის გამოყენებით გააერთიანეთ სამივე ობიექტი ახალ studentInfo ობიექტში.
// 2. შექმენით updatedStudent ობიექტი, რომელშიც იქნება studentInfo-ის ყველა თვისება და დამატებით დაემატება email: "goga@gmail.com".
// 3. შექმენით newStudent ობიექტი, რომელშიც updatedStudent-ის ყველა თვისება იქნება, მაგრამ age შეიცვლება 18-ით, ხოლო city — "Batumi"-ით.
// 4. შექმენით shortInfo ობიექტი, რომელშიც იქნება მხოლოდ student-ის თვისებები და დამატებით დაემატება status: "Active".
// 5. გამოიტანეთ ყველა შექმნილი ობიექტი კონსოლში.

// let student = {
//   name: "Goga",
//   age: 17,
//   city: "Tbilisi"
// };

// let education = {
//   school: "GOA",
//   grade: 11
// };

// let hobbies = {
//   hobby1: "Programming",
//   hobby2: "Football"
// }

// let studentInfo = {
//     ...student,
//     ...education,
//     ...hobbies
// }

// let updatedStudent = {
//     ...studentInfo,
//     email: "goga@gmail.com"
// }

// let newStudent = {
//     ...updatedStudent,
//     age: 18,
//     city: "batumi"
// }

// let shortInfo = {
//     ...students,
//     status: "Active"
// }

// -------------------------------------------------------------------------------------------------------------

// 7)let car = {
//   brand: "BMW",
//   model: "M5",
//   year: 2022
// };

// let engine = {
//   power: 600,
//   type: "Petrol"
// };


// შეასრულეთ:
// 1. გააერთიანეთ ორივე ობიექტი ახალ fullCar ობიექტში.
// 2. შექმენით updatedCar, რომელშიც დაემატება color: "Black".
// 3. შექმენით newCar, რომელშიც year შეიცვლება 2025-ით, ხოლო power — 700-ით.
// 4. გამოიტანეთ ყველა ობიექტი.


let car = {
  brand: "BMW",
  model: "M5",
  year: 2022
}

let engine = {
  power: 600,
  type: "Petrol"
}

let fullCar = {
  ...car,
  ...engine
}

let updatedCar = {
  ...fullCar,
  color: "Black"
}

let newCar = {
  ...updatedCar,
  year: 2025,
  power: 700
}

// -------------------------------------------------------------------------------------------------------------
// 8)let product = {
//   name: "Laptop",
//   price: 2500
// };

// let details = {
//   brand: "Apple",
//   color: "Silver"
// };

// let stock = {
//   quantity: 15,
//   available: true
// };


// შეასრულეთ:
// 1. გააერთიანეთ სამივე ობიექტი ახალ fullProduct ობიექტში.
// 2. შექმენით discountProduct, რომელშიც ფასი იქნება 2200.
// 3. შექმენით newProduct, რომელსაც დაემატება category: "Electronics".
// 4. შექმენით storeProduct, რომელშიც ყველა თვისება იქნება და დამატებით დაემატება rating: 5.


let product = {
  name: "Laptop",
  price: 2500
}

let details = {
  brand: "Apple",
  color: "Silver"
}

let stock = {
  quantity: 15,
  available: true
}

let fullProduct = {
  ...product,
  ...details,
  ...stock
}

let discountProduct = {
  ...fullProduct,
  price: 2200
}

let newProduct = {
  ...fullProduct,
  category: "Electronics"
}

let storeProduct = {
  ...fullProduct,
  rating: 5
}

// -------------------------------------------------------------------------------------------------------------
// 9)let student = {
//   name: "Goga",
//   age: 17
// };

// let math = {
//   mathGrade: 95
// };

// let programming = {
//   programmingGrade: 100
// };

// let attendance = {
//   attendance: 90
// };


// შეასრულეთ:
// 1. გააერთიანეთ ოთხივე ობიექტი studentInfo ობიექტში.
// 2. შექმენით updatedStudent, რომელშიც mathGrade იქნება 100.
// 3. შექმენით finalStudent, რომელსაც დაემატება school: "GOA".
// 4. შექმენით bestStudent, რომელშიც programmingGrade იქნება 100, ხოლო attendance — 100.
// 5. გამოიტანეთ ყველა ობიექტი.


// let student = {
//   name: "Goga",
//   age: 17
// }

// let math = {
//   mathGrade: 95
// }

// let programming = {
//   programmingGrade: 100
// }

// let attendance = {
//   attendance: 90
// }

// let studentInfo = {
//   ...student,
//   ...math,
//   ...programming,
//   ...attendance
// }

// let updatedStudent = {
//   ...studentInfo,
//   mathGrade: 100
// }

// let finalStudent = {
//   ...updatedStudent,
//   school: "GOA"
// }

// let bestStudent = {
//   ...finalStudent,
//   programmingGrade: 100,
//   attendance: 100
// }

// -------------------------------------------------------------------------------------------------------------
// 10)let student = {
//   name: "Goga",
//   age: 17,
//   city: "Tbilisi"
// };

// let education = {
//   school: "GOA",
//   grade: 11
// };

// let additionalInfo = {
//   hobby: "Programming",
//   favoriteSubject: "Math"
// };


// შეასრულეთ შემდეგი დავალებები:
// 1. Spread ოპერატორის გამოყენებით გააერთიანეთ სამივე ობიექტი ახალ studentInfo ობიექტში.
// 2. Object Destructuring-ის გამოყენებით studentInfo-დან ცალკე ცვლადებში შეინახეთ name, age და school.
// 3. Destructuring-ის გამოყენებით city შეინახეთ ახალ ცვლადში სახელად location.
// 4. შექმენით ახალი updatedStudent ობიექტი, რომელშიც იქნება studentInfo-ის ყველა თვისება და დამატებით დაემატება status: "Active".
// 5. შექმენით finalStudent ობიექტი Spread-ის გამოყენებით, რომელშიც updatedStudent-ის ყველა თვისება იქნება, მაგრამ age შეიცვლება 18-ით.
// 6. გამოიტანეთ ყველა ცვლადი და ობიექტი კონსოლში.



let student = {
  name: "Goga",
  age: 17,
  city: "Tbilisi"
}

let education = {
  school: "GOA",
  grade: 11
}

let additionalInfo = {
  hobby: "Programming",
  favoriteSubject: "Math"
}

let studentInfo = {
  ...student,
  ...education,
  ...additionalInfo
}

let {name,age,school} = studentInfo

let {city: location} = studentInfo

let updatedStudent = {
  ...studentInfo,
  status: "Active"
}

let finalStudent = {
  ...updatedStudent,
  age: 18
}
