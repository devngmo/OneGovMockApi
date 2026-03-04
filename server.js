const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sidepanelRoutes = require('./routes/sidepanel');
const fileRoute = require('./routes/file');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/sidepanel', sidepanelRoutes);
app.use('/workplace/api', sidepanelRoutes);
app.use('/api/document', sidepanelRoutes);
app.use('/file/api', fileRoute);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});