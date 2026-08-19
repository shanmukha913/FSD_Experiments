//Arrow Functions
function calculateTotalPrice(price:number,tax:number):number{
    return price+(price*tax);
}
const calculateTotal=(price:number,tax:number):number=>{
    return price+(price*tax);
}
const getWelcomeMessage=(theatre:string):string=>`Welcome to ${theatre}Cinemas!`;
const ticketprice:number=250;
const gstRate:number=0.18;
const total1=calculateTotalPrice(ticketprice,gstRate);
console.log(`Total(Traditional):${total1}`);
const total2=calculateTotal(ticketprice,gstRate);
console.log(`Total(Arrow):${total2}`);