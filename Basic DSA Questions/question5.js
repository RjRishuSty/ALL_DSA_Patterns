


// ! Count the number of vowels in a string.
// * 👉 Input: "hello world" → Output: 3


const handleCheckVowels = (str)=>{
    const vowels = ["a","e","i","o","u"];
    const count = 0;
    const arrofStr =str.split(" ").map((item)=>item.includes(vowels.map((i)=>i)))
    console.log(arrofStr);
}

console.log(handleCheckVowels("hello world"))