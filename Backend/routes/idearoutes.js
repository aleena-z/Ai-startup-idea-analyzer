const express = require("express");
const router = express.Router();

const {
  createIdea,
  getIdeas
} = require("../controllers/ideaController");

router.post("/", createIdea);

router.get("/", getIdeas);

module.exports = router;
app.get("/test", (req, res) => {
  res.json({ message: "Backend working perfectly" });
});
app.post("/add-user", async (req, res) => {

//   const user = new User({
//     name: "Sharmeen",
//     email: "sharmeen@gmail.com"
//   });

  await user.save();

  res.send("User Saved");

});