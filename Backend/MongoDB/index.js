const mongoose = require("mongoose");

main()
  .then((res) => {
    console.log("Connection successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

const User = mongoose.model("User", userSchema);

User.insertMany([
  { name: "Tony", email: "tony@gmail.com", age: 21 },
  { name: "Tiny", email: "tiny@gmail.com", age: 23 },
  { name: "Mony", email: "mony@gmail.com", age: 23 },
]).then((res) => {
  console.log(res);
});

User.updateMany({ age: { $gt: 22 } }, { age: 24 })
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });


