const express = require("express");
const app = express();

app.use(express.json());

app.use("/auth", require("./routes/authRoutes"));
app.use("/listlocation", require("./routes/listlocationRoutes"));
app.use("/category", require("./routes/categoryRoutes"));
app.use("/favorite", require("./routes/favorite"))
app.use("/favoritelocation", require("./routes/favoritelocationRoutes"))

module.exports = app;
