function Car(brand, speed,amount) {
  this.brand = brand
  this.speed = speed
  this.amount =amount
  this.accelerate= function(){
    return speed = `tezligi = ${this.speed += this.amount}`
  }
}
// Car.accelerator(90)
let result = new Car("BMW", 20,90)
console.log(result.accelerate())
