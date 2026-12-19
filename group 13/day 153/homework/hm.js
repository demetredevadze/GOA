// 1)let student = {
//     _name: "Nika",
//     _surname: "Beridze",
//     _age: 17,
//     _grade: 85
// };


// მოთხოვნები:
// 1. შექმენი name getter და setter.
// 2. name setter-მა არ უნდა მიიღოს 2 სიმბოლოზე ნაკლები სახელი.
// 3. შექმენი age getter და setter.
// 4. ასაკი უნდა იყოს 6-დან 25 წლამდე. სხვა შემთხვევაში გამოიტანე "Invalid age!".
// 5. შექმენი fullName getter, რომელიც დააბრუნებს სახელსა და გვარს ერთად.
// 6. შექმენი isPassed getter, რომელიც შეამოწმებს, აქვს თუ არა მოსწავლეს 50 ან მეტი ქულა.\

let student = {
    _name: "Nika",
    _surname: "Beridze",
    _age: 17,
    _grade: 85,

    get name(){
        return this._name
    },
    set name(newName){
        // ver mivxvdi
    },
    get age(){
        return this._age
    },
    set age(newAge){
        if(newAge >= 6 && newAge <= 25){
            return "correct age!"
        }
        else{
            return  "Invalid age!"
        }
    },
    get fullName(){
        return this._name + this._surname
    }
}



// 2)let character = {
//     _name: "Shadow",
//     _health: 100,
//     _energy: 80,
//     _level: 1
// };


// მოთხოვნები:
// 1. name getter და setter — სახელი უნდა შეიცავდეს მინიმუმ 3 სიმბოლოს.
// 2. health getter და setter — ჯანმრთელობა უნდა იყოს 0-დან 100-მდე.
// 3. თუ health გახდება 0, პერსონაჟი მკვდრად უნდა ჩაითვალოს.
// 4. energy getter და setter — ენერგია უნდა იყოს 0-დან 100-მდე.
// 5. level getter — დააბრუნოს პერსონაჟის მიმდინარე დონე.
// 6. შექმენი status getter, რომელიც დააბრუნებს:
//    - "Alive" — თუ health მეტია 0-ზე.
//    - "Dead" — თუ health უდრის 0-ს.

let character = {
    _name: "Shadow",
    _health: 100,
    _energy: 80,
    _level: 1,
    get name(){
        return this._name
    },
    set name(newName){
        if (newName.length === 3){
             this._name= newName
        }
    },
    get health(){
        return this._health
    },
    set health(newName){
        if (newName > 0 ||  newName <= 100){
             this._name= newName
        }else if (newName = 0){
            return "player died"
        }
    },
    get energy(){
        return this._energy
    },
    set energy(newName){
        if (newName > 0 ||  newName <= 100){
             this._energy= newName
        }else if (newName = 0){
            return "energy died"
        }
    },
    get level(){
        return this._level
    },
    set status(newStatus){
        if(newStatus > 0 ){
            return "Alive"
        }else if (newStatus = 0){
            return "Dead"
        }
        this._health = newStatus
    }
}



// 3)შექმენი bankAccount ობიექტი:
// let bankAccount = {
//     _owner: "Giorgi",
//     _balance: 1500,
//     _accountNumber: "GE123456"
// };


// მოთხოვნები:
// 1. შექმენი owner getter და setter. მფლობელის სახელი არ უნდა იყოს ცარიელი.
// 2. შექმენი balance getter და setter. ბალანსი არ უნდა იყოს უარყოფითი.
// 3. შექმენი accountNumber getter.
// 4. შექმენი accountStatus getter:
//    - თუ ბალანსი 0-ზე მეტია — "Active".
//    - თუ ბალანსი 0-ის ტოლია — "Empty".
// 5. შექმენი isPremium getter, რომელიც შეამოწმებს, არის თუ არა ბალანსი 10 000-ზე მეტი.

