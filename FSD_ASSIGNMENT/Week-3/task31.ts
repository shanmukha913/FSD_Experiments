class FixedDeposit {
    public customerName: string;
    public principalAmount: number;
    public interestRate: number;
    public tenureYears: number;
    constructor(name: string, amt: number);
    constructor(name: string, amt: number, rate: number, yrs: number);
    constructor(
        name: string,
        amt: number,
        rate?: number,
        yrs?: number
    ) {
        this.customerName = name;
        this.principalAmount = amt;
        this.interestRate = rate ?? 6.5;
        this.tenureYears = yrs ?? 1; 
    }
    public calculateMaturity(): number {
        const interest =
            (this.principalAmount *
                this.interestRate *
                this.tenureYears) / 100;

        return this.principalAmount + interest;
    }
    public displayDetails(): void {
        console.log("--- FD Receipt ---");
        console.log(`Customer: ${this.customerName}`);
        console.log(`Principal: ₹${this.principalAmount}`);
        console.log(`Rate: ${this.interestRate}%`);
        console.log(`Tenure: ${this.tenureYears} year(s)`);
        console.log(
            `Maturity Amount: ₹${this.calculateMaturity()}`
        );
        console.log("-----------------\n");
    }
}

const standardFD = new FixedDeposit("SHANMUKHA", 50000);
const seniorCitizenFD = new FixedDeposit("PRIYA", 100000, 7.5, 3);

standardFD.displayDetails();
seniorCitizenFD.displayDetails();
seniorCitizenFD.principalAmount = 150000;
console.log(
    `Updated Maturity for PRIYA: ₹${seniorCitizenFD.calculateMaturity()}`
);