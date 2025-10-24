const Product=require("../Models/ProductModel")

exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).send({ error: "Internal Server Error" });
    }
};

exports.getNewCollections = async (req, res) => {
    try {
        const products = await Product.find({});
        const newCollection = products.slice(1).slice(-8);
        res.json(newCollection);
    } catch (error) {
        res.status(500).send({ error: "Internal Server Error" });
    }
};

exports.getPopularProducts = async (req, res) => {
    try {
        const products = await Product.find({ category: "women" });
        const popularProducts = products.slice(0, 4);
        res.json(popularProducts);
    } catch (error) {
        res.status(500).send({ error: "Internal Server Error" });
    }
};

exports.addProduct = async (req, res) => {
    try {
        const { name, image, category, new_price, old_price } = req.body;

        // Validation: Check if the required fields are present
        if (!name || !image || !category || !new_price  || !old_price) {
            return res.status(400).json({
                success: false,
                message: "All fields (name, image, category, new_price, old_price) are required."
            });
        }

        // Validation: Check data types
        if (typeof name === "number") {
            return res.status(400).json({
                success: false,
                message: "Name  must be strings."
            });
        }

        if (typeof new_price !== "number" || typeof old_price !== "number") {
            return res.status(400).json({
                success: false,
                message: "New price and old price must be numbers."
            });
        }
        
        const products = await Product.find({});
        let id = products.length > 0 ? products[products.length - 1].id + 1 : 1;

        const product = new Product({
            id,
            name: req.body.name,
            image: req.body.image,
            category: req.body.category,
            new_price: req.body.new_price,
            old_price: req.body.old_price,
        });

        await product.save();
        console.log(product);
        res.json({ success: true, name: req.body.name });
    } catch (error) {
        res.status(500).send({ error: "Internal hi am Error" });
    }
};

exports.removeProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findOneAndDelete({ _id: req.body.id });

        if (deletedProduct) {
            res.json({ success: true, name: deletedProduct.name });
        } else {
            res.status(404).send({ success: false, message: "Product not found" });
        }
    } catch (error) {
        res.status(500).send({ error: "Internal Server Error" });
    }
};

