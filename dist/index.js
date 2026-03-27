"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const discord_js_1 = require("discord.js");
const groupsCommand = __importStar(require("./commands/groups.command"));
const group_select_handler_1 = require("./handlers/group-select.handler");
const logger_1 = require("./utils/logger");
const client = new discord_js_1.Client({
    intents: [discord_js_1.GatewayIntentBits.Guilds, discord_js_1.GatewayIntentBits.GuildMembers],
});
const commands = new Map([["groups", groupsCommand]]);
client.once(discord_js_1.Events.ClientReady, (c) => {
    logger_1.logger.info(`Logged in as ${c.user.tag}`);
});
client.on(discord_js_1.Events.InteractionCreate, async (interaction) => {
    if (interaction.isChatInputCommand()) {
        const command = commands.get(interaction.commandName);
        if (!command)
            return;
        try {
            await command.execute(interaction);
        }
        catch (err) {
            logger_1.logger.error(`Command /${interaction.commandName} failed`, {
                error: err instanceof Error ? err.message : String(err),
            });
            const payload = { content: "Ein Fehler ist aufgetreten.", ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(payload);
            }
            else {
                await interaction.reply(payload);
            }
        }
        return;
    }
    if (interaction.isStringSelectMenu() && interaction.customId === "group_select") {
        await (0, group_select_handler_1.handleGroupSelect)(interaction);
    }
});
const token = process.env.DISCORD_TOKEN;
if (!token) {
    logger_1.logger.error("DISCORD_TOKEN is not set");
    process.exit(1);
}
client.login(token);
