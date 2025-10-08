//console.log("<><><><><><><><><><><><><><><><><>><><><><><>")
// write a program to check number is palindrome or not 

/*let a = 101

let temp = a
let rev=0;

while(temp!=0){
  
    rev = rev * 10 + temp%10;
    temp = Math.floor(temp / 10)
}
if(rev===a){
    console.log("Number is palindrome", rev,a);
}else{
    console.log("Number is not palindrome", rev, a);
    
}
*/
//_____________________________________________________________

// write a program to check the number is armstrong or not
/*
let num = 153

let temp = num

let count = 0

while(temp!=0){
    count++
    temp=Math.floor(temp/10)
}
console.log(count)

temp=num
let arst = 0
while(temp!=0){
    let last = temp%10
    arst+=Math.pow(last,count)
    temp=Math.floor(temp/10)
}
if(num==arst){
    console.log("Number is armstrong", num, arst);
}else{
    console.log("Number is not armstrong", num, arst);   
}
*/

//________________________________________________________

// Write a program to check number is prime or not

/*let num = 18
let count=0


for(let i=1; i<=num; i++){
    if(num%i===0){
        count++
    }
        
}
if(count === 2){
    console.log("Number is prime");
}
else{
    console.log("Number is not prime");
}
*/

//_________________________________________________________________

//Write a program to find factorial

/*
let num = 6

let fac = 1

while(num!=0){
    fac=fac*num
    num-- 
}
console.log("the factorial is", fac);
*/

//___________________________________________


//Find the largest digit
/*
let num = 738923
let max = 0
while(num!=0){
    let x = num%10
    if(max<x){
        max=x
    }
    num = Math.floor(num/10)
}

console.log("The max digit is ", max);
*/

//___________________________________________________

//reverse the string
/*
let str = "REKRAD"
let rev = ""

for(let i=str.length-1; i>=0; i--){
    rev = rev + str[i]
}
console.log(rev);
*/

//_________________________________________

//palindrome string
/*
let str = "asas"
let rev=""

for(let i=str.length-1;i>=0; i--)
{
    rev = rev + str[i]
}
if(rev==str){
    console.log("String is palindrome");
}else{
    console.log("String is not palindrome");
}
*/

//_______________________________________________

//count vowels
/*
let str = "aaeeiioouu"
let count=0
for(let i=0; i<str.length; i++){
    if(str[i]=='a' || str[i]=='e' || str.charAt(i)=='i' || str.charAt(i)=='o' || str.charAt(i)=='u'){
        count++
        console.log(str.charAt(i));
        
    }
}
console.log("The count of vowels", count);

*/

//_______________________________________________________

//print longest word
/*
let str = "I Love Java Programming but more than that i love PlaywrightAutomation"

let x = str.split(" ")
let max = ""
for(let i=0; i<x.length; i++)
{
    if(x[i].length>max.length){
        max=x[i]
    }
}
console.log(max)
*/