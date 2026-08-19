namespace GovernmentID{
    const aadharLength=12;
    export function validateAadhar(id:string):boolean{
        if(id.length !== aadharLength){
            return false; 
        }        
        const isNumeric=/^\d+$/.test(id);
        return isNumeric;
    }

    export function validatePAN(pan:string):boolean{
        const panRegex=/[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        return panRegex.test(pan.toUpperCase());
    }

    export namespace Tax{
        export function calculateGST(amt:number):number{
            return amt*0.18;
        }
    }
} 

const myAadhar="123456789012";
const myPAN="ABCDE1234F";
console.log(`Is Aadhar Valid ? ${GovernmentID.validateAadhar(myAadhar)}`);
console.log(`Is PAN Valid ? ${GovernmentID.validatePAN(myPAN)}`);

const billAmt=1000;
const tax=GovernmentID.Tax.calculateGST(billAmt);
console.log(`GST on ${billAmt} is ${tax}`);