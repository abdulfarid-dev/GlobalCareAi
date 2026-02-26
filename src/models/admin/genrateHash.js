import bcrypt from "bcryptjs";

const newPassword = "faridkh9955"; // 👈 yaha apna new password likho

bcrypt.hash(newPassword, 10).then((hash) => {
  console.log("New Hashed Password:\n", hash);
  process.exit();
});