//_______________________________
/*

function sum(a, b){
    return a+b
}
console.log(sum(10,20));
 */

//___________________________________________
// sum of array

let arr = [10,20,40,34,97,43,21,43,56]
let sum = 0
//for(let i=0; i<arr.length; i++){
//    sum=sum+arr[i]
//}
//console.log(sum);

sum = arr.reduce((sum, ele)=> sum+ele, 0)
//console.log(sum);


console.log("Print even");
//let even = []

//for(let i=0; i<arr.length; i++){
//    if(arr[i]%2==0){
//        even.push(arr[i])
//    }
//}
//console.log(even);

//Ultimate logic

let even = arr.filter(s=> s%2==0)
console.log(even);





