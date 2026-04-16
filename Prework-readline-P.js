const input = require('readline-sync');
let name = input.question("Enter Your Name ?");
let age = input.questionInt("Enter Your age ?");
let contNum = input.questionInt("Enter Phone Number ?");
let address = input.question("Enter Your Address?");
let zcode = input.questionInt("Enter Your Zipcode?");
console.log("Person Details")
console.log("Name: " + name);
console.log("Age: " + age);
console.log("Contact Number: " + contNum);
console.log("Address: " + address);
console.log("Zipcode: " + zcode);