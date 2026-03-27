import { StringSelectMenuInteraction } from "discord.js";
import { RoleService } from "../services/role.service";
import { logger } from "../utils/logger";

const roleService = new RoleService();

export async function handleGroupSelect(interaction: StringSelectMenuInteraction): Promise<void> {
  if (!interaction.guild) {
    await interaction.reply({ content: "Nur auf Servern verfügbar.", ephemeral: true });
    return;
  }

  await interaction.deferUpdate();

  try {
    const member = await interaction.guild.members.fetch(interaction.user.id);
    const result = await roleService.syncRoles(member, interaction.values);

    const lines: string[] = [];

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
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    logger.error("group-select handler failed", { userId: interaction.user.id, error });
    await interaction.followUp({ content: "Ein Fehler ist aufgetreten. Bitte versuche es erneut.", ephemeral: true });
  }
}
