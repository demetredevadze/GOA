// შექმენით ობიექტი სადაც იქნება ორი proivacy მეთოდი მაინც,თქვენი დვალებაა სეტერების გამოყენებით შეცვალოთ ეს მნიშნველობები ახალი მნშვნელობებით და შემდეგ გეთერის დახმარებით გამოიტანოთ, დაგჭირდებათ ორი სეტერი და ორი გეთერი

let obj = {
    _name : "demetre",
    _surname : "devadze",

    set fullname(full){
        this._name = full
    },
    set fullname2(full2){
        this._surname = full2
    },
    get fullname3(){
        return this.fullname + this.fullname2
    }
}