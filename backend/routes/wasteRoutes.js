const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const waste = require("../controllers/wasteController");

router.post("/", auth, waste.addWaste);

router.put("/:id", auth, waste.updateStatus);

router.get("/", auth, waste.getWaste);

router.get("/export",auth,waste.exportCSV);

module.exports = router;