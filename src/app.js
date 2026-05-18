const express = require("express");

require("./db");

const exportRoutes = require("./routes/exports");

const app = express();

app.use(express.json());

app.use("/exports", exportRoutes);

app.get("/", (req, res) => {
    res.send("Export Engine Server Running");
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server running on port 3000");
});