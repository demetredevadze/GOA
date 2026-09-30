// let user = {
//     username: "goga",
//     age: 25,
//     email: "goga@gmail.com",
//     country: "Georgia"
// }

// შეასრულე:

// username გამოიტანე dot notation-ით.
// email გამოიტანე bracket notation-ით.
// age გაზარდე 1-ით.
// country შეცვალე "Germany"-თ.
// დაამატე isAdmin property მნიშვნელობით false.
// დაამატე "favorite color" property მნიშვნელობით "Blue".
// გამოიტანე "favorite color" bracket notation-ით.
// წაშალე email.
// შეცვალე isAdmin და გახადე true.
// ბოლოს გამოიტანე მთელი ობიექტი.

let user = {
    username: "goga",
    age: 25,
    email: "goga@gmail.com",
    country: "Georgia"
}

console.log(user.username)
console.log(user["email"])
user.age = 26
user.country = "Germany"
user.property = false
user["favoritecolor"] = "black"
user.favoritecolor = "black"
delete user.email
user.isAdmin = true

console.log(user)