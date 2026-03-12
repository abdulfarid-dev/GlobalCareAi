import express from "express";
import { loginAdmin } from "./admin.controller.js";
import { verifyAdmin } from "./auth.middleware.js";

const router = express.Router();


// -------------------------------------
// 1️⃣ Login route (PUBLIC)
// This route allows admin or cms user to login
// No authentication required here
// -------------------------------------
router.post("/login", loginAdmin);


// -------------------------------------
// 2️⃣ Logout route (PUBLIC)
// Clears the authentication cookie
// -------------------------------------
router.post("/logout", (req, res) => {

  // Remove JWT token from browser cookie
  res.clearCookie("adminToken");

  res.json({
    success: true,
    message: "Logged out successfully"
  });

});




// -------------------------------------
// 3️⃣ Protect all routes below this line
// verifyAdmin middleware will run first
// It checks:
// - token exists
// - token valid
// - attaches decoded user to req.admin
// -------------------------------------
router.use(verifyAdmin);


// -------------------------------------
// 4️⃣ Get current logged in admin/cms info
// Useful for frontend to know:
// - who is logged in
// - role (admin or cms)
// -------------------------------------
router.get("/me", (req, res) => {

  res.json({
    success: true,
    admin: req.admin
  });

});


// -------------------------------------
// 5️⃣ Export router
// -------------------------------------
export default router;






