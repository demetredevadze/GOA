// 13)შექმენი ფუნქცია changeFirst(arr), რომელიც პირველ ელემენტს შეცვლის "Hello"-ით და დაბეჭდავს სიას.

function changeFirst(arr) {
    arr[0] = "Hello"
    console.log(arr)
}

changeFirst(["Apple", "Banana", "Orange"])