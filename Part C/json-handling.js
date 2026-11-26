
var order = {
    orderId: 501,
    customer: "Rahul",
    amount: 5000,
    deliveryDate: undefined,
    discount: null,
    calculateTax: function () {
        return 500;
    }
};

var data = JSON.stringify(order);

console.log(data);

var result = JSON.parse(data);

console.log(result);
