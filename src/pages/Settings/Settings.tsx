import { useEffect, useState, useRef } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useConfigStore } from '../../stores/configStore';
import { CURRENCIES } from '../../constants/currencies';
import { Check, Settings as SettingsIcon } from 'lucide-react';

export default function Settings() {
  const { config, fetchConfig, updateConfig } = useConfigStore();

  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [hasChanges, setHasChanges] = useState(false);
  const prevConfigRef = useRef(config);

  useEffect(() => {
    fetchConfig();
  }, [fetchConfig]);

  useEffect(() => {
    if (config && config !== prevConfigRef.current) {
      prevConfigRef.current = config;
      setSelectedCurrency(config.currency_code);
      setHasChanges(false);
    }
  }, [config]);

  const handleCurrencyChange = (code: string) => {
    setSelectedCurrency(code);
    setHasChanges(code !== config?.currency_code);
  };

  const handleSave = async () => {
    const currency = CURRENCIES.find((c) => c.code === selectedCurrency);
    if (currency) {
      await updateConfig(currency.code, currency.symbol);
      setHasChanges(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-graphite-900">Configuración</h2>
        <p className="text-graphite-500">Personaliza tu experiencia</p>
      </div>

      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-graphite-100 rounded-lg flex items-center justify-center">
            <SettingsIcon className="text-graphite-600" size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-graphite-900">Moneda</h3>
            <p className="text-sm text-graphite-500">Selecciona la moneda de tu aplicación</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CURRENCIES.map((currency) => (
            <button
              key={currency.code}
              onClick={() => handleCurrencyChange(currency.code)}
              className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all ${
                selectedCurrency === currency.code
                  ? 'border-green-500 bg-green-50'
                  : 'border-graphite-200 hover:border-graphite-300'
              }`}
            >
              <span className="text-2xl font-bold text-graphite-700">{currency.symbol}</span>
              <div className="text-left">
                <p className="font-medium text-graphite-900">{currency.code}</p>
                <p className="text-sm text-graphite-500">{currency.name}</p>
              </div>
              {selectedCurrency === currency.code && (
                <Check className="ml-auto text-green-500" size={20} />
              )}
            </button>
          ))}
        </div>

        {hasChanges && (
          <div className="flex justify-end mt-6 pt-4 border-t border-graphite-100">
            <Button onClick={handleSave}>Guardar Cambios</Button>
          </div>
        )}
      </Card>

      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-graphite-100 rounded-lg flex items-center justify-center">
            <span className="text-graphite-600">ℹ️</span>
          </div>
          <div>
            <h3 className="font-semibold text-graphite-900">Información</h3>
            <p className="text-sm text-graphite-500">Detalles de la aplicación</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between py-2 border-b border-graphite-100">
            <span className="text-graphite-600">Versión</span>
            <span className="font-medium text-graphite-900">0.1.0</span>
          </div>
          <div className="flex justify-between py-2 border-b border-graphite-100">
            <span className="text-graphite-600">Moneda actual</span>
            <span className="font-medium text-graphite-900">
              {config?.currency_code} ({config?.currency_symbol})
            </span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-graphite-600">Base de datos</span>
            <span className="font-medium text-graphite-900">Neon PostgreSQL</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
