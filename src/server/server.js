"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const grm_1 = __importDefault(require("./api/grm"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use('/api/grm', grm_1.default);
app.use(express_1.default.static(path_1.default.join(__dirname, '../build')));
app.get('*', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../build', 'index.html'));
});
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`GRM API running on http://localhost:${PORT}`);
});
