function palindrome(str) {
  let cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");

  let reversed = cleaned.split("").reverse().join("");

  return cleaned === reversed;
}

console.log(palindrome("eye"));
console.log(palindrome("A man, a plan, a canal. Panama"));
console.log(palindrome("hello"));