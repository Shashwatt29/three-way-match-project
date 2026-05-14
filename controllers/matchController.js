
exports.getMatchResult = async (req, res) => {
    res.json({
        poNumber: req.params.poNumber,
        status: 'partially_matched',
        reasons: ['invoice_qty_exceeds_grn_qty']
    });
};
