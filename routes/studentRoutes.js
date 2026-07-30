const express = require("express");
const router = express.Router();
const Student = require("../models/student");

// Home Page
router.get("/", async (req, res) => {
    try {
        const students = await Student.find().sort({ _id: 1 });
        res.render("index", { students });
    } catch (err) {
        console.log(err);
        res.send(err);
    }
});

// Add Student (TEST)
// Add Student
// Add Student
router.post("/add", async (req, res) => {
    try {
        const student = new Student({
            name: req.body.name,
            rollNo: req.body.rollNo,
            department: req.body.department,
            year: req.body.year,
            email: req.body.email
        });

        await student.save();

        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error saving student.");
    }
});
// Delete Student
router.get("/delete/:id", async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect("/");
    } catch (err) {
        console.log(err);
        res.send(err);
    }
});

module.exports = router;