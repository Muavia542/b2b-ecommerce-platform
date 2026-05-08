const Product = require("../models/productModel");
const seedProducts = require("../data/products");

const getPublicProducts = async (req, res) => {
  let products = await Product.find().sort({ createdAt: -1 });

  if (products.length === 0) {
    await Product.insertMany(seedProducts);
    products = await Product.find().sort({ createdAt: -1 });
  }

  res.json(products);
};

const getProductBySlug = async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug });
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
};

module.exports = {
  getPublicProducts,
  getProductBySlug,
};
