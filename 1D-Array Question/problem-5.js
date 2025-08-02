//! Problem 5: Check if an array contains a specific element.
function handleFindTarget(arr, target) {
  //* Check if an array contains a specific element.
  // TODO: Implement logic here............
  //   return arr.filter((item)=>item === target); //* Return in array of value.

  //! Second Methods.............
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
     return true;
    }
  }
  return false;
}

const arr = [2, 42, 24, 21, 90];
console.log(handleFindTarget(arr, 0));
