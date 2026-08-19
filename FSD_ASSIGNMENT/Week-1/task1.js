"use strict";
//basic datatypes
let studname = "Alice";
let age = 25;
let rollno = "42b7";
let ismember = true;
console.log("Data type of username is -->" + typeof studname);
console.log("Data type of userage is -->" + typeof age);
console.log("Data type of rollno is -->" + typeof rollno);
console.log("Data type of ismember is -->" + typeof ismember);
function displayDetails(name, age, rollno, active) {
    console.log(`user:${name}`);
    console.log(`Age:${age}`);
    console.log(`RegisterNo:${rollno}`);
    console.log(`Status:${active?"Active":"Inactive"}`);
}
displayDetails(studname, age, rollno, ismember);
