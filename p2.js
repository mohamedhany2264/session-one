let customerName = prompt("Enter Customer Name:");
let category = prompt("Enter Category (Electronics, Clothes, Food):");
let price = Number(prompt("Enter Product Price:"));
let quantity = Number(prompt("Enter Quantity:"));
let coupon = prompt("Enter Coupon Code:");
let payment = prompt("Enter Payment Method (Cash, Visa):");

let subtotal = price * quantity;

let categoryDiscount = 0;

if (category === "Electronics") {
    categoryDiscount = subtotal * 0.10;
}
else if (category === "Clothes") {
    categoryDiscount = subtotal * 0.20;
}
else if (category === "Food") {
    categoryDiscount = subtotal * 0.05;
}

let couponDiscount = 0;

if (coupon === "SAVE10") {
    couponDiscount = 10;
}

let paymentDiscount = 0;

if (payment === "Visa") {
    paymentDiscount = 20;
}

let finalPrice = subtotal - categoryDiscount - couponDiscount - paymentDiscount;

if (finalPrice < 0) {
    finalPrice = 0;
}

let vat = finalPrice * 0.14;

let total = finalPrice + vat;

alert(
"Customer: " + customerName +
"\nSubtotal: " + subtotal +
"\nCategory Discount: " + categoryDiscount +
"\nCoupon Discount: " + couponDiscount +
"\nPayment Discount: " + paymentDiscount +
"\nVAT: " + vat +
"\nTotal: " + total
);