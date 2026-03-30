let mevalar1 = ["apple", "banana", "apple", "cherry", "banana", "apple"]

function map(mevalar2) {
  let mevalarMap = new Map();
  for (let meva of mevalar2) {
    let count = mevalarMap.get(meva) ?? 0;
    mevalarMap.set(meva, count + 1);
  }
  return mevalarMap;
}
let result = map(mevalar1)
console.log(result)