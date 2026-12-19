// 1)შექმენი createStudent Factory Function, რომელსაც გადაეცემა 3 პარამეტრი:
// - name
// - age
// - grade
// ფუნქციამ უნდა დააბრუნოს ობიექტი, რომელსაც ექნება ეს სამი Property.

// ასევე დაამატე მეთოდები:
// 1. introduce() — გამოიტანოს მოსწავლის სახელი, ასაკი და კლასი.
// 2. isAdult() — დააბრუნოს true, თუ მოსწავლე 18 წლის ან მეტისაა, წინააღმდეგ შემთხვევაში false.
// დამატებითი პირობა:
// - შექმენი 3 მოსწავლე.
// - თითოეული გამოძახებული Factory Function შეინახე ცალკე ცვლადში.
// - გამოიძახე თითოეული ობიექტის ორივე მეთოდი.
function createStudent(name, age, grade) {
    return {
        name,
        age,
        grade,

        introduce() {
            return this.name + this.age
        },

        isAdult() {
            if (this.age > 18 ){
                return true
            }else{
                return false
            }
        }
    }
}

let name = createStudent("Giorgi", 20, 12)
let name1 = createStudent("demetre", 16, 10)
let name2 = createStudent("merabi", 18, 12)


// 2)- brand
// - model
// - price
// - storage
// ობიექტს უნდა ჰქონდეს შემდეგი მეთოდები:
// 1. showInfo() — გამოიტანოს ტელეფონის სრული ინფორმაცია.
// 2. checkPrice() — თუ ფასი 1000-ზე მეტია, დააბრუნოს "Expensive Phone", სხვა შემთხვევაში "Affordable Phone".
// 3. increasePrice(amount) — მიღებული თანხით გაზარდოს ტელეფონის ფასი.

// დამატებითი პირობა:
// - შექმენი 2 სხვადასხვა ტელეფონი.
// - ორივე შეინახე ცალკე ცვლადში.
// - ერთ-ერთ ტელეფონს გაუზარდე ფასი და შემდეგ გამოიძახე showInfo().

function createPhone(brand, model, price, storage) {
    return {
        brand,
        model,
        price,
        storage,

        checkPrice() {
            if (this.price > 1000) {
                return "Expensive Phone"
            } else {
                return "Affordable Phone"
            }
        },

        increasePrice(amount) {
            this.price + amount
        }
    }
}

let phone = createPhone(samgung, ghjko, 3333, uygv)
let phone2 = createPhone(ikjhvghjk, pokijhg, 2345, kjnbvcx)

// 3)შექმენი createCharacter Factory Function, რომელსაც გადაეცემა:
// - name
// - health
// - damage
// ობიექტს უნდა ჰქონდეს მეთოდები:
// 1. attack() — გამოიტანოს შეტყობინება, რომ პერსონაჟი უტევს და რამდენ Damage-ს აყენებს.
// 2. takeDamage(amount) — მიღებული Damage გამოაკლოს Health-ს.
// 3. isAlive() — დააბრუნოს true, თუ Health 0-ზე მეტია, სხვა შემთხვევაში false.
// 4. showStatus() — გამოიტანოს პერსონაჟის სახელი და დარჩენილი Health.
// დამატებითი პირობა:
// - შექმენი 2 პერსონაჟი.
// - გამოიძახე მათი მეთოდები ისე, რომ ერთ-ერთ პერსონაჟს Health 0-მდე შეუმცირდეს.

function createCharacter(name, health, damage) {
    return {
        name,
        health,
        damage,

        attack() {
            return this.name+this.damage
        },

        takeDamage(amount) {
            this.health -= amount
        },

        isAlive() {
            if (this.health > 0) {
                return true
            } else {
                return false
            }
        },

        showStatus() {
            return this.name + this.health
        }
    }
}

let character1 = createCharacter("kjhg", 100, 30)
let character2 = createCharacter("kjhg", 80, 20)

// 4)შექმენი createBankAccount Factory Function, რომელსაც გადაეცემა:
// - owner
// - balance
// ობიექტს უნდა ჰქონდეს მეთოდები:
// 1. deposit(amount) — ანგარიშზე დაამატოს თანხა.
// 2. withdraw(amount) — ანგარიშიდან გამოიტანოს თანხა, მაგრამ მხოლოდ იმ შემთხვევაში, თუ ბალანსი საკმარისია.
// 3. showBalance() — გამოიტანოს ანგარიშზე არსებული თანხა.
// 4. checkBalance() — თუ ბალანსი 1000-ზე მეტია, დააბრუნოს "Good Balance", სხვა შემთხვევაში "Low Balance".
// დამატებითი პირობა:
// - შექმენი 2 საბანკო ანგარიში.
// - ორივეზე შეასრულე შეტანა და გამოტანა.
// - ორივე ანგარიშის showBalance() გამოიძახე.

function createBankAccount(owner, balance) {
    return {
        owner,
        balance,

        deposit(amount) {
            this.balance += amount
        },

        withdraw(amount) {
            if (this.balance >= amount) {
                this.balance -= amount
            }
        },

        showBalance() {
            return this.balance
        },

        checkBalance() {
            if (this.balance > 1000) {
                return "Good Balance"
            } else {
                return "Low Balance"
            }
        }
    }
}

let account1 = createBankAccount("fghjk", 89)
let account2 = createBankAccount("lkjhg", 567890)

