const fs = require('fs').promises;
const path = require('path');

const fpSampleDocs = path.join(__dirname, '../data/sample_documents.json');

// Helper function to read layouts data
async function loadSampleDocuments() {
    try {
        const data = await fs.readFile(fpSampleDocs, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        throw new Error('Error reading layouts data file');
    }
}

exports.getSampleDocuments = async (req, res) => {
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

exports.getDocById = async (req, res) => {
    try {
        var docs = await loadSampleDocuments();
        res.json({
            success: true,
            data: {
                attrs: docs[0]
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
