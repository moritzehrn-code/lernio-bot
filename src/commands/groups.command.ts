import {
  ActionRowBuilder,
  ChatInputCommandInteraction,
  EmbedBuilder,
  SlashCommandBuilder,
  StringSelectMenuBuilder,
  StringSelectMenuOptionBuilder,
} from "discord.js";
import { LERN_GROUPS, MAX_SELECTIONS } from "../config/groups.config";
import { RoleService } from "../services/role.service";
import { CooldownManager } from "../utils/cooldown";
import { logger } from "../utils/logger";

const cooldown = new CooldownManager(10_000);
const roleService = new RoleService();

export const data = new SlashCommandBuilder()
  .setName("groups")
  .setDescription("Wähle deine Lerngruppen aus.");

export async function execute(interaction: ChatInputCommandInteraction): Promise<void> {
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

  const select = new StringSelectMenuBuilder()
    .setCustomId("group_select")
    .setPlaceholder("Lerngruppen auswählen...")
    .setMinValues(0)
    .setMaxValues(Math.min(LERN_GROUPS.length, MAX_SELECTIONS))
    .addOptions(
      LERN_GROUPS.map((group) =>
        new StringSelectMenuOptionBuilder()
          .setValue(group.id)
          .setLabel(group.label)
          .setDescription(group.description ?? "")
          .setEmoji(group.emoji ?? "📚")
          .setDefault(activeIds.includes(group.id))
      )
    );

  const row = new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(select);

  const embed = new EmbedBuilder()
    .setColor(0x5865f2)
    .setTitle("📚 Lerngruppen")
    .setDescription(
      "Wähle die Gruppen aus, an denen du teilnehmen möchtest.\n" +
        "Deine Rollen werden automatisch aktualisiert.\n\n" +
        `Du kannst bis zu **${Math.min(LERN_GROUPS.length, MAX_SELECTIONS)} Gruppen** wählen.`
    )
    .setTimestamp();

  await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });

  logger.info("groups command used", { userId: interaction.user.id, username: interaction.user.username });
  cooldown.set(interaction.user.id);
}
