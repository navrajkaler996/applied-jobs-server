const express = require("express");
const { saveJob, getJobsByUser } = require("../controllers/jobController");
const auth = require("../middleware/auth");
const router = express.Router();

router.post("/save", auth, saveJob);
router.get("/by-user-id/:userId", auth, getJobsByUser);

module.exports = router;
