const mongoose = require("mongoose");
const Chat = require("./models/chat");

main()
  .then((res) => {
    console.log("Connection successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allChats = [
  {
    from: "leela",
    to: "neha",
    msg: "Hey, did you complete the assignment?",
    created_at: new Date(),
  },
  {
    from: "neha",
    to: "leela",
    msg: "Yes, I completed it yesterday.",
    created_at: new Date(),
  },
  {
    from: "rahul",
    to: "priya",
    msg: "Can you share the project notes?",
    created_at: new Date(),
  },
  {
    from: "priya",
    to: "rahul",
    msg: "Sure, I'll send them shortly.",
    created_at: new Date(),
  },
  {
    from: "arjun",
    to: "kiran",
    msg: "Did you check the latest updates?",
    created_at: new Date(),
  },
  {
    from: "kiran",
    to: "arjun",
    msg: "Yes, everything looks good.",
    created_at: new Date(),
  },
  {
    from: "meera",
    to: "ananya",
    msg: "Let's meet tomorrow to discuss the project.",
    created_at: new Date(),
  },
  {
    from: "ananya",
    to: "meera",
    msg: "Sounds good. What time works for you?",
    created_at: new Date(),
  },
  {
    from: "rohan",
    to: "varun",
    msg: "Please review the code before submitting.",
    created_at: new Date(),
  },
  {
    from: "varun",
    to: "rohan",
    msg: "Done! I have fixed the errors as well.",
    created_at: new Date(),
  },
];

Chat.insertMany(allChats);
