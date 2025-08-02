//!  Problem 2: Return the maximum value in an array.

function handleMaxValue(arr) {
  //* Return the maximum value in an array.
  // TODO: Implement logic here.......

  //! First Method. use of array methods.....

  return Math.max(...arr);

  //! Second Method but its has error . the error is this logic modifies the orignal array .BAD PRATICE.............
//   let maxNum = arr[0];
//   for (let i = 0; i < arr.length; i++) {
//     if (maxNum < arr[i]) {
//       maxNum = arr[i];
//     } else {
//       arr[i] = maxNum;
//     }
//   }
//   return maxNum;

//! Third Method. its not change the orignal array. GOOD PRATICE...........
// let maxNum = arr[0] //assign first arr value.
// for(let i = 1; i<arr.length; i++){
//     if(maxNum < arr[i]){
//         maxNum = arr[i]
//     }
// }
// return maxNum;
}

const arr =[1, 2, 3, 2, 1];
console.log("Result", handleMaxValue(arr));
