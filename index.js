const express = require("express");
const app = express();
app.use(express.json());

const cors = require("cors");
app.use(cors());

const UserRoutes = require("./routes/UserRoutes");
app.use("/auth", UserRoutes);

const CustomerRoutes = require("./routes/CustomerRoutes");
app.use("/customer", CustomerRoutes);

const ProductRoutes = require("./routes/ProductRoutes");
app.use("/products", ProductRoutes);

const TaskRoutes = require("./routes/TaskRoutes");
app.use("/tasks", TaskRoutes);

require("dotenv").config();
let port = process.env.port || 8081;
app.listen(port, () => {
  console.log(`server running on ${port}`);
});
const dbConnection = require("./config/dbConnection");
dbConnection();
