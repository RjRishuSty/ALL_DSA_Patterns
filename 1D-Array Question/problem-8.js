//! Problem 8: Reverse an array without using built-in reverse().
function handleReverse(arr) {
  //* Reverse an array without using built-in reverse().
  // TODO: Implement logic here.........
  //  return arr.reverse(); //! useing built-in function...........

  //! First Method ................
  //   let reverse = [];
  //   for(let i = arr.length-1; i>=0; i--){
  //     reverse.push(arr[i]);
  //   }
  //   return reverse;

  //! Second Method useing two pointer................
  let l = 0,
    r = arr.length - 1;

  while (l < r) {
    let temp = arr[l];
    arr[l] = arr[r];
    arr[r] = temp;
    l++;
    r--;
  }
  return arr;
}

const arr = [1, 2, 3];
console.log("Result", handleReverse(arr));
