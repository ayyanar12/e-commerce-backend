const express = require("express");
const router = express.Router();
const {
    getAllProducts,
    getNewCollections,
    getPopularProducts,
    addProduct,
    removeProduct,
} = require("../Controller/ProductController");

router.get("/allproducts", getAllProducts);
router.get("/newcollection", getNewCollections);
router.get("/popular", getPopularProducts);
router.post("/addproduct", addProduct);
router.post("/removeproduct", removeProduct);

module.exports = router;
