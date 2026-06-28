const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 8000;

// middleWere
app.use(cors());
app.use(express.json())

app.get("/", (req, res) => {
  res.send("hello form user data");
});
const users = [
  { id: 1, name: "Abu Bakkar", email: "abubakkar@gamil.com" },
  { id: 2, name: "Abu Bakkar", email: "abubakkar@gamil.com" },
  { id: 3, name: "Abu Bakkar", email: "abubakkar@gamil.com" },
  { id: 4, name: "Abu Bakkar", email: "abubakkar@gamil.com" },
];
app.get("/users", (req, res) => {
  res.send(users);
});
app.post("/users", (req, res) => {
  console.log('data in the request:',req.body);
  const newUser =req.body;
  newUser.id=users.length + 1;
  users.push(newUser)
  res.send({success:true,data:newUser, message:"post added successfully!"});
});
app.get("/products", (req, res) => {
  res.send("products are jumping up");
});

app.listen(port, () => {
  console.log(`surver is running on port ${port}`);
});
