let flexibleValue:any=10;
flexibleValue="Now I am a string";
flexibleValue=true;
let Value:unknown="Hello typescript";
if(typeof Value==="string"){
    console.log("Length of unknown string:"+Value.length);
}
function logNotification(msg:string):void{
    console.log("ALERT:"+msg);
}
logNotification("Enivornment setup complete");