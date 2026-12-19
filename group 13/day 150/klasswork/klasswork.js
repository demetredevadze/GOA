// 2)let player = {
//     name: "Shadow",
//     _health: 100,
//     _energy: 80,
//     level: 1
// };

// 1)შექმენი getHealth() მეთოდი, რომელიც დააბრუნებს მოთამაშის ჯანმრთელობას (_health).

// 2)შექმენი getEnergy() მეთოდი, რომელიც დააბრუნებს მოთამაშის ენერგიას (_energy).

// 3)შექმენი showInfo() მეთოდი, რომელიც გამოიტანს მოთამაშის სახელს, ჯანმრთელობას, ენერგიასა და დონეს.

// 4)სცადე ობიექტის გარედან _health-ისა და _energy-ის შეცვლა. შემდეგ გამოიძახე showInfo() და დააკვირდი შედეგს.

let player = {
    name: "Shadow",
    _health: 100,
    _energy: 80,
    level: 1,

    getHealth() {
        console.log(this._health)
    },

    getEnergy() {
        console.log(this._energy)
    },

    showInfo() {
        console.log(this.name)
        console.log(this._health)
        console.log(this._energy)
        console.log(this.level)
    }
}

player._health = 67
player._energy = 67

console.log(player.showInfo())

