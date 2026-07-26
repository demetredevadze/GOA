// 14)შექმენი ფუნქცია changeLast(arr), რომელიც ბოლო ელემენტს შეცვლის "Goodbye"-ით.

function changeLast(arr) {
    arr[arr.length - 1] = "Goodbye"
    console.log(arr)
}

changeLast(["Apple", "Banana", "Orange"])