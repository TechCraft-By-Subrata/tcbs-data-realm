import type { DataAdapter } from "@tcbs/core";

export interface RealmAdapterConfig {
  path: string;
  schemaVersion?: number;
}

export class RealmDataAdapter implements DataAdapter {
  constructor(private readonly config: RealmAdapterConfig) {}

  async connect(): Promise<void> {
    // Implementation will open Realm with the provided config.
    void this.config;
  }

  async disconnect(): Promise<void> {
    // Implementation will close Realm instance.
  }
}
