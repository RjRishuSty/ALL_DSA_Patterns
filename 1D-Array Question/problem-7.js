//! Problem 7: Count the number of odd numbers in an array.
function handleCountOdd(arr) {
 //* Count the number of odd numbers in an array.
 // TODO: Implement logic here.................

 let count = 0;
 for(let i = 0; i<arr.length; i++){
    if(arr[i]%2 !== 0){
        count++;
    }
 }
 return count;
}

const arr = [1,3,4,2,5,6,0];
console.log("Result",handleCountOdd(arr));