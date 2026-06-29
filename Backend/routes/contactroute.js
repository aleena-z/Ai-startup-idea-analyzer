const express = require("express");
const router = express.Router();

const {
  createContact,
  getContact,
  updateContact,
  deleteContact
} = require("../controllers/contactController");

router.post("/contact", createContact);
router.get("/contact/:email", getContact);
router.put("/contact/:email", updateContact);
router.delete("/contact/:email", deleteContact);

module.exports = router;