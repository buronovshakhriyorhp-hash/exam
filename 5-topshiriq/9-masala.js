let user = {
  name: "Shakhriyor",
  age: 19,
  isActive: true,
  greet: function () {
    return (`salom, men ${this.name}, ${this.age} yoshdaman`)
  }
}
console.log(user.greet())