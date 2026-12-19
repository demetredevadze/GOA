// 9)შექმენი ობიექტი shop:
// - _name — "Tech Store"
// - _balance — 1000
// - _products — []
// მოთხოვნები:
// 1. addProduct(name, price, quantity) — დაამატებს პროდუქტს _products მასივში ობიექტის სახით. თითოეულ პროდუქტს უნდა ჰქონდეს name, price და quantity.
// 2. sellProduct(name, quantity) — მოძებნის პროდუქტს სახელით და გაყიდის მითითებულ რაოდენობას, თუ საკმარისი მარაგია.
// 3. გაყიდვისას მაღაზიის ბალანსი შესაბამისი თანხით გაზარდე.
// 4. showProducts() — გამოიტანს ყველა პროდუქტს და მათ მონაცემებს.
// 5. showBalance() — გამოიტანს მაღაზიის ბალანსს.
// დამატებითი პირობა: მეთოდებში გამოიყენე this._products და this._balance. პროდუქტების ძებნა და მათი მონაცემების შეცვლა თავად უნდა განახორციელო.


let shop = {
    _name: "Tech Store",
    _balance: 1000,
    _products: [],

    addProduct(name, price, quantity) {
        this._products.push({
            name: name, 
            price: price,
            quantity: quantity
        })
    },

    showProducts() {
        console.log(this._name)
        console.log(this._balance)
        console.log(this._products)
    },

    showBalance() {
        console.log(this._balance)
    }
}