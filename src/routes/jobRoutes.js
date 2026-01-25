const express = require("express");
const { saveJob } = require("../controllers/jobController");
const auth = require("../middleware/auth");
const router = express.Router();

router.post("/save", auth, saveJob);

module.exports = router;
