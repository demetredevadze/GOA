// 1)შექმენით ობიექტი სახელად Person , შეინახეთ 5 property თქვენს შესახებ მაგალითად -->name ,age ... ამ 5 დან ორი უნდა იყოს რთული key მაგალითად living adress ან რაიმე თქვენ მოიფიქრეთ სახელები ,,თქვენი დავალებაა რომ გამოიტანოთ 5 ივე value ცალ ცალკე , ბოლოდ დაბეჭდეთ მთლიანი ობიექტიც, გამოიყენეთ . notation იც და [] bracket notation იც(რთული კიებისთვის)

let person = {
    name : "demetre",
    age : 100,
    color : "black",
    "de me" : "deme",
    "dem e" : "goa"
}
console.log(person.name)
console.log(person.age)
console.log(person.color)
console.log(person["de me"])
console.log(person["dem e"])