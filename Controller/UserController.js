const Users=require('../Models/UserModel')
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");


exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if email already exists
        const existingUser = await Users.findOne({ email });
        if (existingUser) {
            return res.json({ success: false, error: "User already exists, change your email" });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a default empty cart
        let cart = {};
        for (let i = 0; i < 30; i++) cart[i] = 0;

        // Save user with hashed password
        const user = new Users({ name, email, password: hashedPassword, cartData: cart });
        await user.save();

        // Generate JWT token
        const token = jwt.sign({ id: user.id }, "secret_ecom");
        res.json({ success: true, token });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: "Internal Server Error" });
    }
};




exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, error: "Email and password are required" });
        }

        const user = await Users.findOne({ email });
        if (!user) {
            console.log("wrong email");
            return res.json({ success: false, error: "Invalid email" });
        }

        // Compare password with hashed password
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            console.log("wrong password");
            return res.json({ success: false, error: "Invalid password" });
        }

        const token = jwt.sign({ id: user.id }, "secret_ecom");
        res.json({ success: true, token });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: "Internal Server Error" });
    }
};




exports.addtocart= async (req, res) => {
    try {
        console.log(req.user.id);
        let userData = await Users.findOne({ _id: req.user.id });
        if (!userData) {
            return res.status(404).send({ error: "User not found" });
        }

        if (!userData.cartData[req.body.itemId]) {
            userData.cartData[req.body.itemId] = 0; // Initialize if not present
        }

        userData.cartData[req.body.itemId] += 1;
        await Users.findOneAndUpdate(
            { _id: req.user.id },
            { cartData: userData.cartData }
        );
        res.send("Added");
    } catch (error) {
        res.status(500).send({ error: "Internal Server Error" });
    }
}
// REMOVE FROM CART
exports.removeFromCart = async (req, res) => {
    try {
        let userData = await Users.findById(req.user.id);
        const itemId = req.body.itemId;

        if (!userData) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        // If item exists in cart, decrease quantity or remove completely
        if (userData.cartData[itemId] && userData.cartData[itemId] > 0) {
            userData.cartData[itemId] -= 1;
            if (userData.cartData[itemId] === 0) {
                delete userData.cartData[itemId]; // remove item completely if 0
            }
            userData.markModified("cartData");
            await userData.save();
            return res.json({ success: true, message: "Item removed from cart", cart: userData.cartData });
        } else {
            return res.status(400).json({ success: false, message: "Item not in cart" });
        }
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// GET CART
exports.getCart= async (req, res) => {
  try {
    const user = await Users.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // res.json({ cart: user.cart }); 
    res.json({ cart: user.cartData }) // send user's saved cart
  } catch (error) {
    console.error("Error fetching cart:", error);
    res.status(500).json({ error: "Server error" });
  }
};

