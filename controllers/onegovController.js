const fs = require('fs').promises;
const path = require('path');

exports.getUserGroups = async (req, res) => {
    try {
        res.json({
            success: true,
            data: [
                {
                    groupId: 'g-lanh-dao',
                    groupName: 'Lanh dao',
                    note: 'notea',
                    emptId: 'emp-1',
                    fullName: 'Lanh dao A',
                    agentId: 'dept-1'
                },
                {
                    groupId: 'g-lanh-dao',
                    groupName: 'Lanh dao',
                    note: 'noteb',
                    emptId: 'emp-2',
                    fullName: 'Van thu B',
                    agentId: 'dept-1'
                }
            ]
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get signers list
exports.getSignersList = async (req, res) => {
    try {
        res.json({
            success: true,
            data: [
                {
                    id: 'signer-1',
                    name: 'Nguyễn Văn A',
                    position: 'Trưởng phòng',
                    department: 'Phòng Hành chính'
                },
                {
                    id: 'signer-2',
                    name: 'Trần Thị B',
                    position: 'Phó phòng',
                    department: 'Phòng Tổ chức'
                },
                {
                    id: 'signer-3',
                    name: 'Lê Văn C',
                    position: 'Chuyên viên',
                    department: 'Phòng Kế hoạch'
                }
            ]
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get post by ID
exports.getPostById = async (req, res) => {
    try {
        const { id } = req.params;
        res.json({
            success: true,
            data: {
                srcId: id,
                title: 'Bài viết mẫu',
                content: 'Nội dung bài viết',
                createdDate: new Date(),
                status: 'active'
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get post info
exports.getPost = async (req, res) => {
    try {
        const { srcType, srcId } = req.params;
        res.json({
            success: true,
            data: {
                srcType: srcType,
                srcId: srcId,
                title: `Bài viết ${srcType}-${srcId}`,
                content: 'Nội dung chi tiết',
                createdDate: new Date(),
                status: 'active'
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Forward approval
exports.forwardApproval = async (req, res) => {
    try {
        const body = req.body;
        res.json({
            success: true,
            message: 'Forward approval successfully',
            data: {
                id: 'feedback-' + Date.now(),
                status: 'approved',
                ...body
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Forward publish
exports.forwardPublish = async (req, res) => {
    try {
        const body = req.body;
        res.json({
            success: true,
            message: 'Forward publish successfully',
            data: {
                id: 'feedback-' + Date.now(),
                status: 'published',
                ...body
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Forward feedback
exports.forwardFeedback = async (req, res) => {
    try {
        const body = req.body;
        res.json({
            success: true,
            message: 'Forward feedback successfully',
            data: {
                id: 'feedback-' + Date.now(),
                status: 'forwarded',
                ...body
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update ask opinion
exports.updateAskOpinion = async (req, res) => {
    try {
        const body = req.body;
        res.json({
            success: true,
            message: 'Update ask opinion successfully',
            data: {
                ...body,
                updatedAt: new Date()
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update leader feedback
exports.updateLeaderFeedback = async (req, res) => {
    try {
        const body = req.body;
        res.json({
            success: true,
            message: 'Update leader feedback successfully',
            data: {
                ...body,
                updatedAt: new Date()
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// End ask opinion
exports.endAskOpinion = async (req, res) => {
    try {
        const body = req.body;
        res.json({
            success: true,
            message: 'End ask opinion successfully',
            data: {
                ...body,
                finishedAt: new Date(),
                status: 'finished'
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Return ask opinion to assigner
exports.returnAskOpinionToAssigner = async (req, res) => {
    try {
        const body = req.body;
        res.json({
            success: true,
            message: 'Return ask opinion to assigner successfully',
            data: {
                ...body,
                returnedAt: new Date(),
                status: 'returned'
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get groups
exports.getGroups = async (req, res) => {
    try {
        const { searchText, pageNo, pageRec } = req.query;
        res.json({
            success: true,
            data: {
                groups: [
                    {
                        id: 'group-1',
                        name: 'Nhóm A',
                        description: 'Mô tả nhóm A',
                        memberCount: 10
                    },
                    {
                        id: 'group-2',
                        name: 'Nhóm B',
                        description: 'Mô tả nhóm B',
                        memberCount: 15
                    }
                ],
                pagination: {
                    pageNo: parseInt(pageNo) || 1,
                    pageRec: parseInt(pageRec) || 10,
                    total: 2
                }
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create opinion
exports.createOpinion = async (req, res) => {
    try {
        const body = req.body;
        res.json({
            success: true,
            message: 'Create opinion successfully',
            data: {
                id: 'opinion-' + Date.now(),
                ...body,
                createdAt: new Date(),
                status: 'created'
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get list log ask opinion
exports.getListLogAskOpinion = async (req, res) => {
    try {
        const { id } = req.params;
        res.json({
            success: true,
            data: [
                {
                    id: 'log-1',
                    action: 'Tạo mới',
                    user: 'Nguyễn Văn A',
                    timestamp: new Date(),
                    details: `Tạo phiếu xin ý kiến ${id}`
                },
                {
                    id: 'log-2',
                    action: 'Cập nhật',
                    user: 'Trần Thị B',
                    timestamp: new Date(),
                    details: 'Cập nhật nội dung'
                },
                {
                    id: 'log-3',
                    action: 'Chuyển xử lý',
                    user: 'Lê Văn C',
                    timestamp: new Date(),
                    details: 'Chuyển cho lãnh đạo phê duyệt'
                }
            ]
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get detail feedback assign
exports.getDetailFeedbackAssign = async (req, res) => {
    try {
        const { id } = req.params;
        res.json({
            success: true,
            data: {
                id: id,
                title: 'Chi tiết phiếu xin ý kiến',
                content: 'Nội dung chi tiết',
                assigner: {
                    id: 'emp-1',
                    name: 'Nguyễn Văn A',
                    department: 'Phòng Hành chính'
                },
                assignees: [
                    {
                        id: 'emp-2',
                        name: 'Trần Thị B',
                        status: 'pending'
                    }
                ],
                status: 'processing',
                createdAt: new Date(),
                deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get opinion givers
exports.getOpinionGivers = async (req, res) => {
    try {
        const { id } = req.params;
        res.json({
            success: true,
            data: {
                feedbackId: id,
                givers: [
                    {
                        id: 'giver-1',
                        name: 'Nguyễn Văn A',
                        position: 'Trưởng phòng',
                        opinion: 'Đồng ý',
                        comment: 'Đã xem xét và đồng ý',
                        submittedAt: new Date()
                    },
                    {
                        id: 'giver-2',
                        name: 'Trần Thị B',
                        position: 'Phó phòng',
                        opinion: 'Cần chỉnh sửa',
                        comment: 'Đề nghị bổ sung thêm thông tin',
                        submittedAt: new Date()
                    },
                    {
                        id: 'giver-3',
                        name: 'Lê Văn C',
                        position: 'Chuyên viên',
                        opinion: 'Chưa có ý kiến',
                        comment: '',
                        submittedAt: null
                    }
                ]
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get list document related
exports.getListDocumentRelated = async (req, res) => {
    try {
        const { id } = req.params;
        res.json({
            success: true,
            data: [
                {
                    id: 'doc-1',
                    name: 'Tài liệu đính kèm 1.pdf',
                    type: 'pdf',
                    size: 1024000,
                    uploadedBy: 'Nguyễn Văn A',
                    uploadedAt: new Date(),
                    url: '/uploads/doc-1.pdf'
                },
                {
                    id: 'doc-2',
                    name: 'Văn bản liên quan.docx',
                    type: 'docx',
                    size: 512000,
                    uploadedBy: 'Trần Thị B',
                    uploadedAt: new Date(),
                    url: '/uploads/doc-2.docx'
                }
            ]
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Put chat
exports.putChat = async (req, res) => {
    try {
        const body = req.body;
        res.json({
            success: true,
            message: 'Chat message sent successfully',
            data: {
                id: 'chat-' + Date.now(),
                ...body,
                timestamp: new Date(),
                status: 'sent'
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete opinion assign
exports.deleteOpinionAssign = async (req, res) => {
    try {
        const body = req.body;
        res.json({
            success: true,
            message: 'Delete opinion assign successfully',
            data: {
                deletedId: body.id,
                deletedAt: new Date()
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Add opinion assign
exports.addOpinionAssign = async (req, res) => {
    try {
        const body = req.body;
        res.json({
            success: true,
            message: 'Add opinion assign successfully',
            data: {
                id: 'assign-' + Date.now(),
                ...body,
                createdAt: new Date(),
                status: 'assigned'
            }
        });
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Result summary
exports.resultSummary = async (req, res) => {
    try {
        const body = req.body;
        // Create a simple PDF-like blob content (actually a text file for mockup)
        const content = `KẾT QUẢ TỔNG HỢP XIN Ý KIẾN\n
        Thời gian: ${new Date().toLocaleString()}\n
        Nội dung: ${JSON.stringify(body, null, 2)}\n
        ---\n
        Đây là file kết quả tổng hợp từ hệ thống.`;
        
        res.setHeader('Content-Type', 'application/octet-stream');
        res.setHeader('Content-Disposition', 'attachment; filename=result-summary.txt');
        res.send(content);
        return;
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};