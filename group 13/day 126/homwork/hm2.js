// 2)შექმენი Arrow Function, რომელიც მასივიდან ბოლო ელემენტს შლის pop()-ით და აბრუნებს მიღებულ მასივს.

// გამოიძახე ფუნქცია.
const arrow = (array) => {
    array.pop()
    return array
}

console.log(arrow([1, 2, 3, 4]))