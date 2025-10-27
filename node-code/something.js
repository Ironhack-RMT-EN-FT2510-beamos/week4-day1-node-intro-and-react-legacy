const someUser = {
  username: "bob",
  age: 34,
}

const someBook = {
  title: "Lord of the Rings",
  author: "Tolkien"
}

console.log("this is comming fro something.js", someUser)

// we need to EXPORT the data that we are accesing from another file
//2. JS will export this object from this file.
// export default [someUser, someBook]
export default {
  someUser,
  someBook
}
// export default someBook