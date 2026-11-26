
let cart = [
    { id: 101, name: "Laptop", price: 50000, qty: 1, category: "Electronics" },
    { id: 102, name: "Mouse", price: 800, qty: 2, category: "Accessories" },
    { id: 103, name: "Keyboard", price: 1500, qty: 1, category: "Accessories" },
    { id: 104, name: "Monitor", price: 12000, qty: 1, category: "Electronics" },
    { id: 105, name: "Headphones", price: 2500, qty: 2, category: "Accessories" }
];

let a = cart.map(x => ({
    name: x.name,
    total: x.price * x.qty
}));

console.log("Product Total:", a);

let b = cart.filter(x => x.price > 2000);

console.log("Products above 2000:", b);

let c = cart.reduce((sum, x) => sum + (x.price * x.qty), 0);

console.log("Total Cart Value:", c);

cart.forEach(x => {
    console.log(x.name, x.category, x.qty);
});

let d = cart.filter(x => x.category === "Electronics")
    .reduce((sum, x) => sum + (x.price * x.qty), 0);

console.log("Electronics Total:", d);

