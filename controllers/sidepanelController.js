const fs = require('fs').promises;
const path = require('path');

const layoutsPath = path.join(__dirname, '../data/layouts.json');
const groupsPath = path.join(__dirname, '../data/groups.json');

// Helper function to read layouts data
async function readLayouts() {
    try {
        const data = await fs.readFile(layoutsPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        throw new Error('Error reading layouts data file');
    }
}

// Helper function to write layouts data
async function writeLayouts(data) {
    try {
        await fs.writeFile(layoutsPath, JSON.stringify(data, null, 2));
    } catch (error) {
        throw new Error('Error writing layouts data file');
    }
}

// Helper function to read widgets data
async function readGroups() {
    try {
        const data = await fs.readFile(groupsPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        throw new Error('Error reading widgets data file');
    }
}

// Get layout by pageId (returns just pageId and widget IDs)
exports.getLayoutByPageId = async (req, res) => {
    try {
        const { pageId } = req.params;
        const layoutsData = await readLayouts();
        const templateGroups = await readGroups();

        const layout = layoutsData.layouts.find(l => l.pageId === pageId);
        
        if (!layout) {
            res.json({
                success: true,
                data: {
                    pageId: pageId,
                    groups: templateGroups
                }
            });
            return;
        }
        
        res.json({
            success: true,
            data: layout // Returns { pageId, widgets: [...] }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// Update entire layout (replace all widgets)
exports.updateLayout = async (req, res) => {
    try {
        const { pageId } = req.params;
        const { groups } = req.body; // Expecting array of widget IDs
        
        if (!Array.isArray(groups)) {
            return res.status(400).json({ error: 'widgets must be an array of widget IDs' });
        }
        
        const layoutsData = await readLayouts();
        const layoutIndex = layoutsData.layouts.findIndex(l => l.pageId === pageId);
        groups.forEach(g => {
            g.sections = g.sections.map(s => s.type);
        });

        if (layoutIndex === -1) {
            // Create new layout if doesn't exist
            layoutsData.layouts.push({
                pageId,
                groups: groups
            });
        } else {
            // Update existing layout
            layoutsData.layouts[layoutIndex].groups = groups;
        }
        
        await writeLayouts(layoutsData);
        
        res.json({
            success: true,
            message: 'Layout updated successfully',
            data: layoutIndex === -1 ? layoutsData.layouts[layoutsData.layouts.length - 1] : layoutsData.layouts[layoutIndex]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// Get widget by ID
exports.getWidgetById = async (req, res) => {
    try {
        const { widgetId } = req.params;
        const widgetsData = await readWidgets();
        
        const widget = widgetsData.widgets.find(w => w.id === widgetId);
        
        if (!widget) {
            return res.status(404).json({ error: 'Widget not found' });
        }
        
        res.json({
            success: true,
            data: widget
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create a new widget
exports.createWidget = async (req, res) => {
    try {
        const { type, title, defaultSettings } = req.body;
        
        if (!type || !title) {
            return res.status(400).json({ error: 'type and title are required' });
        }
        
        const widgetsData = await readWidgets();
        
        // Generate unique ID
        const widgetId = `widget-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        const newWidget = {
            id: widgetId,
            type,
            title,
            defaultSettings: defaultSettings || {}
        };
        
        widgetsData.widgets.push(newWidget);
        await writeWidgets(widgetsData);
        
        res.status(201).json({
            success: true,
            message: 'Widget created successfully',
            data: newWidget
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update widget
exports.updateWidget = async (req, res) => {
    try {
        const { widgetId } = req.params;
        const updates = req.body;
        
        const widgetsData = await readWidgets();
        const widgetIndex = widgetsData.widgets.findIndex(w => w.id === widgetId);
        
        if (widgetIndex === -1) {
            return res.status(404).json({ error: 'Widget not found' });
        }
        
        // Update widget (don't allow ID change)
        const { id, ...validUpdates } = updates;
        widgetsData.widgets[widgetIndex] = {
            ...widgetsData.widgets[widgetIndex],
            ...validUpdates
        };
        
        await writeWidgets(widgetsData);
        
        res.json({
            success: true,
            message: 'Widget updated successfully',
            data: widgetsData.widgets[widgetIndex]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete widget (removes from all layouts)
exports.deleteWidget = async (req, res) => {
    try {
        const { widgetId } = req.params;
        
        const widgetsData = await readWidgets();
        const layoutsData = await readLayouts();
        
        // Check if widget exists
        const widgetExists = widgetsData.widgets.some(w => w.id === widgetId);
        if (!widgetExists) {
            return res.status(404).json({ error: 'Widget not found' });
        }
        
        // Remove widget from widgets collection
        widgetsData.widgets = widgetsData.widgets.filter(w => w.id !== widgetId);
        
        // Remove widget from all layouts
        layoutsData.layouts.forEach(layout => {
            layout.widgets = layout.widgets.filter(id => id !== widgetId);
        });
        
        // Remove empty layouts (optional)
        layoutsData.layouts = layoutsData.layouts.filter(layout => layout.widgets.length > 0);
        
        await writeWidgets(widgetsData);
        await writeLayouts(layoutsData);
        
        res.json({
            success: true,
            message: 'Widget deleted successfully from all layouts'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};