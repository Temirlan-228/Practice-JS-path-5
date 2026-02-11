// 1.
var a = 5;
var b = 10;

var temp = a;
a = b;
b = temp;
console.log("1. a =", a, "b =", b);

// 2.
function isEven(num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log("2. 4 is even?", isEven(4));
console.log("2. 7 is even?", isEven(7));

// 3. 
function sumTo(n) {
  var sum = 0;
  for (var i = 1; i <= n; i++) {
    sum = sum + i;
  }
  return sum;
}
console.log("3. sumTo(5) =", sumTo(5));

// 4. 
function reverseString(str) {
  var arr = str.split('');
  var reversed = [];
  for (var i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
  }
  return reversed.join('');
}
console.log('4. reverseString("hello") =', reverseString("hello"));

// 5. 
function filterEven(arr) {
  var result = [];
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      result.push(arr[i]);
    }
  }
  return result;
}
console.log("5. filterEven([1,2,3,4]) =", filterEven([1,2,3,4]));

// 6. 
function celsiusToFahrenheit(c) {
  return c * 9 / 5 + 32;
}
function fahrenheitToCelsius(f) {
  return (f - 32) * 5 / 9;
}
console.log("6. 0°C =", celsiusToFahrenheit(0), "F");
console.log("6. 212°F =", fahrenheitToCelsius(212), "C");

// 7. 
function isPalindrome(str) {
  var clean = str.toLowerCase().split(' ').join('');
  var reversed = '';
  for (var i = clean.length - 1; i >= 0; i--) {
    reversed = reversed + clean[i];
  }
  if (clean === reversed) {
    return true;
  } else {
    return false;
  }
}
console.log('7. "Race car" →', isPalindrome("Race car"));
console.log('7. "Hello" →', isPalindrome("Hello"));

// 8. 
function sumArray(arr) {
  var sum = 0;
  for (var i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }
  return sum;
}
console.log("8. sumArray([1,2,3,4]) =", sumArray([1,2,3,4]));

// 9. 
function longestWord(words) {
  var longest = "";
  for (var i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }
  return longest;
}
console.log('9. longestWord(["apple","banana","kiwi"]) =', longestWord(["apple","banana","kiwi"]));

// 10. 
function countProps(obj) {
  var count = 0;
  for (var key in obj) {
    count = count + 1;
  }
  return count;
}
console.log('10. countProps({ a: 1, b: 2, c: 3 }) =', countProps({ a: 1, b: 2, c: 3 }));

// 11. 
function printTo(n) {
  var i = 1;
  while (i <= n) {
    console.log("11.", i);
    i = i + 1;
  }
}
printTo(5);

// 12. 
function manualFindIndex(arr, value) {
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      return i;
    }
  }
  return undefined;
}
console.log("12. manualFindIndex([1,2,3],2) =", manualFindIndex([1,2,3],2));
console.log("12. manualFindIndex([1,2,3],5) =", manualFindIndex([1,2,3],5));
