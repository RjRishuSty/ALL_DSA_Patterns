

// ! Write a function to reverse a string without using built-in reverse methods.
//* 👉 Input: "hello" → Output: "olleh"

const handleReverse = (str)=>{
    let reverseStr = "";
    for(let i = str.length-1; i >=0; i--){
       reverseStr +=str[i]
    }
    return reverseStr;
}


console.log(handleReverse("hello"))