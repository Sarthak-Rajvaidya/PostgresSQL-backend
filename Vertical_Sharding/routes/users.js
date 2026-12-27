const express = require("express");
const router = express.Router();

const { usersDB } = require("../config/database");

router.get("/:id", async (req, res) => {
    try {
        const result = await usersDB.query(
            "SELECT * FROM users WHERE user_id = $1",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        res.status(500).json({
            message: "Database error"
        });
    }
});

module.exports = router;