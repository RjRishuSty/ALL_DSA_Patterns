//!  Problem 3: Return the minimum value in an array.
function handleMinValue(arr) {
  //* Return the minimum value in an array.
  // TODO: Implement logic here...........

  //! First Method. Use of Math.min and spread Operater.......
  //  return Math.min(...arr);
  //! Second Method ..........
  let minNum = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (minNum > arr[i]) {
      minNum = arr[i];
    }
  }
  return minNum;
}

const arr = [1, 2, 3, 4, 5, 0];
console.log("Result", handleMinValue(arr));
