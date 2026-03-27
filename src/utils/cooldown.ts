export class CooldownManager {
  private readonly cooldowns = new Map<string, number>();

  constructor(private readonly durationMs: number) {}

  getRemainingSeconds(userId: string): number {
    const lastUsed = this.cooldowns.get(userId);
    if (!lastUsed) return 0;

    const elapsed = Date.now() - lastUsed;
    if (elapsed >= this.durationMs) {
      this.cooldowns.delete(userId);
      return 0;
    }

    return Math.ceil((this.durationMs - elapsed) / 1000);
  }

  set(userId: string): void {
    this.cooldowns.set(userId, Date.now());
  }
}
