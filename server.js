require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const customerRoutes = require("./routes/customer");
const brandRoutes = require("./routes/brand");
const categoryRoutes = require("./routes/category");
const orderRoutes = require("./routes/order");
const productRoutes = require("./routes/product");

const app = express();

const DB_CONN_STRING = process.env.DATABASE_URL;

const PORT = process.env.PORT || 3000;

//connect to mongodb
mongoose.connect(DB_CONN_STRING);

const database = mongoose.connection;

database.on("error", (error) => console.error("DB connection Error:", error));

database.once("connected", () => {
  console.log("Database Connected Succesfully");

  app.use(express.json());
  app.use("/api/customer", customerRoutes);
  app.use("/api/brand", brandRoutes);
  app.use("/api/category", categoryRoutes);
  app.use("/api/order", orderRoutes);
  app.use("/api/product", productRoutes);

  app.listen(PORT, () => console.log(`server running on port ${PORT}`));
});
