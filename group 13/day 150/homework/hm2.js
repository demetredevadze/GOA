// 2)შექმენი ობიექტი player შემდეგი თვისებებით:
// - _name — "Shadow"
// - _health — 100
// - _level — 5
// მოთხოვნები:
// 1. შექმენი showStats() მეთოდი, რომელიც გამოიტანს მოთამაშის ყველა მონაცემს.
// 2. შექმენი takeDamage() მეთოდი, რომელიც მოთამაშის ჯანმრთელობას 20-ით შეამცირებს.
// 3. ჯანმრთელობის შესაცვლელად გამოიყენე this._health.
// 4. გამოიძახე ორივე მეთოდი და შეამოწმე შედეგი.

let player = {
  _name: "Shadow",
  _health: 100,
  _level: 5,
  showStats(){
    console.log(this._name)
    console.log(this._health)
    console.log(this._level)
  },
  takeDamage(){
    this._health -= 20
  }
}

player.takeDamage()
player.showStats()
