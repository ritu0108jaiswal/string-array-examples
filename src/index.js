const array = [1, 0, 9, 8, 7, 3, 0, 0];
// Move zero forward
function moveZeroForward(nums) {
  let result = [];
  let zeroCount = 0;

  for (let num of nums) {
    if (num === 0) {
      zeroCount++;
    } else {
      result.push(num);
    }
  }
  for (let i = 0; i < zeroCount; i++) {
    result.push(0);
  }
  return result;
}
console.log("test", moveZeroForward(array));
// Reserse Str
const strArr = "My name is ritu";

function reverseString(array) {
  return array
    .split(" ")
    .map((word) => word.split("").reverse().join(""))
    .join(" ");
}

console.log("test 2:", reverseString(strArr));
// Capital str
function capsStr(array) {
  return array
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}
console.log("test 3:", capsStr(strArr));

// Array inside Array flaaten
const another_array = [1, 2, [3, 4], [2, [6, 7]]];

function flattenArray(array) {
  let result = [];

  for (let item of array) {
    if (Array.isArray(item)) {
      result = result.concat(flattenArray(item));
    } else {
      result.push(item);
    }
  }
  return result;
}
console.log("test 4:", flattenArray(another_array));

// SOrting Arrya
const users = [
  { name: "Ritu", age: 28 },
  { name: "Aman", age: 22 },
  { name: "Neha", age: 25 },
];

users.sort((a, b) => a.age - b.age);
console.log("Test 5:", users);

// Find Missing Num
const numValues = [1, 2, 4, 5];

function missingNum(nums) {
  const n = nums.length + 1;
  const total = (n * (n + 1)) / 2;
  const arraySum = nums.reduce((a, b) => a + b, 0);
  return total - arraySum;
}

console.log("Test 6:", missingNum(numValues));

// Find Repeated character

const arrName = "generation";

function countChar(array) {
  return array.split("").reduce((acc, char) => {
    acc[char] = (acc[char] || 0) + 1;
    return acc;
  }, {});
}
console.log("test 7:", countChar(arrName));
