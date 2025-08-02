//!  Problem 4: Find the average of elements in an array.
function handleAverage(arr) {
  //* Find the average of elements in an array.
  // TODO: Implement logic here............

  //  Formula Average=  Sum of all elements /Total number of elements

  //! First Method ................
  // const sumOfTotalNum = arr.reduce((a,b)=>a+b,0)
  // return sumOfTotalNum/arr.length;

  //! Second Method ...............
  let sumOfTotalNum = 0;
  for (let i = 0; i < arr.length; i++) {
    sumOfTotalNum += arr[i];
  }
  return sumOfTotalNum / arr.length;
}

const arr = [10, 20, 30, 40];
console.log("Result", handleAverage(arr));
