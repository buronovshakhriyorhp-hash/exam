function fetchUser(id) {
  new Promise((res, rej) => {
    try {
      if (id <= 0) {
        throw new Error("Notug'ri ID")
      }
      if (id > 0) {
        setTimeout(() => {
          res({id,name:"Ali"})
        },1000)
      }
    } catch {
      rej("error")
    }
  })
}