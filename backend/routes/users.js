const express = require("express");

const router = express.Router();

const pool = require("../config/db");

router.get("/users", async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT * FROM users"
        );

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Database error"
        });

    }

});

module.exports = router;