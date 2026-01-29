[3,5,19,16,10,20]

const arr =[20,19,3,5,16,10]
let maxNum = arr[0];
let secMax=0;

for(let i = 1; i <=arr.length-1; i++){
if(arr[i]> maxNum){
    secMax = maxNum;
    maxNum= arr[i];
}
else if( arr[i]<maxNum && arr[i]> secMax){
    secMax=arr[i];
}
}

console.log("secMaxNumber",secMax);