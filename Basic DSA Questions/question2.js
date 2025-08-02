

// ! Find the Maximum Element in an Array
// * Given an array of integers, return the maximum value.

const handleFindMax=(arr)=>{

    let maxNum = arr[0];

    for(let i = 1; i < arr.length; i++){
        if(arr[i] > maxNum){
            console.log(`setp ${i+1}`,arr[i], maxNum)
            maxNum = arr[i];
        }
    }
    return maxNum;
}

console.log("result",handleFindMax([9,55,0,88,0,9999]));