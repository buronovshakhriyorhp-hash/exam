let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let result = arr.filter((n) => { return n % 2 === 1 }).map((x) => { return x ** 2 })
let res = result.reduce((acc, curr) => {
  acc = acc + curr
  return acc
},)
console.log(res)