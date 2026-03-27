import { GuildMember } from "discord.js";
import { LERN_GROUPS, LernGroup } from "../config/groups.config";
import { logger } from "../utils/logger";

export interface RoleUpdateResult {
  added: LernGroup[];
  removed: LernGroup[];
  errors: { group: LernGroup; error: string }[];
}

export class RoleService {
  async syncRoles(member: GuildMember, selectedGroupIds: string[]): Promise<RoleUpdateResult> {
    const result: RoleUpdateResult = { added: [], removed: [], errors: [] };

    for (const group of LERN_GROUPS) {
      const shouldHave = selectedGroupIds.includes(group.id);
      const hasRole = member.roles.cache.has(group.roleId);

      if (shouldHave === hasRole) continue;

      try {
        if (shouldHave) {
          await member.roles.add(group.roleId);
          result.added.push(group);
          logger.role(member.id, member.user.username, "add", group.label);
        } else {
          await member.roles.remove(group.roleId);
          result.removed.push(group);
          logger.role(member.id, member.user.username, "remove", group.label);
        }
      } catch (err) {
        const error = err instanceof Error ? err.message : String(err);
        result.errors.push({ group, error });
        logger.error(`Failed to update role "${group.label}"`, { userId: member.id, error });
      }
    }

    return result;
  }

  getActiveGroups(member: GuildMember): LernGroup[] {
    return LERN_GROUPS.filter((g) => member.roles.cache.has(g.roleId));
  }
}
