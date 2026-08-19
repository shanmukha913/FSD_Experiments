"use strict";
var GovernmentID;
(function (GovernmentID) {
    const aadharLength = 12;
    function validateAadhar(id) {
        if (id.length !== aadharLength) {
            return false;
        }
        const isNumeric = /^\d+$/.test(id);
        return isNumeric;
    }
    GovernmentID.validateAadhar = validateAadhar;
    function validatePAN(pan) {
        const panRegex = /[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        return panRegex.test(pan.toUpperCase());
    }
    GovernmentID.validatePAN = validatePAN;
    let Tax;
    (function (Tax) {
        function calculateGST(amt) {
            return amt * 0.18;
        }
        Tax.calculateGST = calculateGST;
    })(Tax = GovernmentID.Tax || (GovernmentID.Tax = {}));
})(GovernmentID || (GovernmentID = {}));
const myAadhar = "123456789012";
const myPAN = "ABCDE1234F";
console.log(`Is Aadhar Valid ? ${GovernmentID.validateAadhar(myAadhar)}`);
console.log(`Is PAN Valid ? ${GovernmentID.validatePAN(myPAN)}`);
const billAmt = 1000;
const tax = GovernmentID.Tax.calculateGST(billAmt);
console.log(`GST on ${billAmt} is ${tax}`);
