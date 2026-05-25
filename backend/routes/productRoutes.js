const express = require("express");
const router = express.Router();

const shoes = require("../data/shoes");

router.get("/", (req, res) => {
  res.json(shoes);
});

module.exports = router;