//! Longest Common Prefix
//* Given an array of strings, find the longest common prefix among them.

function handleComman(s1, s2) {
  let comStr = [];
  const n = Math.min(s1.length, s2.length);
  for (let i = 0; i < n; i++) {
    if (s1[i] === s2[i]) {
      comStr.push(s1[i]);
    }
  }
  return comStr.join("");
}
function handleFindLongestPrefix(arr) {
  if (arr.length < 0) return null;
  let result = arr[0];
  for (let i = 1; i < arr.length; i++) {
    result = handleComman(result, arr[i]);
  }
  return result;
}

const arr = ["interspecies", "interstellar", "interstate"];
console.log("Result", handleFindLongestPrefix(arr));
