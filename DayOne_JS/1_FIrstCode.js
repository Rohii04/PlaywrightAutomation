//Single line comment

/*
Multi line comment

1. JS is case sensitive language
2. JS is used for web development
3. JS can be used for both front-end and back-end development
4. JS is a high-level programming language
5. JS is a client-side scripting language
6. JS is a popular programming language

To declare variables in JavaScript, we can use keywords
-----------------------------------------------
1. var (older)

Moder JS
2. let (mutable data)
3. const (immutable data)


How to print anything in JavaScript
-----------------------------------------
console.log("Hello World");

*/

console.log("Hello World");

let num1 = 10;
console.log(typeof num1); //number
let num2 = -20;
console.log(typeof num2); //number
let num3 = 89.50;
console.log(typeof num3); //number

console.log(num1);
console.log(num2);
console.log(num3);

let age= 28;
console.log(typeof age); //number
age = true;
console.log(typeof age); 
age = "Jay";
console.log(typeof age); //string
let name = "Ravi";
console.log(typeof name); //string

console.log("-------boolean(true/false)-------");
let isActive = true;
console.log(typeof isActive); //boolean
console.log("Is student active? " + isActive);
let isEmployeed = false;
console.log(typeof isEmployeed); //boolean
console.log("Is student employeed? " + isEmployeed);

/* String is collection of Characters*/

let eyear = "2024";
let hardisk = "2 TB";

//API testing
let APIrequest = `{
  "name": "Apple MacBook Pro 16",
  "data": {
    "year": ${eyear},
    "price": 1849.99,
    "CPU model": "Intel Core i9",
    "Hard disk size": "${hardisk}"
  }
}`;

console.log(APIrequest);


console.log("-------undefined-------");
let city;
console.log(city); 
console.log(typeof city); //undefined


console.log("-------null-------");
let state = null;
console.log(state); 
console.log(typeof state); //object (this is a known bug in JavaScript, null is not an object)  


