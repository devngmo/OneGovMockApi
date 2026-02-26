exports.getNotificationByGroupSection = async (req, res) => {
    try {
        const { groupType, sectionType } = req.params;
        let items = [];

        if (groupType === 'document') {
            for(let i = 0; i < 5; i ++) {
                items.push({
                    title: `Document ${i}`,
                    date: '01/01/2020',
                    description: `description of document ${i}`
                });
            }
        }
        else { // work
            let statusList = ['overdue', 'warning', 'ontrack'];
            let statusDescList = ['Quá hạn 3 ngày', 'Còn 1 ngày', 'Còn 5 ngày'];
            for(let i = 0; i < 3; i ++) {
                items.push({
                    title: `Task ${i}`,
                    status: statusList[i],
                    statusDesc: statusDescList[i]
                });
            }
        }
        res.json({
            success: true,
            data: items // Returns { pageId, widgets: [...] }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
