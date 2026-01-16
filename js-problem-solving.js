// Problem 1: Reverse a String
function reverseString(str) {
  let revsString = "";
  for (let i = str.length - 1; i >= 0; i--) {
    revsString = revsString + str[i];
  }
  return revsString;
}
console.log(reverseString("hello"));


//Problem 2: Count Vowels in a String
function countVowels(str) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    let char = str[i].toLowerCase();
    if (char == 'a' || char == 'e' || char == 'i' ||
      char == 'o' || char == 'u') {
      count = count + 1;
    }
  }
  return count;
}
console.log(countVowels("programming"));


//Problem 3: Check for Palindrome
function isPalindrome(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
  }

  if (str == reversed) {
    return true;
  } else {
    return false;
  }
}
console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));



//Problem 4: Find the Maximum Number
function findMaxNumber(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}
const numbers = [5, 1, 9, 3];
console.log(findMaxNumber(numbers));



//Problem 5: Remove Duplicates from an Array
function removeDuplicates(arr) {
  const uniqueArr = [];

  for (let i = 0; i < arr.length; i++) {
    if (!uniqueArr.includes(arr[i])) {
      uniqueArr.push(arr[i]);
    }
  }

  return uniqueArr;
}
const numbersWithDuplicates = [1, 2, 2, 3, 4, 4];
console.log(removeDuplicates(numbersWithDuplicates));



//Problem 6: Sum of All Numbers in an Array
function sumArray(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }

  return sum;
}
const nums = [1, 2, 3, 4];
console.log(sumArray(nums));



//Problem 7: Find Even Numbers in an Array
function findEvenNumbers(arr) {
  const even = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      even.push(arr[i]);
    }
  }
  return even;
}
const inputNumbers = [1, 2, 3, 4, 5, 6];
console.log(findEvenNumbers(inputNumbers));



//Problem 8: Capitalize First Letter of Each Word
function capitalizeWords(str) {
  const words = str.split(" ");
  const capitalizedWords = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    let capitalizedWord = word[0].toUpperCase() + word.slice(1);
    capitalizedWords.push(capitalizedWord);
  }
  return capitalizedWords.join(" ");
}
const sentence = "hello world";
console.log(capitalizeWords(sentence));



//Problem 9: Find the Factorial of a Number
function factorial(n) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result = result * i;
  }
  return result;
}
console.log(factorial(5));



//Problem 10: PingPong Challenge
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}
pingPong();

