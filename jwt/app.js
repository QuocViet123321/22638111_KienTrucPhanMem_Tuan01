const express = require("express");
const jwt = require("jsonwebtoken");
const authMiddleware = require("./authMiddleware");

const app = express();
app.use(express.json());

const SECRET_KEY = "my_secret_key";

// FAKE USER
const user = {
  id: 1,
  email: "user@gmail.com",
  password: "123456",
  role: "STUDENT",
};

// LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email !== user.email || password !== user.password) {
    return res.status(401).json({ message: "Sai thông tin đăng nhập" });
  }

  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role,
    },
    SECRET_KEY,
    { expiresIn: "1h" },
  );

  res.json({
    message: "Login success",
    token,
  });
});

// API CẦN JWT
app.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Access granted",
    user: req.user,
  });
});

// START SERVER (LUÔN ĐỂ CUỐI)
app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