// 5)შექმენი createProduct Factory Function, რომელსაც გადაეცემა:
// - name
// - price
// - quantity
// ობიექტს უნდა ჰქონდეს მეთოდები:
// 1. showProduct() — გამოიტანოს პროდუქტის სახელი, ფასი და რაოდენობა.
// 2. sell(amount) — შეამციროს რაოდენობა გაყიდული პროდუქტის მიხედვით. გაყიდვა შესრულდეს მხოლოდ მაშინ, თუ საკმარისი რაოდენობაა.
// 3. restock(amount) — დაამატოს პროდუქტის რაოდენობა.
// 4. getTotalValue() — დააბრუნოს პროდუქტის მთლიანი ღირებულება (price * quantity).
// დამატებითი პირობა:
// - შექმენი 3 პროდუქტი.
// - თითოეული შეინახე ცალკე ცვლადში.
// - ერთ პროდუქტზე გაყიდე 3 ერთეული, მეორეს დაამატე მარაგი.
// - ბოლოს გამოიტანე თითოეული პროდუქტის მთლიანი ღირებულება.

function createProduct(name, price, quantity) {
    return {
        name,
        price,
        quantity,

        showProduct() {
            return this.name+this.price+this.quantity
        },

        sell(amount) {
            if (this.quantity >= amount) {
                this.quantity -= amount
            }
        },

        restock(amount) {
            this.quantity += amount
        },

        getTotalValue() {
            return this.price * this.quantity
        }
    }
}

let product1 = createProduct("Phone", 1000, 10)
let product2 = createProduct("Laptop", 2000, 5)
let product3 = createProduct("Headphones", 200, 8)

// 6)შექმენი createAnimal Factory Function, რომელსაც გადაეცემა:
// - name
// - type
// - age
// მეთოდები:
// 1. showInfo() — გამოიტანოს ცხოველის ინფორმაცია.
// 2. makeSound() — გამოიტანოს "The animal makes a sound!".
// შექმენი 2 ცხოველი და შეინახე ცალკე ცვლადებში. გამოიძახე ორივე მეთოდი.

function createAnimal(name, type, age) {
    return {
        name,
        type,
        age,

        showInfo() {
            return this.name+this.type+this.age
        },

        makeSound() {
            return "The animal makes a sound!"
        }
    }
}

let animal1 = createAnimal("jhjio", "Dog", 3)
let animal2 = createAnimal("kjhgf", "Cat", 2)

// 7)შექმენი createBook Factory Function, რომელსაც გადაეცემა:
// - title
// - author
// - pages
// მეთოდები:
// 1. showBook() — გამოიტანოს წიგნის ინფორმაცია.
// 2. checkPages() — თუ გვერდების რაოდენობა 200-ზე მეტია, დააბრუნოს "Long Book", სხვა შემთხვევაში "Short Book".
// შექმენი 3 წიგნი და გამოიძახე მათი მეთოდები.

function createBook(title, author, pages) {
    return {
        title,
        author,
        pages,

        showBook() {
            return this.title+this.author+this.pages
        },

        checkPages() {
            if (this.pages > 200) {
                return "Long Book"
            } else {
                return "Short Book"
            }
        }
    }
}

let book1 = createBook("sdfghj", "asdfgh", 2345)
let book2 = createBook("dfghj", "sdfg", 2345)
let book3 = createBook("sdfgh", "Tsdfg", 234567880)

// 8)შექმენი createPlayer Factory Function, რომელსაც გადაეცემა:
// - name
// - score
// - level
// მეთოდები:
// 1. showInfo() — გამოიტანოს მოთამაშის ინფორმაცია.
// 2. addScore(points) — დაუმატოს მოთამაშეს ქულები.
// 3. levelUp() — გაზარდოს Level 1-ით.
// შექმენი 2 მოთამაშე და ორივეზე გამოიყენე მეთოდები.

function createPlayer(name, score, level) {
    return {
        name,
        score,
        level,

        showInfo() {
            return this.name+this.score+this.level
        },

        addScore(points) {
            this.score += points
        },

        levelUp() {
            this.level += 1
        }
    }
}

let player1 = createPlayer("dfghj", 234567, 345)
let player2 = createPlayer("sdfg", 345, 212345)

// 9)შექმენი createCar Factory Function, რომელსაც გადაეცემა:
// - brand
// - model
// - speed
// მეთოდები:
// 1. showInfo() — გამოიტანოს მანქანის ინფორმაცია.
// 2. accelerate(amount) — გაზარდოს სიჩქარე.
// 3. brake(amount) — შეამციროს სიჩქარე.
// შექმენი 3 მანქანა და თითოეულზე გამოიყენე სხვადასხვა მეთოდი.

function createCar(brand, model, speed) {
    return {
        brand,
        model,
        speed,

        showInfo() {
            return this.brand+this.model+this.speed
        },

        accelerate(amount) {
            this.speed += amount
        },

        brake(amount) {
            this.speed -= amount
        }
    }
}

let car1 = createCar("BMW", "M5", 1000)
let car2 = createCar("Mercedes", "C63", 1000)
let car3 = createCar("Audi", "RS7", 1000)

// 10)შექმენი createPhone Factory Function, რომელსაც გადაეცემა:
// - name
// - battery
// - price
// მეთოდები:
// 1. showInfo() — გამოიტანოს ტელეფონის ინფორმაცია.
// 2. charge(amount) — გაზარდოს ელემენტის პროცენტი.
// 3. usePhone(amount) — შეამციროს ელემენტის პროცენტი.
// შექმენი 2 ტელეფონი და შეამოწმე მეთოდების მუშაობა.

function createPhone(name, battery, price) {
    return {
        name,
        battery,
        price,

        showInfo() {
            return this.name+this.battery+this.price
        },

        charge(amount) {
            this.battery += amount
        },

        usePhone(amount) {
            this.battery -= amount
        }
    }
}

let phone11 = createPhone("dfsdfg", 3557, 2345678)
let phone22 = createPhone("asdfg", 2345,234567)