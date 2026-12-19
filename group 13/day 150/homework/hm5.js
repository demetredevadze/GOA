// 6)შექმენი ობიექტი user:
// - _firstName — "Goga"
// - _lastName — "Chalauri"
// - _age — 20
// - _password — "abc123"
// მოთხოვნები:
// 1. შექმენი showFullName() მეთოდი, რომელიც სახელსა და გვარს გააერთიანებს.
// 2. შექმენი changeAge(newAge) მეთოდი, რომელიც ასაკს შეცვლის მხოლოდ იმ შემთხვევაში, თუ ახალი ასაკი 0-ზე მეტია.
// 3. შექმენი checkPassword(password) მეთოდი, რომელიც შეამოწმებს, ემთხვევა თუ არა მიღებული პაროლი ობიექტში შენახულ პაროლს.
// 4. პაროლის დამთხვევისას გამოიტანე "Access granted!", სხვა შემთხვევაში — "Access denied!".
// დამატებითი პირობა: ყველა მონაცემი შეინახე _-ით დაწყებულ თვისებებში, ხოლო მეთოდებში მათთან წვდომისთვის გამოიყენე this.

let user = {
    _firstName: "Goga",
    _lastName: "Chalauri",
    _age: 20,
    _password: "abc123",

    showFullName() {
        console.log(this._firstName + this._lastName)
    },

    changeAge(newAge) {
        if (newAge > 0) {
            this._age = newAge
        }
    },

    checkPassword(password) {
        if (password === this._password) {
            console.log("პასვორდი შეყვანილია")
        } else {
            console.log("პასვორდი მიუწვდომელია")
        }
    }
}