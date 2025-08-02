

// ! Write a function that returns the sum of elements in a given array.
// * 👉 Input: [1, 2, 3, 4] → Output: 10

const handleSumofArray = (arr)=>{
    return arr.reduce((acc,ele)=> acc+ele,0)
}
console.log(handleSumofArray([23,33]));