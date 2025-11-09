'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface PortfolioItem {
  id: string;
  name: string;
  symbol: string;
  image: string;
  amount: number;
  buyPrice: number;
  currentPrice: number;
}

interface CryptoListItem {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
}

export default function SimulatorPage() {
  const [balance, setBalance] = useState(10000);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [selectedCrypto, setSelectedCrypto] = useState('');
  const [amount, setAmount] = useState('');
  const [cryptoList, setCryptoList] = useState<CryptoListItem[]>([]);

  useEffect(() => {
    fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1')
      .then(res => res.json())
      .then(data => setCryptoList(data))
      .catch(err => console.error('Error fetching cryptos:', err));
  }, []);

  const handleBuy = () => {
    const crypto = cryptoList.find(c => c.id === selectedCrypto);
    const amountNum = parseFloat(amount);

    if (!crypto || !amountNum || amountNum <= 0) {
      alert('Por favor selecciona una criptomoneda y cantidad válida');
      return;
    }

    const cost = amountNum * crypto.current_price;

    if (cost > balance) {
      alert('Saldo insuficiente');
      return;
    }

    setBalance(balance - cost);

    const existingItem = portfolio.find(item => item.id === crypto.id);
    if (existingItem) {
      setPortfolio(portfolio.map(item =>
        item.id === crypto.id
          ? {
              ...item,
              amount: item.amount + amountNum,
              buyPrice: ((item.buyPrice * item.amount) + (crypto.current_price * amountNum)) / (item.amount + amountNum),
            }
          : item
      ));
    } else {
      setPortfolio([
        ...portfolio,
        {
          id: crypto.id,
          name: crypto.name,
          symbol: crypto.symbol,
          image: crypto.image,
          amount: amountNum,
          buyPrice: crypto.current_price,
          currentPrice: crypto.current_price,
        },
      ]);
    }

    setAmount('');
    setSelectedCrypto('');
  };

  const handleSell = (id: string) => {
    const item = portfolio.find(p => p.id === id);
    if (!item) return;

    const value = item.amount * item.currentPrice;
    setBalance(balance + value);
    setPortfolio(portfolio.filter(p => p.id !== id));
  };

  const totalValue = portfolio.reduce((sum, item) => sum + (item.amount * item.currentPrice), 0);
  const totalPortfolio = balance + totalValue;
  const profit = totalPortfolio - 10000;

  return (
    <main className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Simulador de Portafolio
          </h1>
          <p className="text-gray-600">
            Practica inversiones sin riesgo. Comienza con $10,000 virtuales.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-gray-600 text-sm mb-1">Saldo Disponible</p>
            <p className="text-3xl font-bold text-gray-900">
              ${balance.toFixed(2)}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-gray-600 text-sm mb-1">Valor en Cripto</p>
            <p className="text-3xl font-bold text-gray-900">
              ${totalValue.toFixed(2)}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-gray-600 text-sm mb-1">Ganancia/Pérdida</p>
            <p className={`text-3xl font-bold ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {profit >= 0 ? '+' : ''}${profit.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Buy Section */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Comprar Criptomoneda
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Selecciona Criptomoneda
                </label>
                <select
                  value={selectedCrypto}
                  onChange={(e) => setSelectedCrypto(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Selecciona una opción</option>
                  {cryptoList.map(crypto => (
                    <option key={crypto.id} value={crypto.id}>
                      {crypto.name} ({crypto.symbol.toUpperCase()}) - ${crypto.current_price.toFixed(2)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cantidad
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              {selectedCrypto && amount && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Costo Total</p>
                  <p className="text-2xl font-bold text-gray-900">
                    ${(parseFloat(amount) * (cryptoList.find(c => c.id === selectedCrypto)?.current_price || 0)).toFixed(2)}
                  </p>
                </div>
              )}
              <button
                onClick={handleBuy}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Comprar
              </button>
            </div>
          </div>

          {/* Portfolio Section */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Tu Portafolio
            </h2>
            {portfolio.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">
                  Aún no tienes criptomonedas en tu portafolio.
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  ¡Comienza comprando tu primera cripto!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {portfolio.map(item => {
                  const currentValue = item.amount * item.currentPrice;
                  const investedValue = item.amount * item.buyPrice;
                  const itemProfit = currentValue - investedValue;
                  const profitPercent = (itemProfit / investedValue) * 100;

                  return (
                    <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="rounded-full"
                            />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{item.name}</p>
                            <p className="text-sm text-gray-500">{item.amount.toFixed(4)} {item.symbol.toUpperCase()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">${currentValue.toFixed(2)}</p>
                          <p className={`text-sm ${itemProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {itemProfit >= 0 ? '+' : ''}{profitPercent.toFixed(2)}%
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleSell(item.id)}
                        className="w-full bg-red-50 text-red-600 py-2 rounded-lg font-medium hover:bg-red-100 transition-colors"
                      >
                        Vender Todo
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-blue-50 rounded-2xl p-6 border border-blue-100">
          <h3 className="font-semibold text-blue-900 mb-2">
            💡 Recuerda
          </h3>
          <p className="text-blue-800 text-sm">
            Este es un simulador educativo. Los precios son reales pero el dinero es virtual. 
            Úsalo para practicar y aprender sobre inversiones en criptomonedas sin riesgo.
          </p>
        </div>
      </div>
    </main>
  );
}
