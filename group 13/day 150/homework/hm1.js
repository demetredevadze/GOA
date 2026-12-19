// 1)შექმენი ობიექტი car, რომელსაც ექნება შემდეგი თვისებები:
// - _brand — "BMW"
// - _model — "M5"
// - _year — 2023
// მოთხოვნები:
// 1. შექმენი showInfo() მეთოდი.
// 2. მეთოდმა this-ის გამოყენებით გამოიტანოს მანქანის ბრენდი, მოდელი და გამოშვების წელი.
// 3. ინფორმაცია გამოიტანე console.log()-ით.

let car = {
  _brand: "BMW",
  _model: "M5",
  _year: 2023,
  showInfo(){
    console.log(this._brand)
    console.log(this._model)
    console.log(this._year)
  }
}

console.log(car.showInfo)