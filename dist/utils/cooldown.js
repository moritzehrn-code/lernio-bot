"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CooldownManager = void 0;
class CooldownManager {
    constructor(durationMs) {
        this.durationMs = durationMs;
        this.cooldowns = new Map();
    }
    getRemainingSeconds(userId) {
        const lastUsed = this.cooldowns.get(userId);
        if (!lastUsed)
            return 0;
        const elapsed = Date.now() - lastUsed;
        if (elapsed >= this.durationMs) {
            this.cooldowns.delete(userId);
            return 0;
        }
        return Math.ceil((this.durationMs - elapsed) / 1000);
    }
    set(userId) {
        this.cooldowns.set(userId, Date.now());
    }
}
exports.CooldownManager = CooldownManager;
