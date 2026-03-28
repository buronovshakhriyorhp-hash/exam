function getDiscount(userType, price) {
 // let res = userType === 'admin' ? (price=price % 30) : userType === "member" ? price % 15 :
 //  userType === "guest"  ? 'chegirma yuq' : price
 //  return res
  if (userType === 'admin') {
    if (price < 0) {
      throw new Error = 'narx manfiy bulishi mumkin emas'
    }
    price=price*0.7
  } else if (userType === 'member') {
    price=price*0.85
  } else if (userType === 'guest') {
    console.log('chegirma yuq')
  }
  return price
}


let result = getDiscount('admin', 20)
console.log(result)