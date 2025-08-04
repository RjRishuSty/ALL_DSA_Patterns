// ! Transpose of a Matrix
//* Given a m x n matrix, return its transpose.

function handleMatrix(arr) {
  let result = [];
  let row = arr.length; //2
  let column = arr[0].length; //3
  for (let i = 0; i < column; i++) {
    let newRow = [];
    for (let j = 0; j < row; j++) {
      newRow.push(arr[j][i]);
      console.log("new",newRow)
    }
    result.push(newRow);
  }
  return result;
}

const arr = [
  [1, 2, 3],
  [4, 5, 6],
];
console.log("Result", handleMatrix(arr));
