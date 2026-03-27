"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleGroupSelect = handleGroupSelect;
const role_service_1 = require("../services/role.service");
const logger_1 = require("../utils/logger");
const roleService = new role_service_1.RoleService();
async function handleGroupSelect(interaction) {
    if (!interaction.guild) {
        await interaction.reply({ content: "Nur auf Servern verfügbar.", ephemeral: true });
        return;
    }
    await interaction.deferUpdate();
    try {
        const member = await interaction.guild.members.fetch(interaction.user.id);
        const result = await roleService.syncRoles(member, interaction.values);
        const lines = [];
        if (result.added.length > 0) {
            lines.push(`✅ Hinzugefügt: ${result.added.map((g) => `**${g.label}**`).join(", ")}`);
        }
        if (result.removed.length > 0) {
            lines.push(`🗑️ Entfernt: ${result.removed.map((g) => `**${g.label}**`).join(", ")}`);
        }
        if (result.errors.length > 0) {
            lines.push(`⚠️ Fehler bei: ${result.errors.map((e) => e.group.label).join(", ")}`);
        }
        if (lines.length === 0) {
            lines.push("Keine Änderungen – deine Rollen sind bereits aktuell.");
        }
        await interaction.followUp({ content: lines.join("\n"), ephemeral: true });
    }
    catch (err) {
        const error = err instanceof Error ? err.message : String(err);
        logger_1.logger.error("group-select handler failed", { userId: interaction.user.id, error });
        await interaction.followUp({ content: "Ein Fehler ist aufgetreten. Bitte versuche es erneut.", ephemeral: true });
    }
}
