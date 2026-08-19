"use strict";
class FixedDeposit {
    customerName;
    principalAmount;
    interestRate;
    tenureYears;
    constructor(name, amt, rate, yrs) {
        this.customerName = name;
        this.principalAmount = amt;
        this.interestRate = rate ?? 6.5;
        this.tenureYears = yrs ?? 1;
    }
    calculateMaturity() {
        const interest = (this.principalAmount *
            this.interestRate *
            this.tenureYears) / 100;
        return this.principalAmount + interest;
    }
    displayDetails() {
        console.log("--- FD Receipt ---");
        console.log(`Customer: ${this.customerName}`);
        console.log(`Principal: ₹${this.principalAmount}`);
        console.log(`Rate: ${this.interestRate}%`);
        console.log(`Tenure: ${this.tenureYears} year(s)`);
        console.log(`Maturity Amount: ₹${this.calculateMaturity()}`);
        console.log("-----------------\n");
    }
}
const standardFD = new FixedDeposit("SHANMUKHA", 50000);
const seniorCitizenFD = new FixedDeposit("PRIYA", 100000, 7.5, 3);
standardFD.displayDetails();
seniorCitizenFD.displayDetails();
seniorCitizenFD.principalAmount = 150000;
console.log(`Updated Maturity for PRIYA: ₹${seniorCitizenFD.calculateMaturity()}`);
