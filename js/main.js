// ======== First Question =======

// var userName = prompt("what's your name?");
// var age = prompt("how old are you?");

// var currentYear = new Date().getFullYear();
// var birthYear = currentYear - age;

// console.log( "Hello " + userName + " You are " + age +
//   " years old and you were born around " + birthYear);


// ======== Second Question =======
// var egp = Number(prompt("Enter amount in egp"));

// var usdRate = 47.22;
// var eurRate = 54.35;
// var gbpRate = 61.95;

// var usd = egp / usdRate;
// var eur = egp / eurRate;
// var gbp = egp / gbpRate;


// console.log(
//     egp + " EGP = $" + usd.toFixed(2) + 
//     " USD, €" + eur.toFixed(2) + " EUR, £" + 
//     gbp.toFixed(2) + " GBP");


// ======== Third Question =======

// var number = Number(prompt("enter an Integer"));

// if(number % 2 == 0){
//     console.log(number + " is and even number");
// } else{
//     console.log(number + " is an odd number");   
// }


// ======== 4th Question =======
//  var hour = 16;

//  if(hour < 12){
//     console.log("Good Morning");
//  } else if(hour < 18){
//     console.log("Good Afternoon");
//  } else{
//     console.log("Good Evening"); 
//  }

// ======== 5th Question =======
// var score1 = Number(prompt("enter the first subject score"));
// var score2 = Number(prompt("enter the second subject score"));
// var score3 = Number(prompt("enter the third subject score"));

// var average = (score1 + score2 + score3) / 3;
// var status = "fail";


// if (average >= 50){
//     status = "pass";
// }

// console.log(" average:" + average.toFixed(2) + " , status: " + status);


// ======== 6th Question =======
// var num1 = Number(prompt("enter the first number"));
// var num2 = Number(prompt("enter the second number"));
// var operator = prompt("enter an operator (+ , -, *, /):");

// var result;

// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         break;

//         case "-":
//         result = num1 - num2;
//         break;

//     case "*":
//         result = num1 * num2;
//         break;

//     case "/":
//         result = num1 / num2;
//         break;

//     default:
//         console.log("invalid operator");
// }

// if(result !== undefined){
//     console.log(num1 + " " + operator + num2 + " = " + result);
    
// }


// ======== 7th Question =======

// var num = Number(prompt("enter a number:"));

// for(var i = 1; i <= 10; i++){
//     var result = num * i;
//     console.log(num + " x " +  i + " = " + result); 
// }


// ======== 8th Question =======

// var output = " ";

// for(var i = 2; i<=10; i+=2){
//     output = output + i;
//     console.log(output); 
// }


// ======== 9th Question =======

// var factorial = 1;

// for(var i = 5; i>=1; i--){
//     factorial = factorial * i
//     console.log(factorial);
    
// }


// ======== 10th Question =======

// var n = 0;

// while (n * n <= 50) {
//   n++;
// }

// console.log(n);


// ======== 11th Question =======

// var num1 = Number(prompt("enter the first number"));
// var num2 = Number(prompt("enter the second number"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log(" after swapping: num1=" + num1 + " , num2=" + num2);


// ======== 12th Question =======

// var age = Number(prompt("How old are you?"));
// var ticketAnswer = prompt("do you have a ticket? (yes/no)");
// var hasTicket = ticketAnswer === "yes";

// var accessGranted = false;

// if(age >= 18 || hasTicket){
//     accessGranted = true;
    
// }

// console.log(" Access granted :" + accessGranted);


// ======== 13th Question =======

// var a = Number(prompt("enter the first number"));
// var b = Number(prompt("enter the second number"));
// var c = Number(prompt("enter the third number"));

// var largest;

// if(a >= b){
//     if (a >= c) {
//         largest = a;
//     } else {
//         largest = c;
//     }
// } else{
//     if (b >= c){
//         largest = b;
//     } else {
//         largest = c
//     }
// }

// console.log("largest number is: " + largest);


// ======== 14th Question =======
// var hours = Number(prompt("how many hours did you work?"));
// var rate = Number(prompt("what is your hourly rate?"));

// var regularPay;
// var overTimePay;

// if(hours > 40){
//     regularPay = 40 * rate;
//     overTimePay = (hours - 40) * (rate * 1.5);
// } else{
//     regularPay = hours * rate;
//     overTimePay = 0;
// }

// var totalPay = regularPay + overTimePay;

// console.log(
//     "regular $" + regularPay +
//      ", Overtime: $" + overTimePay +
//       ", Total: $" + totalPay
// );


// ======== 15th Question =======

// var weight = Number(prompt("Enter your weight in kg:"));
// var height = Number(prompt("Enter your height in meters:"));

// var bmi = weight / (height * height);
// var category;


// if(bmi > 18.5){
//     category = "underweight";
// } else if(bmi < 25){
//     category = "normal weight";
// } else if (bmi < 30){
//     category = "overWeight";
// }else{
//     category = "obese";
// }

// console.log("BMI: " + bmi.toFixed(2) + " - " + category);


// ======== 16th Question =======

// var amount = Number(prompt("Enter the purchase amount in dollars:"));

// var tax = amount * 0.10;
// var discount = 0;


// if (amount > 100){
//     discount = amount * 0.05;
// }

// var finalPrice = amount + tax - discount;

// console.log(
//   "Subtotal: $" + amount +
//   ", Tax: $" + tax +
//   ", Discount: $" + discount +
//   ", Final: $" + finalPrice
// );


// ======== 17th Question =======

// var currentBalance = 500;
// var operation = prompt("Choose an operation: 1 = Balance, 2 = Withdraw, 3 = Deposit");
// var amount;

// switch(operation) {
//     case "1" :
//         console.log("Your balance is: $" + currentBalance);
//         break;

//         case "2":
//              amount = Number(prompt("How much do you want to withdraw?"));
//               if (!Number.isFinite(amount) || amount <= 0) {
//       console.log("Enter a valid amount greater than zero.");
//     } else if (amount > currentBalance) {
//       console.log("Insufficient balance.");
//     } else {
//       currentBalance = currentBalance - amount;
//       console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//     }
//     break;

//     case "3":
//           case "3":
//     amount = Number(prompt("How much do you want to deposit?"));

//     if (!Number.isFinite(amount) || amount <= 0) {
//       console.log("Enter a valid amount greater than zero.");
//     } else {
//       currentBalance = currentBalance + amount;
//       console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//     }
//     break;

//      default:
//     console.log("Invalid operation.");
        
// }


// ======== 18th Question =======

// var outPut = "";
// for (var i =1; i <= 100; i++) {
//     var value;


// if( i % 3 === 0 && i % 5 === 0) {
//     value = "FizzBuzz";
// } else if( i % 3 === 0) {
//     value = "Fizz";
// } else if( i % 5 === 0){
//     value = "Buzz";
// } else {
//     value = i;
// }
//     outPut = outPut + value + " ";
// }

// console.log(outPut);



// ======== 19th Question =======

// var rows = Number(prompt("Enter the number of rows"))

// for(var row = 1; row <= rows; row++){
//     var stars = ""

//     for(var column = 1; column <= row; column++ ){
//         stars = stars + "*"
//     }

//     console.log(stars);  
// }

// ======== 20th Question =======

// var num = prompt("Enter a whole number using digits only:")
// var sum = 0

// for(var i = 0; i < num.length; i++){
//     var digit =Number(num[i]);
//     sum = sum + digit
// }

// console.log("sum of digits: " + sum);
















