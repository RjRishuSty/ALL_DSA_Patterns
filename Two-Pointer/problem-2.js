//! Check if Array is a Palindrome
//* 👉 Check if the array (or string) reads the same forward and backward.

function handlePalindrome(input) {
  if (input.length < 0) return null;
 
  //! For NUMBER...........
  if (typeof input === "number") {
    input = input.toString().split("");
  }

  //! For STRING..............
  else if (typeof input === "string") {
    input = input.split("");
  }

   //! For ARRAY..........
 else if (!Array.isArray(input)) {
    return false;
  }

  let left = 0,
    right = input.length - 1;

  while (left < right) {
    if (input[left] !== input[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}

//! This variable or call the function for ARRAy............
const input ="maam";
console.log("Result", handlePalindrome(input));
