//program to decide if you are eligible to vote
let age = 20;
if (age >= 18 ){
    console.log("You are eligible to vote")
}
else {
    console.log("You arent eligible to vote")
}
// program that prints the scores of a Number
let score = 70;
if ( score >= 70 && score <= 100){
    console.log("A")
}
else if ( score >=  60 && score <= 69){
    console.log("B")
}
else if ( score >= 50 && score <= 59){
    console.log("C")
}
else{
    console.log("F")
}

// program that checks the max of two numbers
let num1 = 40;
let num2 = 30;
if ( num1 > num2){
    console.log("This is the max")
}
else {
    console.log("This is the min")
}

// program to check username and password
let userName = "admin"
let password = "1234"
if (userName === "admin" && password === "1234"){
    console.log("Login successful")
}
else {
    console.log("Login failed")
}

// print numbers from 1 to 20
for (let i =1 ; i <= 20 ; i++){
    console.log(i);
}

//print even numbers from 2 to 50
for ( let i = 2; i <= 50 ; i++){
    if (i % 2 === 0){
        console.log(i)
    }
}

// print odd number from 1 to 25
for (let i = 1; i <= 25 ; i++){
    if (i % 2 === 1){
        console.log(i)
    }
}

// program to print the multiplication table of 7
for (let i = 1; i <= 12 ; i++){
    console.log(`7 x ${i} = ${7 * i}`);
}
// program to run numbers from one to 20 using while loop
let i = 1;

while (i <= 20) {
    console.log(i);
    i++;
}


//program to write even numbers from 2 to 50
let j = 2;
while (j <= 50){
    console.log(j);
    j+= 2;
}
// sum of numbers from 1 to 100
let k = 1;
let sum = 0;

while (k <= 100) {
    sum += k;
    k++;
}

console.log("The sum is:", sum);
// multiplication of 8
let p = 1;
while ( p <= 12){
    console.log(`8 x ${p} = ${ 8 * p}`);
    p++;
}









