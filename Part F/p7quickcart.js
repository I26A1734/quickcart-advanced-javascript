
class Product {
    constructor(id, name, price, qty) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.qty = qty;
    }
}

var products = [
    new Product(1, "Laptop", 50000, 1),
    new Product(2, "Mouse", 1000, 2),
    new Product(3, "Monitor", 15000, 1),
    new Product(4, "Keyboard", 2000, 1)
];

var { name, price, qty } = products[0];

var result = products.map((p) => {
    return {
        name: p.name,
        total: p.price * p.qty
    };
});

var bigProducts = products.filter((p) => p.price > 5000);

var total = products.reduce((sum, p) => {
    return sum + (p.price * p.qty);
}, 0);

var ids = new Set(products.map((p) => p.id));

var stock = new Map();

products.forEach((p) => {
    stock.set(p.name, p.qty);
});

var config = Object.freeze({
    customer: "Rahul",
    status: "Processing"
});

var order = {
    customer: config.customer,
    products: result,
    total: total,
    unique: ids.size
};

var json = JSON.stringify(order);

async function confirmOrder() {
    try {
        console.log("====== QUICKCART ORDER SUMMARY ======");
        console.log("Customer: Rahul");
        console.log("Products:");

        result.forEach((p) => {
            console.log(`${p.name} - ₹${p.total}`);
        });

        console.log(`Total Order Amount: ₹${total}`);
        console.log(`Unique Products: ${ids.size}`);
        console.log("Order Status: Processing...");

        await new Promise((resolve) => setTimeout(resolve, 1000));

        console.log("Order Status: Confirmed Successfully!");
        console.log("=====================================");

    } catch (err) {
        console.log("Order Failed");
    }
}

confirmOrder();
