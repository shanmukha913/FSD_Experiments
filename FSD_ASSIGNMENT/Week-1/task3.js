"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let subject = "Typescript:The beginning";
let starttime = 30;
let isUnderstand = true;
function getStatus(topic, time) {
    return `${topic}was a understand in ${time}`;
}
let topics = ["dataypes", "special types", "annotations"];
const result = getStatus(subject, starttime);
console.log(result);
console.log(`topics:${topics.join(",")}`);
console.log(`Is it understandable ? ${isUnderstand ? "Yes it is understandable" : "No"}`);
//# sourceMappingURL=task3.js.map