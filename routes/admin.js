const router = require("express").Router();
const admin = require("../controllers/adminController");

router.get("/counts", admin.counts);
router.get("/doctors", admin.doctors);
router.get("/patients", admin.patients);

module.exports = router;
