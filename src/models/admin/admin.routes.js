
import express from "express";
import { loginAdmin } from "./admin.controller.js";
import { verifyAdmin } from "./auth.middleware.js";

const router = express.Router();

router.post("/login", loginAdmin);

// ADDED: Logout route to clear cookie (important for proper session destroy)
router.post("/logout", (req, res) => {
  res.clearCookie("adminToken"); // ADDED: remove token from browser
  res.json({ success: true, message: "Logged out successfully" });
});

// ADDED: Protect future admin routes easily
router.use(verifyAdmin); 
// ADDED: Anything below this line automatically requires admin authentication

router.get("/me", (req, res) => {
  res.json({
    success: true,
    admin: req.admin, // ADDED: send decoded admin info
  });
});

// Example protected route structure
// ADDED: All admin protected routes should come below router.use(verifyAdmin)
// router.get("/enquiries", getAllEnquiries);
// router.get("/doctors", getAllDoctors);

export default router;













// import express from "express";
// import { loginAdmin } from "./admin.controller.js";
// import { verifyAdmin } from "./auth.middleware.js";

// const router = express.Router();

// router.post("/login", loginAdmin);

// router.get("/me", verifyAdmin, (req, res) => {
//   res.json({ message: "Authenticated" });
// });




// export default router;