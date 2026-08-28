const fs = require('fs').promises;
const path = require('path');

exports.getUnitInternal = async (req, res) => {
    try {
        res.json({
            success: true,
            data: [
                {
                    optcheck: "0"
                }
            ]
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
