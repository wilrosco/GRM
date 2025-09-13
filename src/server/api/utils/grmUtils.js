"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterContracts = exports.parsePartnerContracts = exports.parseMusicContracts = void 0;
/**
 * Parse contracts from music plain text.
 * Optionally filters usages for a specific partner
 * @param text File content
 * @param partnerName Optional partner to filter usages
 */
function parseMusicContracts(text, partnerName) {
    if (!text)
        return [];
    return text
        .trim()
        .split('\n')
        .slice(1)
        .map((line) => {
        const parts = line.split('|');
        if (parts.length < 5)
            return null; // skip invalid lines
        const [Artist, Title, Usages, StartDate, EndDate] = parts;
        let filteredUsages = Usages.split(',').map((u) => u.trim());
        if (partnerName) {
            const name = partnerName.toLowerCase();
            if (name === 'youtube') {
                filteredUsages = filteredUsages.filter((u) => /streaming/i.test(u));
            }
            else if (name === 'itunes') {
                filteredUsages = filteredUsages.filter((u) => /digital download/i.test(u));
            }
        }
        return {
            Artist: Artist.trim(),
            Title: Title.trim(),
            Usages: filteredUsages,
            StartDate: StartDate.trim(),
            EndDate: EndDate?.trim() || null,
        };
    })
        .filter(Boolean);
}
exports.parseMusicContracts = parseMusicContracts;
/**
 * Parse contracts from partners plain text.
 * @param text File content
 */
function parsePartnerContracts(text) {
    if (!text)
        return [];
    return text
        .trim()
        .split('\n')
        .slice(1)
        .map((line) => {
        const parts = line.split('|');
        if (parts.length < 2)
            return null;
        const [Partner, Usages] = parts;
        return {
            Partner: Partner.trim(),
            Usages: Usages.split(',').map((u) => u.trim()),
        };
    })
        .filter(Boolean);
}
exports.parsePartnerContracts = parsePartnerContracts;
/**
 * Filter contracts active on a given date.
 * Assumes usages already filtered per partner.
 */
function filterContracts(contracts, effectiveDate) {
    if (!contracts || !effectiveDate)
        return [];
    const date = new Date(effectiveDate);
    return contracts.filter((c) => {
        const start = new Date(c.StartDate);
        const end = c.EndDate ? new Date(c.EndDate) : null;
        const isActive = date >= start && (!end || date <= end);
        return isActive && c.Usages.length > 0;
    });
}
exports.filterContracts = filterContracts;
