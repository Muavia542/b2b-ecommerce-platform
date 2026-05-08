const express = require("express");
const { getPublicProducts, getProductBySlug } = require("../controllers/publicProductController");

const router = express.Router();

router.get("/", getPublicProducts);
router.get("/slug/:slug", getProductBySlug);

module.exports = router;
