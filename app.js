// Import modules
const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const app = express();
app.use(express.urlencoded({ extended: true }));

// Use cookie parser
app.use(cookieParser());

// Configure session
app.use(
  session({
    secret: "mysupersecretkey",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 } // session lasts 1 minute
  })
);

// Home route
app.get("/", (req, res) => {
  if (req.session.username) {
    res.send(`
      <h2>Welcome back, ${req.session.username}!</h2>
      <a href="/logout">Logout</a>
    `);
  } else {
    res.send(`
      <h2>You are not logged in</h2>
      <form action="/login" method="POST">
        <input type="text" name="username" placeholder="Enter username" required />
        <button type="submit">Login</button>
      </form>
    `);
  }
});

// Login route
app.post("/login", (req, res) => {
  const username = req.body.username;

  // Create session
  req.session.username = username;

  // Create cookie
  res.cookie("userCookie", username, { maxAge: 60000 });

  res.send(`
    <h2>Login successful!</h2>
    <p>Session and Cookie created for: ${username}</p>
    <a href="/">Go to Home</a>
  `);
});

// View cookie
app.get("/cookie", (req, res) => {
  res.send("Your Cookie: " + JSON.stringify(req.cookies));
});

// Logout route
app.get("/logout", (req, res) => {
  res.clearCookie("userCookie"); // delete cookie
  req.session.destroy();          // destroy session

  res.send(`
    <h2>You are logged out</h2>
    <a href="/">Login Again</a>
  `);
});

// Server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});