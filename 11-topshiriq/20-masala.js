function fetchUser(id) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id: id, name: 'Ali' })
      } else {
        reject(new Error("Notug'ri ID"))
      }
    }, 1000);
  })
}
async function getUserData(userId) {
  try {
    console.log('Malumot yuklanmoqda...')
    let user = await fetchuser(userId)
    console.log(user)
  } catch (error) {
    console.error('xatoliklar yuz berdi:', error.message)
  }
}
fetchUser(4)
getUserData(5);
// getUserData(-1);