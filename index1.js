// Section 1 : Variable Operators 

// 1: Calculator -->
// console.log("1= Add")
// console.log("2= Subtract")
// console.log("3= Multiply")
// console.log("4= Divide")
// console.log("5= Remainder")
// let x = 1
// let y = 5
// let calculator = 6
// if (calculator == 1){
//     console.log(x+y)
// } else if (calculator == 2){
//     console.log(x-y)
// } else if (calculator == 3){
//     console.log(x*y)
// } else if (calculator == 4){
//     console.log(x/y)
// } else if (calculator == 5) {
//     console.log(x%y)
// } else {
//     console.log("Error Input")
// }


// 2:













// 3: Student Marks -->
// console.log("Name = Rahul")
// const Science = 96
// const English = 85
// const Math = 70
// console.log("Total Marks = ",Science + English + Math)
// console.log("Average = ",(Science + English + Math)/3)
// console.log("Percentage = ",(Science + English + Math)/3,("%"))


// 4: Shopping Bill -->
// let Product = 859
// let quantity = 3
// console.log("Total Price = ", Product*quantity)
// console.log("discount Ammount =", (Product*quantity)/10)
// console.log("Final Bill =",(Product * quantity)-(Product*quantity)/10)

// 5:Area Calculator -->
// let length = 12
// let width = 5
// console.log("Length = ",length)
// console.log("Width = ",width)
// console.log("Area of Triangle = ", length * width, "cm")
// console.log("----------------------------")
// console.log("Perimeter of Triangle = ", 2*(length+width))


// Section : 2  || Comparison & Logical Operators

// 6: Even Or Odd -->

// let Number = 57
// if (Number % 2 == 0){
//     console.log("Even Number")
// } else {
//     console.log("Odd Number")
// }


// 7: Positive , Negative Or Zero -->              

// let Number = 0

// if (Number >0){
//     console.log("Positive Number")
// } else if (Number < 0){
//     console.log("Negative Number")
// } else {
//     console.log("Zeroes")
// }


// 8: Greater Number -->

// let num1 = 3
// let num2 = 4

// console.log("1st Number = ",num1)
// console.log("2nd Number = ",num2)
// console.log(--------------------)
// if (num1 > num2 ){
//     console.log("Result : 1st Number is Greater")
// } else if (num2 > num1){
//     console.log("Result : 2nd Number is Greater")
// } else {
//     console.log("Result : Both are Equal")
// }


// 9: Largest of Three Numbers -->

// let num1 = 7
// let num2 = 7
// let num3 = 7

// console.log("1st Number",num1)
// console.log("2nd Number",num2)
// console.log("3rd Number",num3)
// console.log("---------------")

// if (num1 > num2 && num1 > num3){
//     console.log("1st Number is Greater")
// } else if (num2 > num1 && num2 > num3){
//     console.log("2nd Number is Greater")
// } else if (num3 > num2 && num3 > num1){
//     console.log("3rd Number is Greater")
// } else {
//     console.log("All Three are Equal")
// }


// 10: Voting Eligibility -->

// let PersonAge = 45

// console.log("Person's Age = ",PersonAge)
// if (PersonAge >= 18){
//     console.log("Eligible to Vote")
// } else {
//     console.log("Not Eligible to Vote")
// }


// 11: Driving Eligibility -->

// let age = 18
// let hasLicence = "no"

// console.log("Age = ",age)
// console.log("Valid Licence = ",hasLicence)
// console.log("-------------------------")

// if (age >= 18 && hasLicence === "yes"){
//     console.log("Eligible for Driving")
// } else {
//     console.log("Not Eligible for Driving")
// }


// 12: Number Range -->

// let num = 100

// console.log("Number = ",num)
// console.log("-------------")

// if (num >=10 && num <= 100){
//     console.log("Number is between 10 and 100")
// } else {
//     console.log("Not between 10 and 100")
// }


// Section : 3 if , else-if & Nested Condition

