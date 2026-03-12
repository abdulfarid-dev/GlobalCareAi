import jwt from "jsonwebtoken";

export const verifyAdmin = (req, res, next) => {
  try {

    // 1️⃣ Token from cookies
    let token = req.cookies?.adminToken;

    // 2️⃣ Token from Authorization header (fallback)
    if (!token && req.headers.authorization) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      });
    }

    // 3️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4️⃣ Attach user info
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