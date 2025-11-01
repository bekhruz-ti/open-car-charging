import type { TokenType } from "./tokens";

type Constructor<T = unknown> = new (...args: never[]) => T;

export class DIContainer {
  private instances = new Map<symbol, unknown>();
  private factories = new Map<symbol, Constructor>();

  register<T>(token: TokenType, factory: Constructor<T>): void {
    this.factories.set(token, factory);
  }

  resolve<T>(token: TokenType): T {
    // Return cached instance if exists
    if (this.instances.has(token)) {
      return this.instances.get(token) as T;
    }

    // Create new instance
    const Factory = this.factories.get(token);
    if (!Factory) {
      throw new Error(`No factory registered for token: ${String(token)}`);
    }

    const instance = new Factory();
    this.instances.set(token, instance);
    return instance as T;
  }

  clear(): void {
    this.instances.clear();
    this.factories.clear();
  }
}

// Global singleton container
export const container = new DIContainer();

