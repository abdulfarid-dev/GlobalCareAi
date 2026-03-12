// import jwt from "jsonwebtoken";
// import bcrypt from "bcryptjs";
// import Admin from "./admin.model.js"; 
// // Admin MongoDB model (admin + cms users stored here)

// export const loginAdmin = async (req, res) => {
//   try {

//     // -------------------------------
//     // 1️⃣ Get login data from request
//     // -------------------------------
//     const { email, password } = req.body;

//     // -------------------------------
//     // 2️⃣ Basic validation
//     // Ensures user sends email & password
//     // -------------------------------
//     if (!email || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "Email and password are required",
//       });
//     }

//     // -------------------------------
//     // 3️⃣ Find admin or cms user in MongoDB
//     // -------------------------------
//     const user = await Admin.findOne({ email });

//     if (!user) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid credentials",
//       });
//     }

//     // -------------------------------
//     // 4️⃣ Compare entered password with hashed password
//     // stored in MongoDB
//     // -------------------------------
//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid credentials",
//       });
//     }

//     // -------------------------------
//     // 5️⃣ Generate JWT token
//     // Token contains user id + role
//     // used for authentication later
//     // -------------------------------
//     const token = jwt.sign(
//       { id: user._id, role: user.role, email: user.email },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     // -------------------------------
//     // 6️⃣ Store token in secure cookie
//     // browser automatically sends it with requests
//     // -------------------------------
//     res.cookie("adminToken", token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "strict",
//       maxAge: 24 * 60 * 60 * 1000,
//     });

//     // -------------------------------
//     // 7️⃣ Send success response
//     // role is important for frontend permission
//     // -------------------------------
//     return res.status(200).json({
//       success: true,
//       message: "Login successful",
//       token,
//       role: user.role
//     });

//   } catch (error) {

//     // -------------------------------
//     // 8️⃣ Server error fallback
//     // -------------------------------
//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//     });

//   }
// };










import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Admin from "./admin.model.js";

/* =====================================================
ADMIN / CMS LOGIN CONTROLLER
Handles:
✔ Email & password validation
✔ MongoDB user lookup
✔ Password verification
✔ JWT token generation
✔ Secure cookie creation
===================================================== */

export const loginAdmin = async (req, res) => {
try {

/* ==============================
   1️⃣ Get login data
=============================== */
const { email, password } = req.body;

/* ==============================
   2️⃣ Validate request
=============================== */
if (!email || !password) {
  return res.status(400).json({
    success: false,
    message: "Email and password are required",
  });
}

/* ==============================
   3️⃣ Find user in database
=============================== */
const user = await Admin.findOne({ email });

if (!user) {
  return res.status(401).json({
    success: false,
    message: "Invalid email or password",
  });
}

/* ==============================
   4️⃣ Verify password
=============================== */
const isMatch = await bcrypt.compare(password, user.password);

if (!isMatch) {
  return res.status(401).json({
    success: false,
    message: "Invalid email or password",
  });
}

/* ==============================
   5️⃣ Generate JWT token
=============================== */
const token = jwt.sign(
  {
    id: user._id,
    role: user.role,
    email: user.email,
  },
  process.env.JWT_SECRET,
  {
    expiresIn: "1d",
  }
);

/* ==============================
   6️⃣ Store token in cookie
   Important for Vercel ↔ Render
=============================== */
res.cookie("adminToken", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "none",
  maxAge: 24 * 60 * 60 * 1000,
});

/* ==============================
   7️⃣ Send success response
=============================== */

return res.status(200).json({
  success: true,
  message: "Login successful",
  token: token,
  role: user.role
});

} catch (error) {

console.error("Admin login error:", error);

return res.status(500).json({
  success: false,
  message: "Server error",
});

}
};