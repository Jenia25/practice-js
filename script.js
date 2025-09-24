// Problem 1: Check if a number is positive, negative, or zero
let num1 = -5;
if (num1 > 0) {
    console.log("Positive");
} else if (num1 < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

//Problem 2: Check if the person is 
let age =18;
if (age >= 18){
    console.log("eligible to vote");
} else {
    console.log("not eligible to vote");
}

//problem 3: Celsius to Fahrenheit
let celsius = 25;
let fahrenheit = (celsius * 9/5) + 32;
console.log("Fahrenhite");


// Problem 4: Largest of three numbers
let a = 10, b = 25, c = 15;
let largest = Math.max(a, b, c);
console.log("Largest number:", largest);

// Problem 5: Smallest of four numbers
let x = 12, y = 5, z = 8, w = 20;
let smallest = Math.min(x, y, z, w);
console.log("Smallest number:", smallest);

// Problem 6: Check if a number is even or odd
let num3 = 7;
if (num3 % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

// Problem 7: Calculate the sum of first N natural numbers
let N = 10;
let sum = (N * (N + 1)) / 2;
console.log("Sum of first", N, "natural numbers:", sum);


// Problem 8: Factorial of a number
let factNum = 5;
let fact = 1;
for (let i = 1; i <= factNum; i++) {
    fact *= i;
}
console.log("Factorial of", factNum, "is", fact);

// Problem 9: Check the money for fix car
let money=10;
if (money = 10) {
    console.log("bus");
}
else if (money = 50) {
    console.log("rickshaw");
}

else if (money = 150) {
    console.log("private-car");
}

else {
    console.log("go to home");
}

//problem 10: summation of three number
let num4 = 5;
let num5 = 10;
let num6 = 7;
let sum = num4 + num5 + num6;
console.log("The sum of the three numbers is: " + sum);