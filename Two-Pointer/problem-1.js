//! Reverse an Array
//! 👉 Reverse the elements of an array in-place without using .reverse().

function handleReverse(arr){
    //! NOTE =  Two pointer always worked on sorted array.............
    if(arr.length <0)return null;
    // const sortArr = arr.sort((a,b)=>a-b); //* Here sort only..
    let left = 0, right=arr.length-1;
    while(left<right){
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
    return arr;
}

const arr = [0,1,2,3];
console.log("Result:-",handleReverse(arr));