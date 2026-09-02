//Section : 1 - Basics Loops

// Part A - For Loops

// 1. Print Numbers

for (let i = 1 ; i <= 10 ; i++){
    console.log(i);
}

// 2. Print Even Numbers

for (i = 1 ; i <= 20 ; i++){
    if (i%2 == 0){
        console.log(i);
    }
}

// 3. Print Odd Numbers:--

for (i = 1 ; i <= 20 ; i++){
    if (i%2 != 0){
        console.log(i);
    }
}

// 4. Reverse Counting :--

for (i = 10 ; i >= 1 ; i--){
    console.log(i);
}

// 5. Sum Of Numbers :--

let totalSums = 0
for (i = 1 ; i <= 10 ; i++){
    totalSums += i
}
console.log(totalSums);

// 6. Multiplication Table :--

let totalMultiplications = 1
for (i = 1 ; i <= 10 ; i++){
    totalMultiplications *= i
}
console.log(totalMultiplications);


// Part -- B - While Loop

// 7. Basics While Loop
let i = 1
while (i <= 10) {
    console.log(i);
    i++;
}

// 8. Sum of Even No. -->

let i = 1
let sum = 0
while (i <= 20){
    if (i%2 === 0) {
        sum += i
    }
    i++;
}
console.log("Sum of All Even No. =",sum);


// 9. Stop the loop using break :--
let i = 1
while (true){
    if (i == 6){
        break;
    }
    console.log(i);
    i++;   
}


// 10. Skip a number :--
let i = 1
while (i <= 10){
    if (i == 5){
         i++;
        continue;
    }
    console.log(i);
    i++;
}


// Section : 2 -- Functions

// 11. Function with a Parameter --

function greetUser(name){
    console.log("Hello ",name);
}
greetUser("Rahul")


// 12. Add Two number --

function numbers(num1,num2){
    console.log("Sum = ",num1+num2);
}
numbers(2,3)

// 13. Even or Odd functions --

function check(num1){
    if (num1%2 == 0){
        console.log("Even no.");
    }
    else
        console.log("odd No.");
}
check(97)

// 14. Square of a number --

function square(num1){
    console.log("Square =",num1 ** 2);
}
square(85)

// 15. Largest of two number --

function numbers(num1,num2){
    if (num1 > num2){
        console.log("Greater no. is :",num1);
    }
    else 
        console.log("Greater no. is :",num2);
}
numbers (10,7)

16. Calculate total price --

function CalculateTotal(price,quantity){
    console.log("Total Price :",price*quantity);
}
CalculateTotal (599,2)


// Section : 3 -- Functions with Loops --

// 17. Print numbers using a function :--

function printNumbers(n){
    for (i = 1 ; i <= n ; i++){
        console.log(i);
    }
}
printNumbers(5)

// 18. Multiplication Table Functions :--

function printTable(num){
    for (i = 1 ; i <= 10 ; i++){
        console.log(`${num} x ${i} = ${num * i}`);
    }
}
printTable(5)


// 19. Sum from 1 to N :--

function sumNumbers(n) {
    let sum = 0;
    

    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}
const result = sumNumbers(5);
console.log(result); 

