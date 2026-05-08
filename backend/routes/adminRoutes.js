const express = require("express");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const {
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/orderController");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect, admin);

router.route("/products").get(getProducts).post(createProduct);
router.route("/products/:id").get(getProductById).put(updateProduct).delete(deleteProduct);

router.route("/orders").get(getOrders);
router.route("/orders/:id").get(getOrderById).put(updateOrderStatus).delete(deleteOrder);

module.exports = router;
