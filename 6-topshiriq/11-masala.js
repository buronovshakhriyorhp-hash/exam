function calculator(a, b, callback) {
  return callback(a,b)
}
let result = calculator(10, 24, qushish)
console.log(result)
function qushish(a, b) {
  return a+b
}
function ayrish(a, b) {
  return a-b
}
function kupaytirish(a, b) {
  return a*b
}
function bulish(a, b) {
  return a/b
}