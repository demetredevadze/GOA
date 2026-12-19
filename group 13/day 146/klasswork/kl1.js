// 1)მოცემულია:

// let student = {
//   name: "Nika",
//   age: 20,
//   city: "Tbilisi",
//   course: "JavaScript",
//   score: 92
// };

// დავალება:

// გამოიყენე Object.keys() და:

// დაბეჭდე ობიექტის ყველა key.
// დაბეჭდე რამდენი key აქვს ობიექტს.

// თუ key-ების რაოდენობა 4-ზე მეტია, დაბეჭდე:
// "Student has many properties"

// წინააღმდეგ შემთხვევაში:
// "Student has few properties".

let student = {
  name: "Nika",
  age: 20,
  city: "Tbilisi",
  course: "JavaScript",
  score: 92
}

let kay = Object.keys(student)

for(let i = 0; i < kay.length; i++){
    console.log(key[i])
}

if(key.length > 4){
    console.log("Student has many properties")
}else{
    console.log("Student has few properties")
}

// 2)მოცემულია:

// let product = {
//   name: "Laptop",
//   price: 1500,
//   brand: "Lenovo",
//   inStock: true
// };

// დავალება:

// გამოიყენე Object.values() და:

// დაბეჭდე ობიექტის ყველა value.

let product = {
  name: "Laptop",
  price: 1500,
  brand: "Lenovo",
  inStock: true
}

let value = Object.values(product)
console.log(value)


// 1)შექმენით ობიექტი თქვენს შესახებ  ,იქნება name  , surname , age , adress და ასევე იქნება მეთოდი რომელიც გამოიტანს ინფორმაციას თქვენს შესახებ , გამოიძახეთ მეთოდი რომ ნახოთ შედეგი

// 2)შექმენით ობიექტი car სადაც იქნება model , color , year 

// ასევე მეთოდი სახელად carSound რომელიც კონსოლში გამოიტანს  --> "ეს მანქანა რომელსაც ქვია ... გამოსცემს შემდეგ ხმას :wroom wroom wroom" გამოიძახე ეს მეთოდი რომ ნახო შედეგი

let person = {
    names:"dato",
    surname: "davitadze",
    age: 18,
    adress:"batumi",
    abc(){
        console.log(`my name is ${person.names} my surname is ${person.surname} I am ${person.age} I live in ${person.adress}`)
    }
}

person.abc()

let car = {
    model: "BMW",
    color: "black",
    year: 2020,
    abg(){
        console.log(`ეს მანქანა რომელსაც ქვია ${car.model} გამოსცემს შემდეგ ხმას :wroom wroom wroom`)
    }
}

car.abg()