//! Problem 10: Find the second largest element in an array.
function handleSecLargest(arr) {
  //* Find the second largest element in an array.
  // TODO: Implement logic here............

  //! First Method............
  const uniqueArr = [...new Set(arr)];
  const sortArr = uniqueArr.sort((a, b) => b - a);
  return sortArr[1];
}

const arr = [22, 1, 44, 0, 99, 99];
console.log("Result", handleSecLargest(arr));
