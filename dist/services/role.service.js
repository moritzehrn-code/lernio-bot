"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleService = void 0;
const groups_config_1 = require("../config/groups.config");
const logger_1 = require("../utils/logger");
class RoleService {
    async syncRoles(member, selectedGroupIds) {
        const result = { added: [], removed: [], errors: [] };
        for (const group of groups_config_1.LERN_GROUPS) {
            const shouldHave = selectedGroupIds.includes(group.id);
            const hasRole = member.roles.cache.has(group.roleId);
            if (shouldHave === hasRole)
                continue;
            try {
                if (shouldHave) {
                    await member.roles.add(group.roleId);
                    result.added.push(group);
                    logger_1.logger.role(member.id, member.user.username, "add", group.label);
                }
                else {
                    await member.roles.remove(group.roleId);
                    result.removed.push(group);
                    logger_1.logger.role(member.id, member.user.username, "remove", group.label);
                }
            }
            catch (err) {
                const error = err instanceof Error ? err.message : String(err);
                result.errors.push({ group, error });
                logger_1.logger.error(`Failed to update role "${group.label}"`, { userId: member.id, error });
            }
        }
        return result;
    }
    getActiveGroups(member) {
        return groups_config_1.LERN_GROUPS.filter((g) => member.roles.cache.has(g.roleId));
    }
}
exports.RoleService = RoleService;
