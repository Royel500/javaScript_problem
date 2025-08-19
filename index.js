// ------maximum number------------
const numbers = [1,1,2,2,3,4,5,6,8,6,9,10,44,55,5];

function findMax (arry){
  let max = arry[0];
  for (let num of arry){
    if (num > max){
      max = num;
    }
  }
  return max;
}

console.log('max',findMax(numbers))

// ------evenNum---------
 function findEven (arry){
  let evenNum = [];
  for ( let num of arry){
    if(num % 2 === 0){
      evenNum.push(num)
    }
  }
  return evenNum;
 }

 console.log('evenNumber',findEven(numbers))
// ---------Sum--------
 function sumArry (arry){
  let sum = 0;
  for(let num of arry){
    sum += num ;
  }
  return sum;
 }

 console.log('sum',sumArry(numbers))

// Problem 5: Remove Duplicates from an Array
function removeDuplicates(arr) {
  let uniqueArr = [];
  for (let num of arr) {
    if (!uniqueArr.includes(num)) {
      uniqueArr.push(num);
    }
  }
  return uniqueArr;
}
console.log("Problem 5:", removeDuplicates(numbers)); 
// --------Revers ------------
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
console.log("Problem 1:", reverseString("hello")); // Output: "olleh"


// Pr Count Vowels in a String
function countVowels(str) {
  let vowels = "aeiouAEIOU";
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log("Problem 2:", countVowels("programming")); // Output: 3

// Check for Palindrome
function isPalindrome(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return str === reversed;
}
console.log("Problem 3:", isPalindrome("madam")); // true
console.log("Problem 3:", isPalindrome("hello")); // false



// Problem Capitalize First Letter of Each Word
function capitalizeWords(str) {
  let words = str.split(" ");
  let result = [];
  for (let word of words) {
    result.push(word[0].toUpperCase() + word.slice(1));
  }
  return result.join(" ");
}
console.log("Problem 8:", capitalizeWords("hello world")); 


// Problem Find the Factorial of a Number
function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log("Problem 9:", factorial(numbers));



