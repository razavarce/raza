import { getTopCryptos } from '@/lib/api';
import CryptoCard from '@/components/CryptoCard';
import EducationCard from '@/components/EducationCard';

export default async function Home() {
  const cryptos = await getTopCryptos(8);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Bienvenido a CryptoStart
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Tu puerta de entrada al mundo de las criptomonedas. Aprende, explora y simula inversiones de forma segura y sencilla.
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="#dashboard"
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors"
              >
                Ver Mercado
              </a>
              <a
                href="/learn"
                className="bg-blue-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-800 transition-colors border-2 border-white/20"
              >
                Comenzar a Aprender
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Section */}
      <section id="dashboard" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Top Criptomonedas
            </h2>
            <p className="text-gray-600">
              Las criptomonedas más populares del mercado en tiempo real
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cryptos.map((crypto) => (
              <CryptoCard key={crypto.id} crypto={crypto} />
            ))}
          </div>
        </div>
      </section>

      {/* Education Preview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Aprende lo Básico
            </h2>
            <p className="text-gray-600">
              Guías sencillas para comenzar tu viaje en el mundo cripto
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <EducationCard
              title="¿Qué es una Criptomoneda?"
              description="Descubre qué son las criptomonedas, cómo funcionan y por qué están revolucionando el mundo financiero."
              level="Principiante"
            />
            <EducationCard
              title="Blockchain Explicado"
              description="Entiende la tecnología detrás de las criptomonedas de forma simple y visual."
              level="Principiante"
            />
            <EducationCard
              title="Cómo Invertir Seguro"
              description="Aprende las mejores prácticas para proteger tus inversiones y evitar riesgos comunes."
              level="Intermedio"
            />
          </div>

          <div className="text-center mt-10">
            <a
              href="/learn"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors"
            >
              Ver Todas las Guías
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Prueba Nuestro Simulador
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Practica inversiones sin riesgo. Aprende cómo funciona el mercado antes de invertir dinero real.
          </p>
          <a
            href="/simulator"
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors"
          >
            Ir al Simulador
          </a>
        </div>
      </section>
    </main>
  );
}
