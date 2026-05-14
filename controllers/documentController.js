
const Document = require('../models/Document');

exports.uploadDocument = async (req, res) => {
    try {
        const { documentType } = req.body;

        const parsedData = {
            poNumber: 'CI4PO05788',
            sample: true
        };

        const document = await Document.create({
            documentType,
            poNumber: parsedData.poNumber,
            parsedData
        });

        res.json({
            message: 'Document uploaded successfully',
            document
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getDocument = async (req, res) => {
    try {
        const document = await Document.findById(req.params.id);
        res.json(document);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
