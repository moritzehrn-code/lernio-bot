import "dotenv/config";
import { REST, Routes } from "discord.js";
import * as groupsCommand from "./commands/groups.command";
import { logger } from "./utils/logger";

const { DISCORD_TOKEN, DISCORD_CLIENT_ID, DISCORD_GUILD_ID } = process.env;

if (!DISCORD_TOKEN || !DISCORD_CLIENT_ID) {
  logger.error("DISCORD_TOKEN or DISCORD_CLIENT_ID is not set");
  process.exit(1);
}

const rest = new REST().setToken(DISCORD_TOKEN);
const commands = [groupsCommand.data.toJSON()];

(async () => {
  try {
    logger.info(`Deploying ${commands.length} command(s)...`);

    if (DISCORD_GUILD_ID) {
      await rest.put(Routes.applicationGuildCommands(DISCORD_CLIENT_ID, DISCORD_GUILD_ID), { body: commands });
      logger.info(`Commands deployed to guild ${DISCORD_GUILD_ID}`);
    } else {
      await rest.put(Routes.applicationCommands(DISCORD_CLIENT_ID), { body: commands });
      logger.info("Commands deployed globally");
    }
  } catch (err) {
    logger.error("Deploy failed", { error: err instanceof Error ? err.message : String(err) });
  }
})();
