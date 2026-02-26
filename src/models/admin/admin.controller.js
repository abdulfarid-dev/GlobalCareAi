import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// Move credentials to ENV in real production
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD; 
// hashed password stored in .env

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Basic validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 2️⃣ Email check
    if (email !== ADMIN_EMAIL) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // 3️⃣ Password check
    const isMatch = await bcrypt.compare(password, ADMIN_PASSWORD);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // 4️⃣ Create token using ENV secret
    const token = jwt.sign(
      { role: "admin", email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // 5️⃣ Secure cookie settings
    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true in production
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};









// import jwt from "jsonwebtoken";
// import bcrypt from "bcryptjs";
// // bcrypt.hash("admin123", 10).then(console.log);
// const ADMIN_EMAIL = "admin@alhind.com";
// const ADMIN_PASSWORD = "$2b$10$6pAzP9/htTJV6ueQb6sGp.6nUc2cIn6LcwHsLwMbDsuaAIYsRbh5y"; 
// // hashed version of "admin123"

// export const loginAdmin = async (req, res) => {
//   const { email, password } = req.body;

//   if (email !== ADMIN_EMAIL) {
//     return res.status(401).json({ message: "Invalid credentials" });
//   }

//   const isMatch = await bcrypt.compare(password, ADMIN_PASSWORD);
//   if (!isMatch) {
//     return res.status(401).json({ message: "Invalid credentials" });
//   }

//   const token = jwt.sign(
//     { role: "admin", email },
//     "SUPER_SECRET_KEY",
//     { expiresIn: "1d" }
//   );

//   res.cookie("adminToken", token, {
//     httpOnly: true,
//     secure: false,
//     sameSite: "lax",
//   });

//   res.json({ message: "Login successful" });
// };