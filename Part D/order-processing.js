function validateOrder(cb) {
    setTimeout(function () {
        console.log("Order Validated");
        cb();
    }, 1000);
}

function processPayment(cb) {
    setTimeout(function () {
        console.log("Payment Completed");
        cb();
    }, 1000);
}

function sendConfirmation(cb) {
    setTimeout(function () {
        console.log("Confirmation Sent");
        cb();
    }, 1000);
}

validateOrder(function () {
    processPayment(function () {
        sendConfirmation(function () {
            console.log("Order Successful");
        });
    });
});

function validateOrderPromise() {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            console.log("Order Validated");
            resolve();
        }, 1000);
    });
}

function processPaymentPromise() {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            console.log("Payment Completed");
            resolve();
        }, 1000);
    });
}

function sendConfirmationPromise() {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            console.log("Confirmation Sent");
            resolve();
        }, 1000);
    });
}

validateOrderPromise()
    .then(function () {
        return processPaymentPromise();
    })
    .then(function () {
        return sendConfirmationPromise();
    })
    .then(function () {
        console.log("Order Successful");
    })
    .catch(function (err) {
        console.log("Error:", err);
    });


async function placeOrder() {
    try {
        await validateOrderPromise();
        await processPaymentPromise();
        await sendConfirmationPromise();

        console.log("Order Successful");
    }
    catch (err) {
        console.log("Order Failed:", err);
    }
}

placeOrder();


function productsAPI() {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            resolve("Products Loaded");
        }, 1000);
    });
}

function paymentAPI() {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            reject("Payment Service Failed");
        }, 1500);
    });
}

function deliveryAPI() {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            resolve("Delivery Loaded");
        }, 2000);
    });
}

Promise.all([
    productsAPI(),
    paymentAPI(),
    deliveryAPI()
])
    .then(function (a) {
        console.log("All:", a);
    })
    .catch(function (err) {
        console.log("All Error:", err);
    });


Promise.allSettled([
    productsAPI(),
    paymentAPI(),
    deliveryAPI()
])
    .then(function (a) {
        console.log("All Settled:", a);
    });

Promise.race([
    productsAPI(),
    paymentAPI(),
    deliveryAPI()
])
    .then(function (a) {
        console.log("Race:", a);
    })
    .catch(function (err) {
        console.log("Race Error:", err);
    });



Promise.any([
    productsAPI(),
    paymentAPI(),
    deliveryAPI()
])
    .then(function (a) {
        console.log("Any:", a);
    })
    .catch(function (err) {
        console.log("Any Error:", err);
    });
