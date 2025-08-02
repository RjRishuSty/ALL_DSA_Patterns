 //! Problem 9: Remove all duplicates from an array.
function handleRemoveDuplicate(arr) {
 //* Remove all duplicates from an array.
 // TODO: Implement logic here...............
 //! First method.................
//  return arr.filter((item,index)=>arr.indexOf(item)===index);

//! Second method ...........
return [...new Set(arr)];
 
}

const arr  =  [3,2,1,4,2,3,5];
console.log("Result",handleRemoveDuplicate(arr));