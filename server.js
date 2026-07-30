const express = require("express");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const visitorRoutes = require("./routes/visitorRoutes");

dotenv.config();

const connectDB = require("./database/db");
connectDB();

const app = express();

app.use(express.json());                    // ← ADD THIS
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static("public"));

app.set("view engine", "ejs");

const studentRoutes = require("./routes/studentRoutes");

app.use("/", studentRoutes);
app.use("/api/visitor", visitorRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("######## THIS IS MY MONGODB PROJECT ########");
    console.log(`Server running on port ${PORT}`);
});