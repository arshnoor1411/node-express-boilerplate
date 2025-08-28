require("reflect-metadata");
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
require("dotenv").config();

const routes = require("./routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api", routes);

app.use(errorHandler);

module.exports = app;
