

 export default  function getInitials(username){
    const words=username.trim().split(" ")
    if(words.length===1)  return words[0][0].toUpperCase()
        return words[0][0].toUpperCase()+words[1][0].toUpperCase()
   }

