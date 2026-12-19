// let player = {
//     _name: "Shadow",
//     _health: 100,
//     _energy: 80,
//     _level: 1,
//     _experience: 0,
//     _isAlive: true
// };


// მოთხოვნები:
// 1. შექმენი name getter, რომელიც აბრუნებს პერსონაჟის სახელს.
// 2. შექმენი name setter:
//    - სახელი უნდა შეიცავდეს მინიმუმ 3 სიმბოლოს.
//    - თუ პირობა სრულდება, შეცვალე _name.
//    - წინააღმდეგ შემთხვევაში გამოიტანე შეტყობინება: "Name must contain at least 3 characters!".
// 3. შექმენი health getter, რომელიც აბრუნებს პერსონაჟის ჯანმრთელობის რაოდენობას.
// 4. შექმენი health setter:
//    - ჯანმრთელობა უნდა იყოს 0-დან 100-ის ჩათვლით.
//    - თუ გადაცემული მნიშვნელობა ამ დიაპაზონშია, შეცვალე _health.
//    - თუ ჯანმრთელობა გახდება 0, _isAlive უნდა გახდეს false.
//    - თუ ჯანმრთელობა 0-ზე მეტია, _isAlive უნდა გახდეს true.
//    - არასწორი მნიშვნელობის შემთხვევაში გამოიტანე "Invalid health value!".
// 5. შექმენი energy getter და setter:
//    - ენერგია უნდა იყოს 0-დან 100-ის ჩათვლით.
//    - თუ ენერგია 0-ზე ნაკლებია ან 100-ზე მეტია, მნიშვნელობა არ შეცვალო და გამოიტანე შეცდომის შეტყობინება.
// 6. შექმენი experience setter:
//    - გამოცდილება არ შეიძლება იყოს უარყოფითი.
//    - თუ გამოცდილება 100-ს ან მეტს მიაღწევს, პერსონაჟის _level უნდა გაიზარდოს 1-ით და _experience-ს გამოაკლდეს 100.
//    - თუ გამოცდილება 200-ს მიაღწევს, დონე შესაბამისად ორჯერ უნდა გაიზარდოს.
// 7. შექმენი level getter, რომელიც აბრუნებს პერსონაჟის მიმდინარე დონეს.
// 8. შექმენი isAlive getter, რომელიც აბრუნებს პერსონაჟი ცოცხალია თუ არა.

let player = {
    _name: "Shadow",
    _health: 100,
    _energy: 80,
    _level: 1,
    _experience: 0,
    _isAlive: true,
    get name(){
        return this._name
    },
    set name(newname){
        if(typeof newname === "string" && newname.length === 3 ){
            this._name = newname
        }else{
            return "Name must contain at least 3 characters!"
        }
    },
    get health(){
        return this._health
    },
    set health(newHealth){
        if(newHealth > 0 && newHealth <= 100){
            this._health = newHealth
        }else if (newHealth = 0){
            this._isAlive = false
        }else if (newHealth > 0){
            this._isAlive = true
        }else{
            return "Invalid health value!"
        }
    },
    get energy (){
        return this._energy
    },
    set energy (newEnergy){
        if(newEnergy < 0 || newEnergy > 100){
            return "არასწორია"
        }else{
            this._energy = newEnergy
        }
    },
    set experience(newExperience){
        if(newExperience >= 100 ){
            this._level += 1
            this.experience -= 100
            this.experience = newExperience
        }else if (newExperience === 200){
            this._level += 2
            this.experience -= 200
            this.experience = newExperience
        }
    },
    get level(){
        return this._level
    },
    get isAlive(){
        return this._isAlive
    }
}