// 13: Student Grade -->
//  let studentPercentage = 101 
//  console.log("Student's Percentage = ",studentPercentage,"%")
//  console.log("-----------------------------------------")
//  if (studentPercentage >=90 && studentPercentage <= 100){
//     console.log("A Grade")
//  } else if (studentPercentage >= 80 && studentPercentage <= 89){
//     console.log("B Grade")
//  } else if (studentPercentage >= 70 && studentPercentage <= 79){
//     console.log("C Grade")
//  } else if (studentPercentage >= 60 && studentPercentage <= 69){
//     console.log("D Grade")
//  } else if (studentPercentage >= 40 && studentPercentage <= 59){
//     console.log("E Grade")
//  } else if (studentPercentage >=1 && studentPercentage <=40){
//     console.log("F Grade")
//  } else {
//     console.log("Invalid Percentages")
//  }


// 14: Student's Result -->
// let sub1Marks = 89
// let sub2Marks = 54
// let sub3Marks = 95
// console.log("Science = ",sub1Marks)
// console.log("English = ",sub2Marks)
// console.log("Math = ",sub3Marks)
// console.log("-----------------")
// if (sub1Marks >= 40 && sub2Marks >= 40 && sub3Marks >= 40)
//     if (sub1Marks + sub2Marks + sub3Marks){
//         const average = (sub1Marks + sub2Marks + sub3Marks)/3
//         console.log("Average = ",average)
//         if (average >= 75 ){
//             console.log("Result : Distinction")
//         } else if (average >= 60){
//             console.log("Result : First Division")
//         } else if (average >= 50){
//             console.log("Result : Second Division")
//         } else {
//             console.log("Pass")
//         }
// console.log("------------------------")       
//     console.log("Result : PASS")
// } 
// else {
//     console.log("Result : FAIL")
// }


// 15: Elictricity Bill
// let Units = 400
// console.log("Units = ",Units)
// console.log("---------------------")
// if (Units >= 0 && Units <= 100){
//     console.log("Final Bill = ",Units*5)
// } else if (Units >= 101 && Units <= 200){
//     console.log("final Bill = ",Units*7)
// } else {
//     console.log("Final Bill =",(100 * 5) + (100 * 7) + ((Units - 200) * 10))
// }


// 16: Simple Login
// let username = "admin"
// let password = "12345"
// console.log("----------------")
// if (username === "admin" && password == 12345){
//     console.log("Login Successful")
// } else {
//     console.log("Invalid Username or Password")
// }


// 17: Salary Bonus

// let Salary = 16000
// let yearsOfExperience = 11
// console.log("Original Salary = ",Salary)
// console.log("Experience = ",yearsOfExperience)
// console.log("----------------------")
// if (yearsOfExperience >= 10){
//     console.log("Bonus = ",Salary/5)
//     console.log("----------------------")
//     console.log("Final Salary = ",Salary + Salary/5)
// } else if (yearsOfExperience >= 5){
//     console.log("Bonus = ",Salary/10)
//     console.log("----------------------")
//     console.log("Final Salary = ",Salary + Salary/10)
// } else if (yearsOfExperience >= 2){
//     console.log("Bonus = ",Salary/20)
//     console.log("----------------------")
//     console.log("Final Salary = ",Salary + Salary/20)
// } else {
//     console.log("No Bonus")
// }


// 18: AGE CATEGORY -->

// let PersonAge = 58
// console.log("Person's Age =",PersonAge)
// console.log("---------------------------")
// if ( PersonAge >= 0 &&  PersonAge <= 12){
//     console.log("Child")
// } else if ( PersonAge >= 13 &&  PersonAge <= 19){
//     console.log("Teenager")
// } else if ( PersonAge >= 20 &&  PersonAge <= 59){
//     console.log("Adult")
// } else if ( PersonAge >= 60){
//     console.log("Senior Citizen")
// } else {
//     console.log("Invalid Values")
// }


// Section : 4  Switch Case
// 19: Day Of The Week-->

// const dayNumber = 5;
// console.log("Day number = ", dayNumber)
// console.log("-------------------------")
// console.log("1 = Monday")
// console.log("2 = Tuesday")
// console.log("3 = Wednesday")
// console.log("4 = Thursday")
// console.log("5 = Friday")
// console.log("6 = Saturday")
// console.log("7 = Sunday")
// console.log("-------------------------")
// switch (dayNumber) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid Day Number");
// }


