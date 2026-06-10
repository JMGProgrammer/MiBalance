import { sql } from './db';
import type { Config } from '../types/config';

const DEMO_CONFIG: Config = {
  id: 1,
  currency_code: 'USD',
  currency_symbol: '$',
  updated_at: '2026-06-08T00:00:00Z',
};

let localConfig = { ...DEMO_CONFIG };

export const configService = {
  async get(): Promise<Config> {
    if (!sql) {
      const saved = localStorage.getItem('mibalance_config');
      if (saved) return JSON.parse(saved);
      return localConfig;
    }

    try {
      const [result] = await sql`SELECT * FROM config LIMIT 1`;
      return (result as Config) || localConfig;
    } catch {
      return localConfig;
    }
  },

  async update(currencyCode: string, currencySymbol: string): Promise<Config> {
    if (!sql) {
      localConfig = { ...localConfig, currency_code: currencyCode, currency_symbol: currencySymbol, updated_at: new Date().toISOString() };
      localStorage.setItem('mibalance_config', JSON.stringify(localConfig));
      return localConfig;
    }

    const [result] = await sql`
      UPDATE config
      SET currency_code = ${currencyCode}, currency_symbol = ${currencySymbol}, updated_at = CURRENT_TIMESTAMP
      WHERE id = 1
      RETURNING *
    `;
    return result as Config;
  },
};
