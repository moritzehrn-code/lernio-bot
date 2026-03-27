"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const ts = () => new Date().toISOString();
exports.logger = {
    info: (msg, meta) => console.log(`\x1b[36m[INFO]\x1b[0m ${ts()} ${msg}`, meta ?? ""),
    warn: (msg, meta) => console.warn(`\x1b[33m[WARN]\x1b[0m ${ts()} ${msg}`, meta ?? ""),
    error: (msg, meta) => console.error(`\x1b[31m[ERROR]\x1b[0m ${ts()} ${msg}`, meta ?? ""),
    role: (userId, username, action, roleName) => {
        const icon = action === "add" ? "✅" : "❌";
        console.log(`\x1b[32m[ROLE]\x1b[0m ${ts()} ${icon} ${username} (${userId}) → ${action.toUpperCase()} "${roleName}"`);
    },
};
