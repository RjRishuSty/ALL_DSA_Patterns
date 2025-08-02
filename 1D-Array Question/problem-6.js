//! Problem 6: Count the number of even numbers in an array.
function handleCountEven(arr) {
 //* Count the number of even numbers in an array.
 // TODO: Implement logic here................
 let count = 0;
 for(let i = 0; i<arr.length; i++){
    if(arr[i]%2 === 0){
        count++;
    }
 }
 return count;
}

const arr = [2,3,1,4,5,2,6];
console.log("Result",handleCountEven(arr))