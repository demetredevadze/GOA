// 1)let student = {
//     _name: "Nika",
//     _surname: "Beridze",
//     _age: 17,

//     get fullName() {
//         // შენი კოდი
//     }
// };

// მოთხოვნები:
// 1. შექმენი fullName getter, რომელიც აბრუნებს მოსწავლის სახელსა და გვარს შორის გამოტოვებით გაერთიანებულ ტექსტს.
// 2. fullName-ის გამოძახებისას უნდა მიიღო Nika Beridze.
// 3. კონსოლში გამოიტანე student.fullName.
// 4. ობიექტის _name შეცვალე "Giorgi"-თ და ხელახლა გამოიტანე student.fullName

let student = {
    _name: "Nika",
    _surname: "Beridze",
    _age: 17,
    get fullName() {
        return this._name + this._surname
    }

}
console.log(student.fullName)
student.name = "giorgi"
console.log(student.fullName)

// 2)et book = {
//     _title: "Harry Potter",
//     _author: "J.K. Rowling",
//     _pages: 350,

//     get bookInfo() {
//         // შენი კოდი
//     }
// };

// მოთხოვნები:
// 1. შექმენი bookInfo getter, რომელიც აბრუნებს წიგნის სრულ ინფორმაციას.
// 2. ინფორმაცია უნდა შეიცავდეს სათაურს, ავტორსა და გვერდების რაოდენობას.
// 3. კონსოლში გამოიტანე book.bookInfo.
// 4. შეცვალე წიგნის სათაური და გვერდების რაოდენობა.
// 5. ხელახლა გამოიტანე book.bookInfo.

let book = {
    _title: "Harry Potter",
    _author: "J.K. Rowling",
    _pages: 350,

    get bookInfo() {
        return this._title + this._author + this._pages
    }
}
book._title = "tomi jeri"
book._author = "demetre devadze"
book._pages = 101

console.log(book.bookInfo)


// 3)let player = {
//     _name: "Shadow",
//     _level: 5,
//     _health: 80,
//     _experience: 450,

//     get status() {
//         // შენი კოდი
//     }
// };

// მოთხოვნები:
// 1. შექმენი status getter, რომელიც აბრუნებს მოთამაშის შესახებ სრულ ინფორმაციას.
// 2. ინფორმაციაში უნდა ჩანდეს სახელი, დონე, ჯანმრთელობა და გამოცდილების ქულები.
// 3. გამოიტანე player.status.
// 4. შეცვალე მოთამაშის დონე და ჯანმრთელობა.
// 5. ხელახლა გამოიტანე player.status.

let player = {
    _name: "Shadow",
    _level: 5,
    _health: 80,
    _experience: 450,

    get status() {
        return this._name + this._level + this._health + this._experience
    }
}
console.log(player.status)

player._level = 10
player._health = 100

console.log(player.status)

// 4)let student = {
//     _name: "Ana",
//     _surname: "Maisuradze",
//     _math: 90,
//     _english: 85,
//     _programming: 95,

//     get fullName() {
//         // შენი კოდი
//     },

//     get averageScore() {
//         // შენი კოდი
//     }
// };

// მოთხოვნები:
// 1. fullName getter-მა უნდა დააბრუნოს სტუდენტის სახელი და გვარი.
// 2. averageScore getter-მა უნდა გამოთვალოს სამ საგანში მიღებული ქულების საშუალო არითმეტიკული.
// 3. გამოიტანე ორივე getter-ის შედეგი.
// 4. შეცვალე რომელიმე საგნის ქულა.
// 5. ხელახლა გამოიტანე საშუალო ქულა.

let student = {
    _name: "Ana",
    _surname: "Maisuradze",
    _math: 90,
    _english: 85,
    _programming: 95,

    get fullName() {
        return  this._name + this._surname
    },

    get averageScore() {
        return (this._math + this._english + this._programming) / 3
    }
}

console.log(student.fullName)
console.log(student.averageScore)

student._english = 90

