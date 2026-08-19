"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Arrow Functions
function calculateTotalPrice(price, tax) {
    return price + (price * tax);
}
const calculateTotal = (price, tax) => {
    return price + (price * tax);
};
const getWelcomeMessage = (theatre) => `Welcome to ${theatre}Cinemas!`;
const ticketprice = 250;
const gstRate = 0.18;
const total1 = calculateTotalPrice(ticketprice, gstRate);
console.log(`Total(Traditional):${total1}`);
const total2 = calculateTotal(ticketprice, gstRate);
console.log(`Total(Arrow):${total2}`);
//# sourceMappingURL=task22.js.map