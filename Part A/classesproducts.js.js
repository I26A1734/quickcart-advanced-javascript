function Product(productname, price, category) {
    this.productname = productname
    this.price = price
    this.category = category
}

Product.prototype.displayProduct = function () {
    return this.productName + " " + this.price + " " + this.category;
}

let p1 = new Product("laptop", 5000, "electronics")
let p2 = new Product("Mobile", 20000, "electronics")
let p3 = new Product("shoes", 2500, "Fashion")


console.log(p1.displayProduct())
console.log(p2.displayProduct())
console.log(p3.displayProduct())


class ProductDeatils {
    constructor(name, price) {
        this.name = name
        this.price = price
    }
    getproductDetails() {
        return this.name + " " + this.price;
    }
}

class ElectronicsProduct extends ProductDeatils {
    constructor(name, price) {
        super(name, price)
    }

    warranty() {
        return "1 year warranty"
    }
}

class ClothingProduct extends ProductDeatils {
    constructor(name, price) {
        super(name, price);
    }
    size() {
        return "Medium size"
    }
}

let e1 = new ElectronicsProduct("Laptop", 5000);
let c1 = new ClothingProduct("shirt", 1505);

console.log(e1.getproductDetails())
console.log(e1.warranty());
console.log(c1.getproductDetails())
console.log(c1.size())


//task-3

let finalprice = (price, discount) => price - (price * discount / 100)
console.log(finalprice)

let namee = "Rahul"
let product = "Laptop"
let price = 500000

console.log(`Hello ${namee}, your order of ${product} is confirmed. total: ${price}.`)

let custome = {
    name: "rahul",
    email: "rahul@gmail.com",
    city: "Mumbai"
}

let { name: customename, email } = custome
console.log(customename, email)

function calculateTotal(...prices) {
    return prices.reduce((a, b) => a + b)

}

console.log(calculateTotal(1000, 2000, 3000))


let prod = { name: "Laptop", price: 50000 }
let newprod = { ...product, price: 45000 }

console.log(prod)
console.log(newprod)

