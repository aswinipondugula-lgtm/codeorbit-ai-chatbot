const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
    res.json({
        message: "Backend Connected Successfully 🚀"
    });
});

app.listen(8000, () => {
    console.log("Server running on port 8000");
});