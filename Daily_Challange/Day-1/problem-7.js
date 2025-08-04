//  Two Pointer Technique
// Two Sum (Sorted Array)
// Given a sorted array and a target sum, return the indices of the two numbers that add up to the target.

function handleFindTarget(arr,target) {
    let l = 0, r = arr.length-1;
    while(l<r){
        let sum = arr[l]+arr[r];
        if(sum===target){
            return [l,r];
        }
        else if(sum > target){
            r--
        }
        else if(sum < target){
            l++;
        }
    }
    return [];
}

const arr = [2,7, 11, 15];
const target = 9;
console.log("Result",handleFindTarget(arr,target));
