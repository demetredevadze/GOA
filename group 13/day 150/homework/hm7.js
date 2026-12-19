// 8)8)შექმენი ობიექტი car:
// - _brand — "Mercedes"
// - _fuel — 60
// - _fuelConsumption — 10
// - _distance — 0
// - _isRunning — false
// მოთხოვნები:
// 1. start() — ჩართავს ავტომობილს, თუ საწვავი აქვს.
// 2. drive(kilometers) — იმუშავებს მხოლოდ მაშინ, თუ ავტომობილი ჩართულია.
// 3. ყოველ 100 კილომეტრზე ავტომობილი 10 ლიტრ საწვავს მოიხმარს.
// 4. გავლილი მანძილი შეინახე _distance თვისებაში.
// 5. თუ საწვავი საკმარისი არ არის, ავტომობილი დარჩენილი საწვავის შესაბამისად იმოძრავებს და საწვავი 0-მდე შემცირდება.
// 6. stop() — გამორთავს ავტომობილს.
// 7. showInfo() — გამოიტანს ბრენდს, დარჩენილ საწვავს, გავლილ მანძილსა და ჩართულია თუ არა ავტომობილი.

let car = {
    _brand: "Mercedes",
    _fuel: 60,
    _fuelConsumption: 10,
    _distance: 0,
    _isRunning: false,

    start() {
        if (this._fuel > 0) {
            this._isRunning = true
        } else {
            console.log("აქ არ არის საწვავი")
        }
    },
    drive(kilometers){
        if (kilometers === 100){
            this._fuel -= 10
            this._distance += kilometers
            if(this._fuel === 0){
                console.log("საწვავი არ არის")
            }
        }
    },

    stop() {
        this._isRunning = false
    },

    showInfo() {
        console.log(this._brand)
        console.log(this._fuel)
        console.log(this._distance)
        console.log(this._isRunning)
    }
}