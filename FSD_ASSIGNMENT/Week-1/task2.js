"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let flexibleValue = 10;
flexibleValue = "Now I am a string";
flexibleValue = true;
let Value = "Hello typescript";
if (typeof Value === "string") {
    console.log("Length of unknown string:" + Value.length);
}
function logNotification(msg) {
    console.log("ALERT:" + msg);
}
logNotification("Enivornment setup complete");
//# sourceMappingURL=task2.js.map