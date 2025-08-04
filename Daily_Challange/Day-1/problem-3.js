//! Find the Missing Number
//* Given an array containing n distinct numbers taken from 0 to n, find the missing number.

function handleFindMissing(arr){
    // n*(n+1)/2
    const n = arr.length;
    const totalSum = (n*(n+1))/2;
    const arrSum = arr.reduce((a,b)=>a+b,0);
    return totalSum -arrSum;
}

const arr = [0, 1, 3];
console.log("Result",handleFindMissing(arr));