function isEven(n) {
  if (n % 2 === 0) return true;
  else { return false };

}
let result = isEven(28)
console.log(result)
// -------expression------
let isEven2 = function (n) {
  if (n % 2 === 0) return true;
  else { return false };
}
let result2 = isEven(123)
console.log(result2)
// -------arrow--------
let isEven3 =(n)=> {
  if (n % 2 === 0) return true;
  else { return false };
}
let result3 = isEven(1233)
console.log(result3)