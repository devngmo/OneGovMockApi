exports.upload = async (req, res) => {
    try {
        res.json({
            data: [
                '123'
            ]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
