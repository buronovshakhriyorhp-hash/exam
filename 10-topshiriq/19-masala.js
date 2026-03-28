function makeMultiplier(x) {
  return function(n){
    return n*x
  }
}
let result = makeMultiplier(12)(22)
console.log(result)