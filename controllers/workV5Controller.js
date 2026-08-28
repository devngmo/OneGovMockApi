const fs = require('fs').promises;
const path = require('path');

exports.updateWork = async (req, res) => {
    try {
        var docs = await loadSampleDocuments();
        res.json({
            success: true,
            data: docs
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

