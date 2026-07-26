// 3)let arr = [ 'goga', "LEVANI" , 70 , "GIO" , true, false ] მოცემულია სია

// თქვენი დავალებაა ამ სიიდან ამოშალოთ 70 ,GIO , true და ამ სამი ელემენტის ადგილზე დაამატოთ --> "გელა" , "საბა"

// დააკონსოლლოგე სია რომ ნახო შედეგი

// 4)let arr = [ 'goga', "LEVANI" , 70 , "GIO" , true, false ] მოცემულია სია

// თქვენი დავალებაა ამ სიიდან ამოშალოთ 'goga', "LEVANI" , 70 , "GIO" და ამათ მაგივრად დაამატოთ რიცხვი 100 ისე რომ ორიგინალი სია არ შეიცვალოს, დააკონსოლლოგე ახალი სია
let arr = ['goga', "LEVANI", 70, "GIO", true, false]

arr.splice(2, 3, "გელა", "საბა")

console.log(arr)

let newArr = arr.toSpliced(0, 4, 100)

console.log(newArr)
console.log(arr)