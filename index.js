const express = require("express");
require("./database/db");
let MyModel = require("./model/usermodel");
const app = express();
const port = 3000;
app.use(express.json());

app.get("/api/users", async (req, res) => {
  //res.send("Fetching users....");
  try {
    let result = await MyModel.find();
    res.send(result);
  } catch (error) {}
});

app.post("/api/users", async (req, res) => {
  // res.send("Creating  a new user.....");
  try {
    let instance = new MyModel(req.body);
    let result = await instance.save();
    res.send("User created successfully");
  } catch (error) {
    res.send(error);
  }
});

app.put("/api/users/:userid", async (req, res) => {
  // res.send("Updating user....");
  try {
    let result = await MyModel.findByIdAndUpdate(req.params.userid, req.body);
    res.send("User updated successfully!");
  } catch (error) {
    res.send(error);
  }
});

app.delete("/api/users/:userid", async (req, res) => {
  // res.send("Deleting users...");
  try {
    let result = await MyModel.findByIdAndDelete(req.params.userid);
    res.send("User deleted successfully!");
  } catch (error) {
    res.send(error);
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
