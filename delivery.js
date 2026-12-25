// delivery.js - calculates the delivery fee.
// Rules: Free delivery for members or orders of 50 GEL or more.
// Otherwise, delivery costs 3 GEL + 0.5 GEL per kilometer.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const pricePerKm = 0.5;
let deliveryFee = baseFee + pricePerKm * distanceKm;

// decision
let deliveryStatus;

if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
    deliveryStatus = "Free delivery";
} else {
    deliveryStatus = "Paid delivery";
}

// result
console.log(`${deliveryStatus}: The delivery fee for your ${orderTotal} GEL order is ${deliveryFee} GEL.`);