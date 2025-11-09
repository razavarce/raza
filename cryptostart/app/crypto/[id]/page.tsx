import { getCryptoDetail, getCryptoChart, formatPrice } from '@/lib/api';
import Image from 'next/image';
import Link from 'next/link';
import PriceChart from '@/components/PriceChart';

interface CryptoDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CryptoDetailPage({ params }: CryptoDetailPageProps) {
  const { id } = await params;
  const [crypto, chartData] = await Promise.all([
    getCryptoDetail(id),
    getCryptoChart(id, 7),
  ]);

  if (!crypto) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Criptomoneda no encontrada
          </h1>
          <Link href="/" className="text-blue-600 hover:underline">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  const currentPrice = crypto.market_data?.current_price.usd || crypto.current_price;
  const priceChange24h = crypto.market_data?.price_change_percentage_24h || crypto.price_change_percentage_24h;
  const priceChange7d = crypto.market_data?.price_change_percentage_7d || 0;
  const priceChange30d = crypto.market_data?.price_change_percentage_30d || 0;
  const marketCap = crypto.market_data?.market_cap.usd || crypto.market_cap;
  const volume = crypto.market_data?.total_volume.usd || crypto.total_volume;

  const isPositive = priceChange24h >= 0;
  const chartPrices = chartData?.prices.map(([, price]) => price) || [];

  return (
    <main className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6 font-medium"
        >
          ← Volver al inicio
        </Link>

        {/* Header */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16">
                <Image
                  src={crypto.image}
                  alt={crypto.name}
                  fill
                  className="rounded-full"
                />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{crypto.name}</h1>
                <p className="text-gray-500 text-lg uppercase">{crypto.symbol}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-gray-900">
                {formatPrice(currentPrice)}
              </p>
              <p className={`text-lg font-medium mt-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {isPositive ? '+' : ''}{priceChange24h.toFixed(2)}% (24h)
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Gráfico de Precio (7 días)
              </h2>
              {chartPrices.length > 0 ? (
                <PriceChart data={chartPrices} color={isPositive ? '#10b981' : '#ef4444'} />
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-500">
                  No hay datos de gráfico disponibles
                </div>
              )}
            </div>

            {/* Description */}
            {crypto.description?.en && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mt-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Acerca de {crypto.name}
                </h2>
                <div
                  className="text-gray-600 leading-relaxed prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{
                    __html: crypto.description.en.split('. ').slice(0, 3).join('. ') + '.',
                  }}
                />
              </div>
            )}
          </div>

          {/* Stats Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Estadísticas
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Rango de Mercado</span>
                  <span className="font-semibold text-gray-900">#{crypto.market_cap_rank}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Cap. de Mercado</span>
                  <span className="font-semibold text-gray-900">
                    ${(marketCap / 1e9).toFixed(2)}B
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Volumen 24h</span>
                  <span className="font-semibold text-gray-900">
                    ${(volume / 1e9).toFixed(2)}B
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Suministro Circulante</span>
                  <span className="font-semibold text-gray-900">
                    {(crypto.circulating_supply / 1e6).toFixed(2)}M
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Cambios de Precio
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">24 horas</span>
                  <span className={`font-semibold ${priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {priceChange24h >= 0 ? '+' : ''}{priceChange24h.toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">7 días</span>
                  <span className={`font-semibold ${priceChange7d >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {priceChange7d >= 0 ? '+' : ''}{priceChange7d.toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">30 días</span>
                  <span className={`font-semibold ${priceChange30d >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {priceChange30d >= 0 ? '+' : ''}{priceChange30d.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
