
import express from "express";
import mongoose from "mongoose";
import env from "dotenv";
import bcrypt from "bcryptjs";
import dns from "node:dns";
import cors from "cors";

env.config();

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// ======================================
// DATABASE CONNECTION
// ======================================

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("DB connect");
    })
    .catch((err) => {
        console.log("DB ERROR:", err);
    });

// ======================================
// ADMIN SCHEMA
// ======================================

const adminSchema = mongoose.Schema({
    username: {
        required: true,
        type: String,
        unique: true
    },
    email: {
        required: true,
        type: String
    },
    password: {
        required: true,
        type: String
    }
});

const admin = mongoose.model("admin", adminSchema);

const user = {
    username: "shrutidhanani",
    email: "shrutidhanani59@gmail.com",
    password: "1234"
};

app.get("/admin", async (req, res) => {
    try {
        const existing = await admin.findOne({
            username: user.username
        });

        if (existing) {
            return res.json({
                msg: "Admin Already Exists"
            });
        }

        const hashpassword = await bcrypt.hash(user.password, 10);

        await admin.create({
            ...user,
            password: hashpassword
        });

        res.json({
            msg: "Admin Added Successfully"
        });

    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
});

// ======================================
// CATEGORY SCHEMA
// ======================================

const categotySchama = mongoose.Schema({
    categoryname: {
        required: true,
        type: String,
        unique: true
    },
    imgurl: {
        type: String,
        required: true
    },
    discription: {
        type: String,
        required: true
    }
});

const category = mongoose.model("category", categotySchama);

// ADD CATEGORY
app.get("/category", async (req, res) => {
    try {
        const existing = await category.findOne({
            categoryname: "Sport And Fitness"
        });

        if (existing) {
            return res.json({
                msg: "Category Already Exists"
            });
        }

        await category.create({
            categoryname: "Sport And Fitness",
            imgurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCS_Ob_pC8cC-Gt9LUEUaPRKp5wMbRlbMieV7TihDsmci_5LZUjVXZYsk&s=10",
            discription: "Sport And Fitness"
        });

        res.json({
            msg: "Category Added Successfully"
        });

    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
});

// GET ALL CATEGORY
app.get("/allcategory", async (req, res) => {
    try {
        const data = await category.find();

        res.status(200).json({
            category: data
        });

    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
});

// ======================================
// PRODUCT SCHEMA
// ======================================

const productSchama = mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    stock: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    imgurl: {
        type: String,
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category",
        required: true
    }
}, { timestamps: true });

const product = mongoose.model("product", productSchama);

// ADD PRODUCT
app.post("/addproduct", async (req, res) => {
    try {
        console.log("PRODUCT DATA:", req.body);

        const data = await product.create({
            productName: req.body.productName,
            stock: Number(req.body.stock),
            price: Number(req.body.price),
            imgurl: req.body.imgurl,
            category: req.body.category
        });

        res.status(201).json({
            msg: "Product Added Successfully",
            product: data
        });

    } catch (error) {
        console.log("ADD PRODUCT ERROR:", error);

        res.status(500).json({
            msg: "Product Add Failed",
            error: error.message
        });
    }
});

// ======================================
// UPDATE ONLY PRODUCT IMAGE
// ======================================

app.put("/updateproductimage/:id", async (req, res) => {
    try {
        if (!req.body.imgurl) {
            return res.status(400).json({
                msg: "New Image URL Required"
            });
        }

        const data = await product.findByIdAndUpdate(
            req.params.id,
            {
                $set: {
                    imgurl: req.body.imgurl
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!data) {
            return res.status(404).json({
                msg: "Product Not Found"
            });
        }

        res.status(200).json({
            msg: "Product Image Updated Successfully",
            product: data
        });

    } catch (error) {
        console.log("IMAGE UPDATE ERROR:", error);

        res.status(500).json({
            msg: "Image Update Failed",
            error: error.message
        });
    }
});

// GET ALL PRODUCT
app.get("/getproduct", async (req, res) => {
    try {
        const getproduct = await product.find().populate("category");

        res.status(200).json({
            msg: "Product Data Successfully",
            getproduct: getproduct
        });

    } catch (error) {
        console.log("GET PRODUCT ERROR:", error);

        res.status(500).json({
            msg: error.message
        });
    }
});

// ======================================
// CATALOG SCHEMA
// ======================================

const catalogSchama = mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    stock: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    imgurl: {
        type: String,
        required: true
    }
}, { timestamps: true });

const Catalog = mongoose.model("catalog", catalogSchama);

// INSERT CATALOG
app.get("/insertcatalog", async (req, res) => {
    try {
        const data = await Catalog.create({
            productName: "Portable Bluetooth Speaker",
            stock: 14,
            price: 2299,
            imgurl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
        });

        res.json({
            msg: "Data Insert Successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
});

// GET CATALOG
app.get("/addcatalog", async (req, res) => {
    try {
        const data = await Catalog.find();

        res.json({
            msg: "Catalog Data Successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
});

// ======================================
// SALE SCHEMA
// ======================================

const saleSchama = mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    stock: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    imgurl: {
        type: String,
        required: true
    }
}, { timestamps: true });

const Sale = mongoose.model("sale", saleSchama);

// INSERT SALE
app.get("/insertsale", async (req, res) => {
    try {
        const data = await Sale.create({
            productName: "Modern Table Lamp",
            stock: 25,
            price: 1199,
            imgurl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
        });

        res.json({
            msg: "Sale Data Insert Successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
});

// GET SALE
app.get("/addsale", async (req, res) => {
    try {
        const data = await Sale.find();

        res.json({
            msg: "Sale Data Successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
});

// ======================================
// SERVER
// ======================================

app.listen(process.env.PORT, () => {
    console.log("Server running on port " + process.env.PORT);
});
