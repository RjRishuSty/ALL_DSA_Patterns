// Move Zeroes to End
// Move all zeroes in the array to the end while maintaining the relative order of non-zero elements.

function handleMoveZeroEnd(arr) {
  let notZero = 0;
  for(let i = 0; i<arr.length; i++){
    if(arr[i]!==0){
        arr[notZero] = arr[i]
        notZero++;
    }
  }

  for(let i = notZero; i<arr.length; i++){
    arr[i] = 0;
  }
  return arr

}

const arr = [0, 1, 0, 3, 12];
console.log("Result", handleMoveZeroEnd(arr));
