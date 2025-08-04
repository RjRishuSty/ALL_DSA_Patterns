//! Check Anagram
//* Given two strings s1 and s2, check if they are anagrams of each other.

function handleCheckAnagrams(s1, s2) {
  if (!s1 || !s2 || s1.length !== s2.length) return false;

  let s1String = s1.split("").sort().join("");
  let s2String = s2.split("").sort().join("");
  return s1String == s2String;
}

const s1 = "race";
const s2 = "care";
console.log("Result", handleCheckAnagrams(s1, s2));
