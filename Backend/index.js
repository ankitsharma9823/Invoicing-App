const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const authRoute = require("./routes/authroute")
const invoiceRoute = require("./routes/invoiceroute");
const profileRoute = require("./routes/profile")
const clientRoute = require("./routes/client");
const producRoute = require("./routes/product")
const app = express();
const connectDB = require("./config/db");


app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
}));
app.use(express.json());

app.use("/api/auth",authRoute);
app.use("/api/v1",profileRoute);
app.use("/api/v1",clientRoute);
app.use("/api/v1",producRoute);
app.use("/api/",invoiceRoute);
const startServer = async()=>{
    try {
        await connectDB()
        const PORT = process.env.PORT || 5000
        app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${process.env.PORT}`);
        });
    } catch (error) {
        console.log("Database connection error",error);
    }
}

startServer();