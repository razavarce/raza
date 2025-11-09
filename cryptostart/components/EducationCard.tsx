interface EducationCardProps {
  title: string;
  description: string;
  level: 'Principiante' | 'Intermedio' | 'Avanzado';
}

export default function EducationCard({ title, description, level }: EducationCardProps) {
  const levelColors = {
    'Principiante': 'bg-green-100 text-green-700',
    'Intermedio': 'bg-yellow-100 text-yellow-700',
    'Avanzado': 'bg-red-100 text-red-700',
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <span className={`text-xs font-medium px-3 py-1 rounded-full ${levelColors[level]}`}>
          {level}
        </span>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
