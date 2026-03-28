const person = { name: "Ali", age: 25, address: { city: "Toshkent", zip: "100000" } }
let { address } = person
let {city}=address
console.log(city)
let result = JSON.stringify(person)
let result1 = JSON.parse(result)
console.log(result1)
