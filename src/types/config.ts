export interface Config {
  id: number;
  currency_code: string;
  currency_symbol: string;
  updated_at: string;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
}
