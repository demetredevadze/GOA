// 7)შექმენი ობიექტი hero შემდეგი თვისებებით:
// - _name — "DragonSlayer"
// - _health — 100
// - _mana — 50
// - _attackPower — 30
// - _potions — 3
// მოთხოვნები:
// 1. attack() — გამოიტანს შეტევის შეტყობინებას და შეტევის ძალას.
// 2. castSpell() — გამოიყენებს 20 მანას. თუ მანა საკმარისი არ არის, გამოიტანე შესაბამისი შეტყობინება.
// 3. drinkPotion() — თუ წამლები დარჩენილია, ჯანმრთელობას 30-ით გაზრდის და წამლების რაოდენობას 1-ით შეამცირებს.
// 4. ჯანმრთელობა 100-ზე მეტი არ უნდა გახდეს.
// 5. showStatus() — გამოიტანს ყველა მიმდინარე მონაცემს.
// გამოიძახე მეთოდები სხვადასხვა თანმიმდევრობით და შეამოწმე, სწორად იცვლება თუ არა ობიექტის თვისებები.

let hero = {
    _name: "DragonSlayer",
    _health: 100,
    _mana: 50,
    _attackPower: 30,
    _potions: 3,

    attack() {
        console.log(this._name + this._attackPower)
    },

    castSpell() {
        if (this._mana -= 20) {
            console.log("მან დახარჯა 20 მანა")
        } else {
            console.log("აქ არ არის საკმარისი მანა")
        }
    },

    drinkPotion() {
        if (this._potions -= 1) {
            this._health += 30

            if (this._health > 100) {
                this._health -= this._health - 100 
            }
        } else {
            console.log("აღარ დარჩა წამალი")
        }
    },

    showStatus() {
        console.log(this._name)
        console.log(this._health)
        console.log(this._mana)
        console.log(this._attackPower)
        console.log(this._potions)
    }
}