//reverse String 

let str = "abc"

let rev = ""

for(let i=str.length-1; i>=0; i--){
    rev = rev+ str.charAt(i)
}
//console.log("Reverse String",rev);

//Second largest number in an array

let arr = [10, 25, 25, 30, 30,30]
let max = 0
let sortArr=[]
for(let i=0; i<arr.length; i++){

    if(arr[i]>max){
        max=arr[i]
    }

}
let temp = max
let secondLargest=0
for(let i=0;i<2; i++){
    
    let flag = true
    while(flag){
        for(let j=0; j<arr.length; j++){
            if(temp == arr[j]){
                flag=false
                secondLargest=temp
                break
            }
        }
        temp--
    }
}
console.log(secondLargest);
