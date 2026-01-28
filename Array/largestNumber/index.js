// Find the largest / smallest element in an array.
[3, 5, 1, 8, 2]
// Expected Output: 8

const arr = [3, 5, 1, 8, 2]
//choose first number as a hiighest number if you found greater than this number then consider that nuumber as hightest number

let maxNum=arr[0];

for(let i = 1; i<arr.length; i++){
    console.log("value of i",arr[i]);
    if(arr[i]>maxNum){
    maxNum=arr[i];
    console.log("inside if",maxNum);
    }
}
console.log(maxNum);