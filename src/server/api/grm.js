"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const grmUtils_1 = require("./utils/grmUtils");
const router = (0, express_1.Router)();
router.post('/', (req, res) => {
    const { musicContractsText, partnerName, effectiveDate } = req.body;
    if (!musicContractsText || !partnerName || !effectiveDate) {
        return res.status(400).json({ error: 'Missing required data.' });
    }
    try {
        const musicContracts = (0, grmUtils_1.parseMusicContracts)(musicContractsText, partnerName);
        const activeContracts = (0, grmUtils_1.filterContracts)(musicContracts, effectiveDate);
        res.json({ contracts: activeContracts });
    }
    catch (e) {
        console.error(e);
        res.status(500).json({ error: 'Error processing files.' });
    }
});
exports.default = router;
