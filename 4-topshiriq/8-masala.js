function greet(name, language) {
  if (language === "uz") return `salom, ${name}`;
  else if (language === "en") return `hello, ${name}`;
  else {
    return `Hi, ${name} `;
  }
}
let result = greet('Ali', "uza")
console.log(result)