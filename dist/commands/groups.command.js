"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const groups_config_1 = require("../config/groups.config");
const role_service_1 = require("../services/role.service");
const cooldown_1 = require("../utils/cooldown");
const logger_1 = require("../utils/logger");
const cooldown = new cooldown_1.CooldownManager(10000);
const roleService = new role_service_1.RoleService();
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("groups")
    .setDescription("Wähle deine Lerngruppen aus.");
async function execute(interaction) {
    if (!interaction.guild) {
        await interaction.reply({ content: "Dieser Command funktioniert nur auf einem Server.", ephemeral: true });
        return;
    }
    const remaining = cooldown.getRemainingSeconds(interaction.user.id);
    if (remaining > 0) {
        await interaction.reply({
            content: `Bitte warte noch **${remaining}s** bevor du das erneut nutzt.`,
            ephemeral: true,
        });
        return;
    }
    const member = await interaction.guild.members.fetch(interaction.user.id);
    const activeGroups = roleService.getActiveGroups(member);
    const activeIds = activeGroups.map((g) => g.id);
    const select = new discord_js_1.StringSelectMenuBuilder()
        .setCustomId("group_select")
        .setPlaceholder("Lerngruppen auswählen...")
        .setMinValues(0)
        .setMaxValues(Math.min(groups_config_1.LERN_GROUPS.length, groups_config_1.MAX_SELECTIONS))
        .addOptions(groups_config_1.LERN_GROUPS.map((group) => new discord_js_1.StringSelectMenuOptionBuilder()
        .setValue(group.id)
        .setLabel(group.label)
        .setDescription(group.description ?? "")
        .setEmoji(group.emoji ?? "📚")
        .setDefault(activeIds.includes(group.id))));
    const row = new discord_js_1.ActionRowBuilder().addComponents(select);
    const embed = new discord_js_1.EmbedBuilder()
        .setColor(0x5865f2)
        .setTitle("📚 Lerngruppen")
        .setDescription("Wähle die Gruppen aus, an denen du teilnehmen möchtest.\n" +
        "Deine Rollen werden automatisch aktualisiert.\n\n" +
        `Du kannst bis zu **${Math.min(groups_config_1.LERN_GROUPS.length, groups_config_1.MAX_SELECTIONS)} Gruppen** wählen.`)
        .setTimestamp();
    await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
    logger_1.logger.info("groups command used", { userId: interaction.user.id, username: interaction.user.username });
    cooldown.set(interaction.user.id);
}
