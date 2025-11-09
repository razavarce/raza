import Image from 'next/image';
import Link from 'next/link';
import { CryptoData, formatPrice } from '@/lib/api';

interface CryptoCardProps {
  crypto: CryptoData;
}

export default function CryptoCard({ crypto }: CryptoCardProps) {
  const isPositive = crypto.price_change_percentage_24h >= 0;
  
  return (
    <Link href={`/crypto/${crypto.id}`}>
      <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-blue-200 cursor-pointer">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <Image
                src={crypto.image}
                alt={crypto.name}
                fill
                className="rounded-full"
              />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">{crypto.name}</h3>
              <p className="text-gray-500 text-sm uppercase">{crypto.symbol}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">
              {formatPrice(crypto.current_price)}
            </p>
            <p className={`text-sm font-medium mt-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? '+' : ''}{crypto.price_change_percentage_24h.toFixed(2)}%
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500 mb-1">Rango de Mercado</p>
            <p className="text-sm font-semibold text-gray-900">#{crypto.market_cap_rank}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Cap. de Mercado</p>
            <p className="text-sm font-semibold text-gray-900">
              ${(crypto.market_cap / 1e9).toFixed(2)}B
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
