const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");
module.exports = (app) => {
    app.use(cors({
        origin: true,
        credentials: true
    }));
    app.use(cookieParser());
    app.use(express.json({limit: "10mb"}));
    app.use(express.urlencoded({limit: "10mb", extended: true}));
    app.use("/uploads", express.static(path.join(__dirname, "uploads")));
    app.use((req, res, next) => {
        const now = new Date();
        const istTime = new Date(now.getTime() + (5.5 * 60 * 60 * 1000)).toISOString().replace("T", " ").replace("Z", " IST");
        console.log(`[${istTime}] ${req.method} ${req.url}`);
        next();
    });
}