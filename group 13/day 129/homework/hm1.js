// concat() არის მეთოდი რომელიც გამოიყენება სტრინგების ერთმანეთთან შესაერთებლად

let a1 = [1, 2]
let a2 = [3, 4]

let oll = a1.concat(a2)

// flat()თუ სიაში არის  სია იმ სიას აერთიანებს და ხდის დიიდ ერთ სიას

const fruits = [["Banana", "Orange"], ["Apple", "Mango" , "Pineapple"], ["Onion" , "Garlic"]]

const all = fruits.flat()

console.log(all)

// slice არის მეთოდი რომელიც სიიდან ამოააქვს რაღაც ნაწილი პირველში იწერება დასაწყისი მეორეში დასასრული

const newall = all.slice(2, 6)

console.log(newall)

vconsole.log(all)

// splice არის მეთდი რომელიც სიაში რამდენიმე ელემენთს შლის

let arr = ['goga', "LEVANI", 70, "GIO", true, false]

arr.splice(2, 3, "გელა", "საბა")

console.log(arr)

// ეს იგივეა რაც სპლაიცი ოღონდ ორიგინალ სიას არ ცვლის ახალ სიას აბრუნებს

let newArr = arr.toSpliced(0, 4, 100)


// სტრინდგია გადაყავს ლისტად

let text = "ვაშლი ბანანი მსხალი"
let split = text.split(" ")

console.log(split)

// ჯოინს კი პირიქით სტრინგი გადაყავს სტრინგათ

let tex = ["goa", "goal_orientid_academy", "goa best"]

let join = tex.join(" ")

console.log(join)

//  includ ამოწმებს სიაში ეს სიტყვა არის თუ არა

let te = "goa is the best academy in the world"

console.log(te.includes("goa"))