const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  session({
    secret: "secretKey",
    resave: false,
    saveUninitialized: true,
  })
);


app.get("/", (req, res) => {
  res.send("Welcome to Student Exam Portal");
});

app.post("/login", (req, res) => {
  const { username, role } = req.body;

  if (!username || !role) {
    return res.send("Please provide username and role");
  }

  req.session.username = username;
  req.session.role = role;

  res.cookie("role", role);

  res.send(`Login successful as ${role}`);
});

app.get("/dashboard", (req, res) => {
  if (!req.session.username) {
    return res.send("Please login first");
  }

  res.send(
    `Welcome ${req.session.username}, you are logged in as ${req.session.role}`
  );
});

app.get("/admin", (req, res) => {
  if (!req.session.username) {
    return res.send("Please login first");
  }

  if (req.session.role !== "admin") {
    return res.send("Access denied: Admins only");
  }

  res.send("Welcome to Admin Panel");
});

app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.send("Error logging out");
    }

    res.clearCookie("role");
    res.send("Logout successful");
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log('Server started at http://localhost:3000');
});