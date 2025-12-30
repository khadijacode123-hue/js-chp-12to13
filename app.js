var ch = prompt("Enter a character:");
var chCode = ch.charCodeAt(0);
if (chCode >= 48 && chCode <= 57) {
    document.write("<h2>Numbers</h2>");
}
else if (chCode >= 65 && chCode <= 90) {
    document.write("<h2>Uppercase Letter</h2>");
}
else if (chCode >= 97 && chCode <= 122) {
    document.write("<h2>Lowercase Letter</h2>");
}
else {
    document.write("<h2>Special Character</h2>");
}
// ==============>QUESTION NO 2<=================

var integer1 = prompt("Enter first integer:");
var integer2 = prompt("Enter second integer:");
if (integer1 > integer2) {
    document.write("<h2>" + integer1 + " is larger</h2>");
}
else if (integer2 > integer1) {
    document.write("<h2>" + integer2 + " is larger</h2>");
}

// ==============>QUESTION NO 3<=================

var num = prompt("Enter a number:");
if (num > 0) {
    document.write("<h2>" + num + " is a positive number</h2>");
}
else if (num > 0) {
    document.write("<h2>" + num + " is a negative number</h2>");
}
else {
    document.write("<h2>" + num + " is zero</h2>");
}
// ==============>QUESTION NO 4<=================

var words = prompt("Enter a single character:");
var result = false;
if (words === "a" || words === "e" || words === "i" || words === "o" || words === "u" || words === "A" || words === "E" || words === "I" || words === "O" || words === "U") {
    result = true;
}

result = false;
document.write(result);
// ==============>QUESTION NO 5<=================
var correctPassword = "mypassword123";
var userPassword = prompt("Enter your password:");
if (userPassword === "") {
    document.write("<h2>Please enter your password</h2>");
}
else if (userPassword === correctPassword) {
    document.write("<h2>Correct! The password you entered matches the original password</h2>");
}
else {
    document.write("<h2>Incorrect password</h2>");
}
// ==============>QUESTION NO 6<=================

var greeting = prompt("Enter the greeting:");

var hour = 13;
if (hour < 18) {
    greeting = "Good day";
}
else {
    greeting = "Good evening";
}
document.write("<h2>" + greeting + "</h2>");
// ==============>QUESTION NO 7<=================

var time = prompt("Enter time in 24-hour format (e.g., 1900 for 7 PM):");
if (time >= 0000 && time < 1200) {
    document.write("<h2>Good morning!</h2>");
}
else if (time >= 1200 && time < 1700) {
    document.write("<h2>Good afternoon!</h2>");
}
else if (time >= 1700 && time < 2100) {
    document.write("<h2>Good evening!</h2>");
}
else if (time >= 2100 && time <= 2359) {
    document.write("<h2>Good night!</h2>");
}
// =================END==================