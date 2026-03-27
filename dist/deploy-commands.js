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
const logger_1 = require("./utils/logger");
const { DISCORD_TOKEN, DISCORD_CLIENT_ID, DISCORD_GUILD_ID } = process.env;
if (!DISCORD_TOKEN || !DISCORD_CLIENT_ID) {
    logger_1.logger.error("DISCORD_TOKEN or DISCORD_CLIENT_ID is not set");
    process.exit(1);
}
const rest = new discord_js_1.REST().setToken(DISCORD_TOKEN);
const commands = [groupsCommand.data.toJSON()];
(async () => {
    try {
        logger_1.logger.info(`Deploying ${commands.length} command(s)...`);
        if (DISCORD_GUILD_ID) {
            await rest.put(discord_js_1.Routes.applicationGuildCommands(DISCORD_CLIENT_ID, DISCORD_GUILD_ID), { body: commands });
            logger_1.logger.info(`Commands deployed to guild ${DISCORD_GUILD_ID}`);
        }
        else {
            await rest.put(discord_js_1.Routes.applicationCommands(DISCORD_CLIENT_ID), { body: commands });
            logger_1.logger.info("Commands deployed globally");
        }
    }
    catch (err) {
        logger_1.logger.error("Deploy failed", { error: err instanceof Error ? err.message : String(err) });
    }
})();
