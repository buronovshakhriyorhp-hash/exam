function tub(n) {
  if (n <= 1) return "false<1";
  if (n === 2) return true;
  if (n % 2 === 0) return "false = 2";
  for (let i = 3; i*i <= n; i += 2) {
    console.log(i)
    if (i %n === 1) {
      console.log(true) ;
    } else {
      console.log("else");
    }
  }
}
tub(23)
// let result = tub(23);
// console.log(result);
