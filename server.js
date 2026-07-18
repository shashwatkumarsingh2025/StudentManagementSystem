const express = require("express");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./database/db");

connectDB();

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

const studentRoutes = require("./routes/studentRoutes");

app.use("/", studentRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("######## THIS IS MY MONGODB PROJECT ########");
console.log(`Server running on port ${PORT}`);

    

});