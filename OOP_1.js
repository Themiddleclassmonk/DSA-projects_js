let prompt = require('prompt-sync')();

class cabService {
    constructor() {
        this.car_type = "",
            this.bill = this.km = 0.0
    }

    accept() {
        this.car_type = prompt("Is your car AC or NON_AC ?");
        this.km = Number(prompt("what distance did you travel ?"))
    }

    calculate() {
        if (this.car_type == "AC") {
            if (this.km <= 5) this.bill = 150;
            else {
                this.bill = 150 + (this.km - 5) * 10;
            }
        }
        else if (this.car_type == "NON_AC") {
            if (this.km <= 5) this.bill = 120;
            else {
                this.bill = 120 + (this.km - 5) * 8;
            }
        }
    }

    display() {
        console.log("cartype :" + this.car_type);
        console.log("km travelled:" + this.km);
        console.log("bill amount :" + this.bill);
    }
}

let obj = new cabService;

obj.accept();
obj.calculate();
obj.display();
