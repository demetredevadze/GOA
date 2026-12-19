// 3)შექმენი ობიექტი bankAccount:
// - _owner — "Goga"
// - _balance — 500
// - _accountNumber — "123456"
// მოთხოვნები:
// 1. შექმენი showBalance() მეთოდი, რომელიც ანგარიშის მფლობელსა და ბალანსს გამოიტანს.
// 2. შექმენი deposit(amount) მეთოდი, რომელიც ბალანსს მითითებული თანხით გაზრდის.
// 3. შექმენი withdraw(amount) მეთოდი, რომელიც ბალანსს მითითებული თანხით შეამცირებს.
// 4. თანხის შესაცვლელად გამოიყენე this._balance.
// მაგალითად, deposit(200)-ის შემდეგ ბალანსი უნდა იყოს 700.


let bankAccount = {
  _owner: "Goga",
  _balance: 500,
  _accountNumber: "123456",

  showBalance() {
    console.log(this._owner)
    console.log(this._balance)
  },
  deposit(amount) {
    this._balance += amount
  },

  withdraw(amount) {
    this._balance -= amount
  }
}

bankAccount.deposit(30)