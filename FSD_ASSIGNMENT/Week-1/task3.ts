let subject:string="Typescript:The beginning";
let starttime:number=30;
let isUnderstand:boolean=true;
function getStatus(topic:string,time:number):string{
    return `${topic}was a understand in ${time}`;
}
let topics:string[]=["dataypes","special types","annotations"];
const result:string=getStatus(subject,starttime);
console.log(result);
console.log(`topics:${topics.join(",")}`);
console.log(`Is it understandable ? ${isUnderstand ? "Yes it is understandable":"No"}`);