const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sidepanelRoutes = require('./routes/sidepanel');
const fileRoute = require('./routes/file');
const qlvbRoutes = require('./routes/qlvb');
const unitRoute = require('./routes/unit');
const workplaceRoutes = require('./routes/workplace');
const cddh = require('./routes/cddh')
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/sidepanel', sidepanelRoutes);
app.use('/workplace/api', workplaceRoutes);
app.use('/api/document', qlvbRoutes);
app.use('/file/api', fileRoute);
app.use('/api/unit', unitRoute);

app.use('/qlvb/api', qlvbRoutes);
app.use('/office-bpc/qlvb/api', qlvbRoutes);

app.use('/cddh/api', cddh);
// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});