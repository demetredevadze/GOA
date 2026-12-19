// 4)შექმენი ობიექტი character:
// - _name — "Knight"
// - _health — 100
// - _strength — 25
// - _level — 1
// - _experience — 0
// მოთხოვნები:
// 1. შექმენი attack() მეთოდი, რომელიც გამოიტანს ტექსტს, მაგალითად: "Knight attacks with 25 strength!".
// 2. შექმენი takeDamage(damage) მეთოდი, რომელიც ჯანმრთელობას შეამცირებს მითითებული ზიანის ოდენობით.
// 3. შექმენი gainExperience(points) მეთოდი, რომელიც გამოცდილებას გაზრდის.
// 4. თუ გამოცდილება 100 ან მეტს მიაღწევს, მოთამაშის დონე 1-ით გაზარდე და გამოცდილებას 100 გამოაკელი.
// 5. ყველა თვისებაზე წვდომისთვის და მნიშვნელობების შესაცვლელად გამოიყენე this.

let character = {
  _name: "Knight",
  _health: 100,
  _strength: 25,
  _level: 1,
  _experience: 0,

  attack() {
    console.log(this._name + " attacks with " + this._strength + " strength!")
  },

  takeDamage(damage) {
    this._health -= damage
  },

  gainExperience(points) {
    this._experience += points

    if (this._experience > 100) {
      this._level += 1
      this._experience -= 100
    }
  }
}