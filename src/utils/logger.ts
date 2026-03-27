const ts = () => new Date().toISOString();

export const logger = {
  info: (msg: string, meta?: Record<string, unknown>) =>
    console.log(`\x1b[36m[INFO]\x1b[0m ${ts()} ${msg}`, meta ?? ""),

  warn: (msg: string, meta?: Record<string, unknown>) =>
    console.warn(`\x1b[33m[WARN]\x1b[0m ${ts()} ${msg}`, meta ?? ""),

  error: (msg: string, meta?: Record<string, unknown>) =>
    console.error(`\x1b[31m[ERROR]\x1b[0m ${ts()} ${msg}`, meta ?? ""),

  role: (userId: string, username: string, action: "add" | "remove", roleName: string) => {
    const icon = action === "add" ? "✅" : "❌";
    console.log(`\x1b[32m[ROLE]\x1b[0m ${ts()} ${icon} ${username} (${userId}) → ${action.toUpperCase()} "${roleName}"`);
  },
};
