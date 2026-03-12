import bcrypt from "bcryptjs";

const password = "admin9955";
  // const password = "cms9955";


bcrypt.hash(password,10).then(hash=>{
console.log(hash);
});