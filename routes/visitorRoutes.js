const express = require("express");
const router = express.Router();
const Visitor = require("../models/visitor");


// POST API
router.post("/log", async (req, res) => {

    try {

        const visitor = new Visitor({
            ip: req.ip,
            page: req.body.page,
            action: req.body.action,
            userAgent: req.headers["user-agent"]
        });

        await visitor.save();

        res.status(201).json({
            success: true,
            message: "Visitor Logged",
            data: visitor
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            error: err.message
        });

    }

});


// GET API
router.get("/report", async (req, res) => {

    try {

        const report = await Visitor.aggregate([

            {
                $group: {

                    _id: "$page",
                    totalVisits: {
                        $sum: 1
                    }

                }

            },

            {
                $sort: {
                    totalVisits: -1
                }
            }

        ]);

        res.json(report);

    } catch (err) {

        res.status(500).json({
            success: false,
            error: err.message
        });

    }

});

module.exports = router;