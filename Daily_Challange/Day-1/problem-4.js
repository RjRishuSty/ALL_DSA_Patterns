//! Second Largest Element
//* Find the second largest element in an array.

function handleSecLargest(arr){
    if(arr.length<2)return null
    const unique = [...new Set(arr)];
    return unique.sort((a,b)=>b-a)[1]
}

const arr = [2,3,5,2,99];
console.log("Result",handleSecLargest(arr));