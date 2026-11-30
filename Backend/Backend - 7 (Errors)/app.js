const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");

const checkToken = (req, res, next) => {
  let { token } = req.query;
  if (token === "giveaccess") {
    next();
  }
  throw new ExpressError(401, "Access Denied");
};

app.get("/api", checkToken, (req, res) => {
  res.send("data");
});

app.use((err, req, res, next) => {
  //   res.send(`${err.status} : ${err.message}`);

  let { status, message } = err;
  res.status(status).send(message);
});

app.get("/", (req, res) => {
  console.log("This is root");
  res.send("This is root");
});

app.listen("8080", () => {
  console.log(`server listening on port 8080`);
});
