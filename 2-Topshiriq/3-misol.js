function getDiscount(userType, price) {
  if (price < 0) {
    throw new Error("Narx manfiy bo'lishi mumkin emas");
  }
  let tekshirish = userType === "admin" ? 0.7 : userType === "member" ? 0.85 : userType === "guest" ? 0 : null; 

  let nulish = tekshirish ?? 0;
  return price * (nulish);
}
try {
  console.log("Admin narxi:", getDiscount("admin", 100));    // 70 
  console.log("Xato holati:", getDiscount("admin", -50));    // Error otadi
} catch (error) {
  console.error(error.message);
}
