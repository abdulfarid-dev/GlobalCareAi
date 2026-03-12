






import jwt from "jsonwebtoken";

export const verifyAdmin = (req, res, next) => {
  try {

    // -------------------------------
    // 1️⃣ Get token from cookies
    // -------------------------------
    const token = req.cookies?.adminToken;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      });
    }

    // -------------------------------
    // 2️⃣ Verify JWT token
    // -------------------------------
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // decoded contains:
    // {
    //   id: "...",
    //   role: "admin" or "cms",
    //   email: "..."
    // }

    // -------------------------------
    // 3️⃣ Attach user info to request
    // -------------------------------
    req.admin = decoded;

    next();

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });

  }
};





// import jwt from "jsonwebtoken";

// export const verifyAdmin = (req, res, next) => {
//   const token = req.cookies.adminToken;

//   if (!token) {
//     return res.status(401).json({ message: "Unauthorized" });
//   }

//   try {
//     const decoded = jwt.verify(token, "SUPER_SECRET_KEY");

//     if (decoded.role !== "admin") {
//       return res.status(403).json({ message: "Forbidden" });
//     }

//     next();
//   } catch (error) {
//     return res.status(401).json({ message: "Invalid token" });
//   }
// };