// 20: Simple Calculator-->

// const firstNumber = 8
// const secondNumber = 5
// const Operators = "*"
// console.log("First Number = ", firstNumber)
// console.log("Second Number = ", secondNumber)
// console.log("Operators = ", Operators)
// console.log("--------------------------------")
// switch (Operators) {

//     case "+":
//         console.log("Result = ", firstNumber + secondNumber);
//         break;
//     case "-":
//         console.log("Result = ", firstNumber - secondNumber);
//         break;
//     case "*":
//         console.log("Result = ", firstNumber * secondNumber);
//         break;
//     case "/":
//         console.log("Result = ", firstNumber / secondNumber);
//         break;
//     case "%":
//         console.log("Result = ", firstNumber % secondNumber);
//         break;
//     default:
//         console.log("Invalid Operators");
// }


// 21: Month Name-->

// const monthNumber = 13
// switch (monthNumber) {
//     case 1:
//         console.log("January");
//         break;
//     case 2:
//         console.log("February");
//         break;
//     case 3:
//         console.log("March");
//         break;
//     case 4:
//         console.log("April");
//         break;
//     case 5:
//         console.log("May");
//         break;
//     case 6:
//         console.log("June");
//         break;
//     case 7:
//         console.log("July");
//         break;
//     case 8:
//         console.log("August");
//         break;
//     case 9:
//         console.log("September");
//         break;
//     case 10:
//         console.log("October");
//         break;
//     case 11:
//         console.log("November");
//         break;
//     case 12:
//         console.log("December");
//         break;
//     default:
//         console.log("Invalid Month");
// }

// 22: Menu Based Calculator-->

// const userChoice = 3
// const num1 = 45
// const num2 = 45
// console.log("1 : Addition");
// console.log("2 : Subtraction");
// console.log("3 : Multiplication");
// console.log("4 : Division");
// console.log("5 : Modulus");
// console.log("------------------------------");
// switch (userChoice){
//     case 1:
//         console.log("Result = ",num1+num2);
//         break;
//     case 2:
//         console.log("Result = ",num1-num2);
//         break;
//     case 3:
//         console.log("Result = ",num1*num2);
//         break;
//     case 4:
//         console.log("Result = ",num1/num2);
//         break;
//     case 5:
//         console.log("Result = ",num1%num2);
//         break;
//     default:
//         console.log("Error Choice");
// }


// 23: Traffic Signals-->

// const trafficSignalColours = "green"
// console.log("Traffic Signals colours = ",trafficSignalColours);
// console.log("--------------------------------------------------");
// switch (trafficSignalColours){
//     case "red":
//         console.log("STOP");
//         break;
//     case "yellow":
//         console.log("WAIT");
//         break;
//     case "green":
//         console.log("GO");
//         break;
//     default:
//         console.log("Invalid Signals");
// }


// Section : 5  Mixed Problems :
// 24: ATM Transactions-->

// const balance = 10000
// const withdrawlAmmount = 11000
// if (withdrawlAmmount > 0 && withdrawlAmmount <= balance){
//     console.log("Withdrawl Successful");
//     console.log("Remaining Balance = ₹",balance-withdrawlAmmount);
// } else {
//     console.log("Invalid Ammount");
// }


// 25: Movie Ticket System-->

// const Age = 66
// const numberOfTickets = 3
// console.log("Age = ",Age);
// console.log("Tickets = ",numberOfTickets);
// console.log("-----------------------------")
    
// if (Age < 12){
//     console.log("Total : ",numberOfTickets*100);
// } else if (Age >=12 && Age <= 59){
//     console.log("Total = ",numberOfTickets*200);
// } else {
//     console.log("Total = ",numberOfTickets*120);
// }


// 26: Restaurant Menu-->

