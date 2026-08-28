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

exports.getPostInfo = async (req, res) => {
    try {
        var docs = await loadSampleDocuments();
        res.json({
            idxattrs: [{
                k: 'TRICH_YEU',
                v: 'test 123'
            }]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


exports.getUserConcurrentSend = async (req, res) => {
    try {
        res.json({
            success: true,
            data: [
                {
                    parentId: null,
                    name: 'UserConcurrent'
                }
            ]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


exports.getDSLinhVuc = async (req, res) => {
    try {
        res.json({
            success: true,
            data: [
                {name: 'Đất đai', code: 'dat-dai'},
                {name: 'Bảo hiểm', code: 'bao-hiem'},
                {name: 'Giao thông', code: 'giao-thong'},
            ]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getDSHinhThuc = async (req, res) => {
    try {
        res.json({
            success: true,
            data: [
                {name: 'Trực tiếp', code: 'offline'},
                {name: 'Trực tuyến', code: 'online'},
            ]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getDSDoKhan = async (req, res) => {
    try {
        res.json({
            success: true,
            data: [
                {name: 'Bình thường', code: 'normal'},
                {name: 'Khẩn', code: 'urgent'},
            ]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getPersonsInSchema = async (req, res) => {
    try {
        res.json({
            success: true,
            data: [
                {id: 'user01', name: 'Ng Van A'}
            ]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getUnitsInSchema = async (req, res) => {
    try {
        res.json({
            success: true,
            data: [
                {id: 'unit1', name: 'Unit 1'}
            ]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
exports.getSoVBTraCuu = async (req, res) => {
    try {
        res.json({
            success: true,
            data: [
                {code: '123', name: '123'},
                {code: '456', name: '456'},
            ]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getDSQuyenSoVB = async (req, res) => {
    try {
        res.json({
            success: true,
            data: [
                {code: '2025', name: '2025'},
                {code: '2026', name: '2026'},
            ]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};