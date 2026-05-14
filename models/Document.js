
const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
    documentType: String,
    poNumber: String,
    parsedData: Object,
    uploadedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Document', documentSchema);
