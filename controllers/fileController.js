exports.upload = async (req, res) => {
    try {
        res.json([{id: '123' }]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
