const express = require("express");
const app = express();

app.use((req, res, next) => {
  console.log("Hi, I'm middleware");
  next();
});

app.use((req, res, next) => {
  console.log("Hi, I'm 2nd middleware");
  next();
});

// app.use((req, res, next) => {
//   req.responseTime = new Date(Date.now()).toString();
//   console.log(req.method, req.path, req.responseTime, req.hostname);
//   next();
// });

const checkToken = app.use("/api", (req, res, next) => {
  let { token } = req.query;
  if (token === "getaccess") {
    next();
  }
  res.send("Access denied");
});

app.get("/api", checkToken, (req, res) => {
  console.log("Data");
});

app.get("/", (req, res) => {
  res.send("Hi, I'm root");
});

app.listen("8080", () => {
  console.log(`server listening on port 8080`);
});
