import express from "express";
const app = express();

console.dir(app);

let port = 8080;

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});

// app.use((req, res) => {
//   console.log("new request incoming");
//   res.send("basic response");
// });

app.get("/", (req, res) => {
  res.send("I'm root");
});

// app.get("/apple", (req, res) => {
//   res.send("Its an apple path");
// });

// app.get("/orange", (req, res) => {
//   res.send("Its an orange path");
// });

// app.get("/{*splat}", (req, res) => {
//   res.send("This path does not exist");
// });

// app.post("/", (req, res) => {
//   res.send("You sent a post request to root");
// });

// app.get("/:username", (req, res) => {
//   console.log(req.params);
//   res.send("Params username");
// });

app.get("/:username/:id", (req, res) => {
  console.log(req.params);
  let { username, id } = req.params;
  res.send(`welcome to the page of @${username}`);
});

app.get("/search", (req, res) => {
  console.log(req.query);
  res.send("no result");
});
