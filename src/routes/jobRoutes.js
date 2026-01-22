const express = require("express");
const { saveJob } = require("../controllers/jobController");
const router = express.Router();

router.post("/save", saveJob);

module.exports = router;