// const Choice = 5
// const Quantity = 3
// console.log("1 : Burger");
// console.log("2 : Pizza");
// console.log("3 : Pasta");
// console.log("4 : Sandwich");
// console.log("--------------------");
// console.log("Choice :",Choice);
// console.log("Quantity : ",Quantity);
// console.log("--------------------");
// switch (Choice){
//     case 1:
//         console.log("Total : ₹",150*Quantity);
//         break;
//     case 2:
//         console.log("Total : ₹",250*Quantity);
//         break;
//     case 3:
//         console.log("Total : ₹",180*Quantity);
//         break;
//     case 4:
//         console.log("Total : ₹",120*Quantity);
//         break;
//     default:
//         console.log("Invalid Choice");
// }

// 27: Electricity Bill + Discount

// let units = 555;
// let originalBill;
// let discount = 0;

// if (units <= 100){
//     originalBill = units * 5;
// } else if (units <= 200){
//     originalBill = (100 * 5) + ((units - 100) * 7);
// } else {
//     originalBill = (100 * 5) + (100 * 7) + ((units - 200) * 10);
// }

// if (originalBill >= 2000){
//     discount = originalBill * 10 / 100;
// } 

// let FinalBill = originalBill - discount;

// console.log("Units: ", units);
// console.log("Original Bill: ₹", originalBill);
// console.log("Discount: ₹", discount);
// console.log("Final Bill: ₹", FinalBill);


// 28: Simple ATM Menu-->

// let Choice = 2
// let Balance = 2000
// let depositMoney = 5000
// let withdrawlMoney = 1000
// console.log("1 : Check Balance");
// console.log("2 : Deposit Money");
// console.log("3 : Withdrawl Money");
// console.log("4 : Exit");

// switch (Choice){
//     case 1:
//         console.log("Balance : ",Balance);
//         break;
//     case 2:
//         console.log("Money Deposited Successfully");
//         console.log("Current Balance : ",Balance + depositMoney);
//         break;
//     case 3:
//         if (withdrawlMoney <= Balance){
//             console.log("Withdrawn Money Successfull");
//             console.log("Current Balance : ",Balance - withdrawlMoney);
//         } else {
//             console.log("Invalid Ammount");
//         }
        
//         break;
//     case 4:
//         console.log("Good Bye!");
//         break;
//     default:
//         console.log("Invalid Choice");
// }


// Challenge Questions 
// 29: Number Classifications
// let num1 = 101
// console.log("Input : ",num1);

// if (num1 > 0){
//     console.log("Positive no.");
// } else if (num1 < 0){
//     console.log("Negative no.");
// }else {
//     console.log("zero ");
// }

// if (num1 % 2 == 0){
//     console.log("Even no.");
// } else {
//     console.log("Odd no.");
// }

// if (num1 > 100){
//     console.log("Greater than 100");
// } else if (num1 < 100){
//     console.log("Less Than 100");
// } else {
//     console.log("Equal to 100");
// }


// 30: Student Result System

// let studentName = "Rahul"
// let rollNumber = 12
// let mathMarks = 56
// let scienceMarks = 25
// let englishMarks = 89
// let percentage = (mathMarks + scienceMarks + englishMarks)/3
// console.log("--------------------------");
// console.log("STUDENT RESULT");
// console.log("--------------------------");
// console.log("Name : ",studentName);
// console.log("Roll No. : ",rollNumber);
// console.log("                      ");
// console.log("Math : ",mathMarks);
// console.log("Science : ",scienceMarks);
// console.log("English : ",englishMarks);
// console.log("                       ");
// console.log("Total : ",mathMarks + scienceMarks + englishMarks,"/300");
// console.log("Percentage : ",percentage);
// if (percentage >= 90 && percentage <= 100){
//     console.log("Grade : A");
//     console.log("Result : Pass",);
// }
// if (percentage >= 80 && percentage <= 89){
//     console.log("Grade : B");
//     console.log("Result : Pass",);
// }
// if (percentage >= 70 && percentage <= 79){
//     console.log("Grade : C");
//     console.log("Result : Pass",);
// }
// if (percentage >= 60 && percentage <= 69){
//     console.log("Grade : D");
//     console.log("Result : Pass",);
// }
// if (percentage >= 40 && percentage <= 59){
//     console.log("Grade : E");
//     console.log("Result : Pass",);
// }
// if (percentage < 40){
//     console.log("Grade : F");
//     console.log("Result : Fail",);
// }
// console.log("-------------------------");