// 1)შექმენი ფუქნცია რომელიც დააბრინებს ობიექტს --> ობიექტს ქონდეს შემდეგი ქიები -> name , surname , age , hobby ,adress

// ამ ქიებს მიეცით მნიშვნელობები(პარამეტრები)

// შემდეგ შექმენით 5 მსგავსი ობოექტი ოღონდ განსხვავებული მნშვნელობებით , თითეული გამოძახებული ფუნქცია(ანუ დაბრუნებული ობიექტი) შეინახეთ ცვლადებში გა თითოეული მათგანი გამოიტანეთ კონსოლში

function obj(name , surname , age , hobby ,adress){
    return {
        objname  : name,
        objsurname :surname,
        objage : age,
        objhobby : hobby,
        objadress: adress ,
    }
}

let a = obj("demetre", "devadze" , "20", "box", "battumi")
let a1 = obj("demetr", "devadz" , "7", "bo", "battum")
let a2 = obj("demet", "devad" , "89", "b", "battu")
let a3 = obj("deme", "deve" , "87", "football", "bami")
let a4 = obj("dem", "dev" , "67", "basketball", "bat")