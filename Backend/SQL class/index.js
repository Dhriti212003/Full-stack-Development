const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");

const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "delta_app",
});

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};

// let q = "insert into user (id, username, email, password) values ?";
// let data = [];

// connection.end();

// home page route
app.get("/", (req, res) => {
  let q = `select count(*) from user`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let count = result[0]["count(*)"];
      res.render("home.ejs", { count });
    });
  } catch (err) {
    console.log(err);
    res.send("some error in DB");
  }
});

// Show users route
app.get("/users", (req, res) => {
  try {
    let q = `select * from user`;
    connection.query(q, (err, users) => {
      if (err) throw err;
      res.render("showusers.ejs", { users });
    });
  } catch (err) {
    console.log(err);
    res.send("Issue in DB. Cannot fetch user details!");
  }
});

// Edit route
app.get("/user/:id/edit", (req, res) => {
  let id = req.params.id;
  let q = `select * from user where id=?`;
  try {
    connection.query(q, [id], (err, result) => {
      if (err) throw err;
      let user = result[0];
      res.render("edit.ejs", { user });
    });
  } catch (err) {
    console.log(err);
    res.send("Issue in DB. Cannot fetch user details!");
  }
});

// Update (DB) route
app.patch("/user/:id", (req, res) => {
  let { id } = req.params;
  let { password: formPass, username: newUsername } = req.body;

  let q = `SELECT * FROM user WHERE id = ?`;

  connection.query(q, [id], (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Database error");
    }

    if (result.length === 0) {
      return res.send("User not found");
    }

    let user = result[0];

    if (formPass !== user.password) {
      return res.send("Wrong password");
    }

    let q2 = `UPDATE user SET username = ? WHERE id = ?`;

    connection.query(q2, [newUsername, id], (err, result) => {
      if (err) {
        console.log(err);
        return res.send("Unable to update user");
      }

      res.redirect("/users");
    });
  });
});

// Add new user route
app.get("/user/new", (req, res) => {
  res.render("newuser.ejs");
});

app.post("/users/new", (req, res) => {
  try {
    let q = `insert into user (id,username,email,password) values(?, ?, ?, ?)`;
    let { id, username, email, password } = req.body;
    connection.query(q, [id, username, email, password], (err, result) => {
      if (err) throw err;
      console.log(result);
      res.redirect("/users");
    });
  } catch (err) {
    res.send(err);
  }
});

app.delete("/user/:id", (req, res) => {
  try {
    let { id } = req.params;
    let q = `delete from user where id=?`;

    connection.query(q, [id], (err, result) => {
      if (err) throw err;
      console.log(result);
      res.redirect("/users");
    });
  } catch (err) {
    res.send(err);
  }
});
app.listen("8080", () => {
  console.log(`Listening on port 8080`);
});