console.log(student.averageScore)

// 5)let employee = {
//     _firstName: "Giorgi",
//     _lastName: "Kapanadze",
//     _position: "Developer",
//     _projectsCompleted: 12,
//     _isActive: true,

//     get fullName() {
//         // შენი კოდი
//     },

//     get employeeInfo() {
//         // შენი კოდი
//     },

//     get employeeStatus() {
//         // შენი კოდი
//     }
// };

// მოთხოვნები:
// 1. fullName getter-მა უნდა დააბრუნოს თანამშრომლის სახელი და გვარი.
// 2. employeeInfo getter-მა უნდა დააბრუნოს თანამშრომლის სრული ინფორმაცია: სახელი, გვარი, პოზიცია და დასრულებული პროექტების რაოდენობა.
// 3. employeeStatus getter-მა უნდა შეამოწმოს _isActive:
//    - თუ true არის, დააბრუნოს "Employee is active".
//    - თუ false არის, დააბრუნოს "Employee is inactive".
// 4. გამოიტანე სამივე getter-ის შედეგი.
// 5. შეცვალე თანამშრომლის პოზიცია და _isActive მნიშვნელობა.
// 6. ხელახლა გამოიტანე შესაბამისი getter-ების შედეგები.
// მთავარი პირობა: ყველა getter უნდა გამოიძახონ თვისებასავით, მაგალითად, employee.fullName და არა employee.fullName().


let employee = {
    _firstName: "Giorgi",
    _lastName: "Kapanadze",
    _position: "Developer",
    _projectsCompleted: 12,
    _isActive: true,

    get fullName() {
        return this._firstName + this._lastName
    },

    get employeeInfo() {
        return this._firstName + this._lastName + this._position + this._projectsCompleted + this._isActive
    },

    get employeeStatus() {
        if(this._isActive === true){
            return "Employee is active"
        }else{
            return "Employee is inactive"
        }
    }
}

console.log(this.fullName)
console.log(this.employeeInfo)
console.log(this.employeeStatus)

employee._position = "hjkl"
employee._isActive = false

console.log(this.fullName)
console.log(this.employeeInfo)
console.log(this.employeeStatus)

// 6)let character = {
//     _name: "Dragon",
//     _health: 75,
//     _attack: 40,
//     _defense: 25,
//     _level: 8,

//     get characterInfo() {
//         // შენი კოდი
//     },

//     get power() {
//         // შენი კოდი
//     },

//     get isAlive() {
//         // შენი კოდი
//     }
// };

// მოთხოვნები:
// 1. characterInfo getter-მა უნდა დააბრუნოს პერსონაჟის ყველა თვისება.
// 2. power getter-მა უნდა დააბრუნოს თავდასხმისა და დაცვის ჯამი.
// 3. isAlive getter-მა უნდა დააბრუნოს:
//    - "Alive", თუ _health მეტია 0-ზე.
//    - "Defeated", თუ _health არის 0 ან ნაკლები.
// 4. გამოიტანე სამივე getter-ის შედეგი.
// 5. შეცვალე _health მნიშვნელობა 0-ით და ხელახლა გამოიტანე character.isAlive.
// მინიშნება: getter-ები ყოველთვის ახლანდელ მნიშვნელობებზე უნდა მუშაობდნენ. თუ ობიექტის თვისებას შეცვლი, getter-ის ხელახლა გამოძახებისას ახალი შედეგი უნდა მიიღო.

let character = {
    _name: "Dragon",
    _health: 75,
    _attack: 40,
    _defense: 25,
    _level: 8,

    get characterInfo() {
        return this._name + this._health + this._attack + this._defense + this._level
    },

    get power() {
        return this._attack + this._defense
    },

    get isAlive() {
        if (this._health > 0){
            return "alive"
        }else{
            return "Defeated"
        }
    }
}

console.log(character.characterInfo)
console.log(character.power)
console.log(character.isAlive)

character._health = 0 

console.log(character.isAlive)