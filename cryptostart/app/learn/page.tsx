import EducationCard from '@/components/EducationCard';

export default function LearnPage() {
  const guides = [
    {
      title: '¿Qué es una Criptomoneda?',
      description: 'Las criptomonedas son monedas digitales que utilizan criptografía para asegurar transacciones. Aprende cómo funcionan y por qué son importantes.',
      level: 'Principiante' as const,
    },
    {
      title: 'Blockchain: La Tecnología Base',
      description: 'El blockchain es un libro de contabilidad digital descentralizado. Descubre cómo esta tecnología revoluciona las finanzas.',
      level: 'Principiante' as const,
    },
    {
      title: 'Bitcoin: La Primera Criptomoneda',
      description: 'Bitcoin fue creado en 2009 y cambió el mundo financiero. Conoce su historia y por qué sigue siendo relevante.',
      level: 'Principiante' as const,
    },
    {
      title: 'Ethereum y Contratos Inteligentes',
      description: 'Ethereum permite crear aplicaciones descentralizadas. Aprende sobre contratos inteligentes y su potencial.',
      level: 'Intermedio' as const,
    },
    {
      title: 'Cómo Comprar tu Primera Cripto',
      description: 'Guía paso a paso para realizar tu primera compra de criptomonedas de forma segura en exchanges confiables.',
      level: 'Principiante' as const,
    },
    {
      title: 'Wallets: Guarda tus Criptos',
      description: 'Aprende sobre wallets calientes y frías, y cómo proteger tus activos digitales de forma segura.',
      level: 'Intermedio' as const,
    },
    {
      title: 'Análisis Técnico Básico',
      description: 'Introducción a gráficos, tendencias y patrones para tomar mejores decisiones de inversión.',
      level: 'Intermedio' as const,
    },
    {
      title: 'DeFi: Finanzas Descentralizadas',
      description: 'Explora el mundo de las finanzas descentralizadas, préstamos, staking y yield farming.',
      level: 'Avanzado' as const,
    },
    {
      title: 'NFTs: Tokens No Fungibles',
      description: 'Entiende qué son los NFTs, cómo funcionan y por qué están transformando el arte digital.',
      level: 'Intermedio' as const,
    },
    {
      title: 'Seguridad y Mejores Prácticas',
      description: 'Protege tus inversiones: autenticación de dos factores, phishing, y cómo evitar estafas comunes.',
      level: 'Principiante' as const,
    },
    {
      title: 'Impuestos y Regulación',
      description: 'Conoce las implicaciones fiscales de invertir en criptomonedas y cómo cumplir con las regulaciones.',
      level: 'Avanzado' as const,
    },
    {
      title: 'Estrategias de Inversión',
      description: 'HODL, trading, diversificación y gestión de riesgos para construir un portafolio sólido.',
      level: 'Avanzado' as const,
    },
  ];

  return (
    <main className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Centro de Aprendizaje
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Aprende todo sobre criptomonedas desde cero. Guías diseñadas para principiantes que quieren entender el mundo cripto.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
            <p className="text-green-100 text-sm mb-1">Nivel Principiante</p>
            <p className="text-3xl font-bold">
              {guides.filter(g => g.level === 'Principiante').length} Guías
            </p>
          </div>
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl p-6 text-white">
            <p className="text-yellow-100 text-sm mb-1">Nivel Intermedio</p>
            <p className="text-3xl font-bold">
              {guides.filter(g => g.level === 'Intermedio').length} Guías
            </p>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white">
            <p className="text-red-100 text-sm mb-1">Nivel Avanzado</p>
            <p className="text-3xl font-bold">
              {guides.filter(g => g.level === 'Avanzado').length} Guías
            </p>
          </div>
        </div>

        {/* Guides by Level */}
        <div className="space-y-12">
          {/* Principiante */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              🌱 Para Principiantes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides
                .filter(guide => guide.level === 'Principiante')
                .map((guide, index) => (
                  <EducationCard key={index} {...guide} />
                ))}
            </div>
          </section>

          {/* Intermedio */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              📈 Nivel Intermedio
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides
                .filter(guide => guide.level === 'Intermedio')
                .map((guide, index) => (
                  <EducationCard key={index} {...guide} />
                ))}
            </div>
          </section>

          {/* Avanzado */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              🚀 Nivel Avanzado
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides
                .filter(guide => guide.level === 'Avanzado')
                .map((guide, index) => (
                  <EducationCard key={index} {...guide} />
                ))}
            </div>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            ¿Listo para Practicar?
          </h2>
          <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
            Ahora que has aprendido lo básico, prueba nuestro simulador para poner en práctica tus conocimientos.
          </p>
          <a
            href="/simulator"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors"
          >
            Ir al Simulador
          </a>
        </div>
      </div>
    </main>
  );
}