let bankAccount = {
    _owner: "Giorgi",
    _balance: 1500,
    _accountNumber: "GE123456",

    get owner(){
        return this._owner
    },
    set owner(newOwner){
        if (this._owner.length === 0) {
            this._owner = newOwner 
        }
    },
    get balance(){
        return this._balance
    },
    set balance(newBalance){
        if(this._balance < 0){
            this._balance = newBalance
        }
    },
    get accountStatus(){
        if (this._balance > 0 ){
            return "Active"
        }else if (this._balance === 0 ){
            return "Empty"
        }
    },
    get isPremium(){
        if (this._balance === 10000){
            return "give me"
        }
    }
}



// 4)4)let employee = {
//     _firstName: "Nika",
//     _lastName: "Chikovani",
//     _salary: 2500,
//     _experience: 3,
//     _department: "Development"
// };


// მოთხოვნები:
// 1. შექმენი firstName და lastName getter/setter.
// 2. სახელისა და გვარის შეცვლისას შეამოწმე, რომ მნიშვნელობა ცარიელი არ იყოს.
// 3. შექმენი salary getter/setter. ხელფასი უნდა იყოს 500-ზე მეტი.
// 4. შექმენი experience getter/setter. გამოცდილება არ უნდა იყოს უარყოფითი.
// 5. შექმენი fullName getter, რომელიც დააბრუნებს თანამშრომლის სრულ სახელს.
// 6. შექმენი position getter:
//    - გამოცდილება 5 ან მეტია — "Senior".
//    - გამოცდილება 2-დან 4-მდეა — "Middle".
//    - სხვა შემთხვევაში — "Junior".
// 7. შექმენი annualSalary getter, რომელიც დააბრუნებს წლიურ ხელფასს.

let employee = {
    _firstName: "Nika",
    _lastName: "Chikovani",
    _salary: 2500,
    _experience: 3,
    _department: "Development",

    get firstName(){
        return this._firstName
    },
    set lastName(newName){
        if(this._firstName.length === 0){
            this._firstName = newName
        }
    },
    set salary(newSalary){
        if (this._salary < 500){
            return "stop"
        }else{
            this._salary = newSalary
        }
    } ,
    set experience(newExperience){
        if (this.experience < 0){
            return "try again"
        }else{
            this._experience = newExperience
        }
    },
    get fullName(){
        return this._firstName + this._lastName
    },
    get position(){
        if(this._experience = 5){
            return "Senior"
        }else if(this._experience > 2 <4){
            return "Middle"
        }else{
            return "Junior"
        }
    },
    get annualSalary(){
        return this._salary * 12
    }
}

// 5)let device = {
//     _brand: "Samsung",
//     _model: "S25",
//     _battery: 75,
//     _volume: 40,
//     _isOn: true,
//     _storage: 128
// };


// მოთხოვნები:
// 1. შექმენი brand და model getter/setter. მნიშვნელობები არ უნდა იყოს ცარიელი.
// 2. შექმენი battery getter/setter. ბატარეა უნდა იყოს 0-დან 100-მდე.
// 3. თუ ბატარეა გახდება 0, მოწყობილობა ავტომატურად უნდა გამოირთოს (_isOn = false).
// 4. შექმენი volume getter/setter. ხმა უნდა იყოს 0-დან 100-მდე.
// 5. თუ მოწყობილობა გამორთულია, volume-ის შეცვლა არ უნდა შეიძლებოდეს.
// 6. შექმენი storage getter/setter. მეხსიერება უნდა იყოს მინიმუმ 32 GB.
// 7. შექმენი deviceInfo getter, რომელიც დააბრუნებს ბრენდს, მოდელსა და ბატარეის პროცენტს.
// 8. შექმენი deviceStatus getter:
//    - თუ გამორთულია — "Device is OFF".
//    - თუ ბატარეა 10-ზე ნაკლებია — "Low Battery".
//    - სხვა შემთხვევაში — "Device is ON".

// დამატებითი მოთხოვნა ყველა დავალებისთვის:
// - ყველა _-ით დაწყებული property უნდა იყოს დაცული setter-ის საშუალებით.
// - ობიექტის მონაცემების შეცვლა უნდა ხდებოდეს setter-ით.
// - შედეგების შემოწმება მოახდინეთ console.log()-ით.
// - თითოეულ დავალებაში აუცილებლად გამოიძახეთ როგორც getter, ისე setter