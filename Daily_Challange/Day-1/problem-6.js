//! Search in a 2D Matrix
//* Each row is sorted, and the first integer of each row is greater than the last integer of the previous row. Search for a target value.
 
function handleTargetValue(arr,target){

    let result = false;
    for(let i = 0; i<arr.length; i++){
        for(let j = 0; j<arr[i].length; j++){
            if(arr[i][j] === target){
                result = true;
                return result;
                
            }
        }
    }
    // return result;

}

const arr =[
  [1, 3, 5],
  [7, 9, 11],
  [13, 15, 17]
]
const target = 9
console.log("Result",handleTargetValue(arr,target));