//FUnctions,parameters,return types
function greet(name:string):string{
    return `Hello,${name}!`;
}
function getLocation(city:string="Bhimavaram"):string{
    return `Location:${city}`;
}
function sendAlert(phonenum:number,msg ? :string):void{
    console.log(`Sending SMS to ${phonenum}...`);
    if(msg){
        console.log(`Content:${msg}`);
    }
}
function calculateTotalScores(...scores:number[]):number{
    return scores.reduce((total,current)=>total+current,0);
}
console.log(greet("Typescript"));
console.log(greet("1"));
console.log(getLocation());
console.log(getLocation("Amalapuram"));
sendAlert(1234567890);
sendAlert(1234567890,"Journey starts now!");
const total=calculateTotalScores(10,20,30,40);
console.log(`Total score:${total}`);