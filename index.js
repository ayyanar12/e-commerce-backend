const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
const multer=require("multer")
const jwt=require("jsonwebtoken")
const path=require("path")
const app=express();
const PORT=4000;

//middleware
app.use(express.json())
app.use(cors())
//database connection
mongoose.connect("mongodb://127.0.0.1/e-commerce")


const userRoutes = require("./Router/UserRouter");
const ProductRoutes = require("./Router/ProductRouter");

app.use("/user", userRoutes);
app.use("/product",ProductRoutes)

//image store engine
const storage=multer.diskStorage({
    destination:'./Uploads/Images',
    filename:(req,file,cb)=>{
        return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }
})

const upload=multer({storage:storage})

//Creating Upload Endpoint fro images
app.use('/Images',express.static('Uploads/Images'))

app.post("/upload", upload.single('product'), (req, res) => {
    if (!req.file) {
        // console.log("its  eroor");
        return res.status(400).json({ success: 0, message: "No file uploaded" });
    }
    res.json({
        
        success: 1,
        image_url: `http://localhost:${PORT}/Images/${req.file.filename}`
    });
    // console.log("its couu");
});









app.listen(PORT,()=>{console.log(`server successfully running PORT ${PORT}`)});