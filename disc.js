let amount = Number(prompt("Enter Shopping Amount:"));
let discount, finalBill;

if (amount >= 5000) {
    discount = amount * 0.20;
}
else if (amount >= 3000) {
    discount = amount * 0.10;
}
else {
    discount = 0;
}

finalBill = amount - discount;

alert("Discount = Rs. " + discount + "\nFinal Bill = Rs. " + finalBill);