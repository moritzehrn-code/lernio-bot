import "dotenv/config";
import { Client, Events, GatewayIntentBits, Interaction } from "discord.js";
import * as groupsCommand from "./commands/groups.command";
import { handleGroupSelect } from "./handlers/group-select.handler";
import { logger } from "./utils/logger";

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
});

const commands = new Map([["groups", groupsCommand]]);

client.once(Events.ClientReady, (c) => {
  logger.info(`Logged in as ${c.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction: Interaction) => {
  if (interaction.isChatInputCommand()) {
    const command = commands.get(interaction.commandName);
    if (!command) return;

    try {
      await command.execute(interaction);
    } catch (err) {
      logger.error(`Command /${interaction.commandName} failed`, {
        error: err instanceof Error ? err.message : String(err),
      });
      const payload = { content: "Ein Fehler ist aufgetreten.", ephemeral: true };
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(payload);
      } else {
        await interaction.reply(payload);
      }
    }
    return;
  }

  if (interaction.isStringSelectMenu() && interaction.customId === "group_select") {
    await handleGroupSelect(interaction);
  }
});

const token = process.env.DISCORD_TOKEN;
if (!token) {
  logger.error("DISCORD_TOKEN is not set");
  process.exit(1);
}

client.login(token);
