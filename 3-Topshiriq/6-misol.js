
function nested(n) {
  let result = 0
  for (let i = 0; i < n.length; i++){
      for (let j = 0; j < i; i++){
        let result = [i,j]
      }
    return result
  }
}

