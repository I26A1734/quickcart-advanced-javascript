
function calculateDiscount(price, percentage) {
    return price - (price * percentage / 100);
}

function memoize(callback) {
    var cache = {};

    return function (price, percentage) {
        var key = price + "-" + percentage;

        if (cache[key] !== undefined) {
            console.log("From Cache");
            return cache[key];
        }

        console.log("Fresh Calculation");

        var result = callback(price, percentage);

        cache[key] = result;

        return result;
    };
}

var discount = memoize(calculateDiscount);

console.log(discount(1000, 10));
console.log(discount(2000, 20));
console.log(discount(1000, 10));
console.log(discount(2000, 20));
