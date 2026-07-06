console.log("Welcome to JS!");
console.log("Java is a programming language");
name="Vishal";
console.log(name);
let a =10;
console.log(a);
/*const product = {
    product  : "Straight kurti",
    rating : 4,
    offer :  25,
    price : 400,
};
console.log(product);

let b=20;
cond1 = a<b;
cond2 = a==b;
console.log("cond1 || cond2 = ",cond1 || cond2);

let age = 20;
if(age>=19){
    console.log("You are eligible");
}
  let num = prompt("Enter a number");
  console.log("num");
  if(num % 5== 0){
    console.log("Multiple of 5");
  }
    else{
        console.log("No");
    }
    
   // else if ccondition check
   let score = prompt("Enter the score");
   let grade;
   if (score >= 90 && score <=100){
    grade = "A";
   }
    else if(score>=70 && score <=89){
    grade = "B";
   }
  
   else if(score>=60 && score <=69){
    grade = "C";
   }
  
     else if(score>=50 && score <=59){
    grade = "D";
   }
  
    else  if (score>=0 && score <=49) { 
    grade = "E";
   }
   console.log("Your grade was : ", grade);
   
  
   //LOOPS//sum
   let sum = 0;
   for(let i = 0;i < 5; i++)
   {
    sum  = sum + i;
   }
   console.log("sum = ", sum); 
   
  //while loop
  let i=1;
  while(i <11) 
  {
    console.log("i", i);
    i++;
  
 //game 
 let gamenum = 55;
  let usernum =  prompt("Guess the game number");
 while(usernum !=gamenum){
   usernum = prompt("guess again");

 }
  console.log("Congrats! you guessed the right number");
  // string methods
 let string = "Rohini";
 let res = string.length;
 console.log("String length " , res);
 let res1 = string.toUpperCase();
 console.log(" New String  " , res1);
 let res2 = string.toLowerCase();
 console.log(" New String  ", res2);
 
let str1 = "hare";
let str2 = "Krishna";
let val = str1.concat(str2);
console.log("value is " , val);
console.log(str2.slice(2 ,6));
console.log(str2.replace("na", "hh"));
  let value = prompt("Enter full user name");
let p  = "@" + value;
console.log(p);

let marks = [ 88,98,55,33,29];
let sum = 0;
for ( let val of marks){
  sum+=val;
}
console.log("sum is ", sum);
let avg = sum / marks.length;
console.log(`avg marks of the class = ${avg}`);


// array methods
let companies = [" google", "uber", "zomato", "netflix" ]; 
companies.splice(2,1,"ola");
companies.push("myntra");
consoole.log(companies);

// Function
function  myprofile(msg){
  console.log(msg);
}
myprofile("I love JS",10);
// sum
function add(a,b){
  return a+b;
}
let sum = add (8,6);
console.log("sum is ", sum);

let newBtn = document.getElementById("Btn");
newBtn.innerText = "Click Me";

newBtn.style.color = "white";
newBtn.style.backgroundColor = "red";
document.querySelector("body").prepend(newBtn);
let para = document.querySelector("para"); 
*/
let modeBtn = document.querySelector("#mode");
let currMode = "Light";
modeBtn.addEventListener("click", () => {
  if(currMode === "Light"){
    currMode = "Dark";
    document.querySelector("body").style.backgroundColor = "black";
  }
  else{
    currMode = "Light";
    document.querySelector("body").style.backgroundColor = "white";
  }
console.log("Change mode button clicked");
})
