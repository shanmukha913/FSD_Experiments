//basic datatypes
let studname:string="Alice";
let age:number=25;
let rollno:string="42b7";
let ismember:boolean=true;
console.log("Data type of username is -->"+typeof studname);
console.log("Data type of userage is -->"+typeof age);
console.log("Data type of rollno is -->"+typeof rollno);
console.log("Data type of ismember is -->"+typeof ismember);
function displayDetails(name:string,age:number,rollno:string,active:boolean):void{
    console.log(`user:${name}`);
    console.log(`Age:${age}`);
    console.log(`RegisterNo:${rollno}`);
    console.log(`Status:${active?"Active":"Inactive"}`);
}
displayDetails(studname,age,rollno,ismember);