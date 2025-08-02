

// ! Check for Palindrome (String)
// * Determine if a string is a palindrome (reads the same forward and backward).
// * 👉 Input: "madam" → Output: true

const handlePalindrome=(str)=>{

    const isPalindrome = str.split("").reverse().join("")
    return isPalindrome == str;

}

console.log(handlePalindrome("apple"))