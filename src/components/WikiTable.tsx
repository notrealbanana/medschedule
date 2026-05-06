import React from 'react';

const rows = [
  {
    time: 'Утро',
    icon: '🌅',
    type: 'Витамины группы B, витамин C, комплексы для энергии',
    how: 'После завтрака, запивая водой',
    note: 'Поддерживают бодрость и концентрацию',
    highlight: false,
  },
  {
    time: 'День',
    icon: '☀️',
    type: 'Мультивитаминные комплексы, минералы',
    how: 'Во время или после обеда',
    note: 'Совмещать с пищей для лучшего усвоения',
    highlight: true,
  },
  {
    time: 'Вечер',
    icon: '🌙',
    type: 'Восстанавливающие добавки',
    how: 'После лёгкого ужина',
    note: 'Помогают расслаблению и восстановлению',
    highlight: false,
  },
  {
    time: 'В любое время',
    icon: '⏰',
    type: 'Жирорастворимые витамины',
    how: 'Во время еды с жирами',
    note: 'Усваиваются лучше вместе с жирами',
    highlight: false,
  },
];

export function WikiTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-green-200 shadow-sm">
      <table className="w-full min-w-[540px] text-sm">
        <thead>
          <tr className="bg-primary text-white">
            <th className="px-4 py-3 text-left font-semibold">Время суток</th>
            <th className="px-4 py-3 text-left font-semibold">Тип добавки</th>
            <th className="px-4 py-3 text-left font-semibold">Как принимать</th>
            <th className="px-4 py-3 text-left font-semibold">Особенность приёма</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.time}
              className={`border-t border-green-100 ${
                row.highlight ? 'bg-green-100' : i % 2 === 0 ? 'bg-white' : 'bg-[#F1F8E9]'
              }`}
            >
              <td className="px-4 py-3 font-semibold text-green-800 whitespace-nowrap">
                <span className="mr-2">{row.icon}</span>
                {row.time}
              </td>
              <td className="px-4 py-3 text-gray-700">{row.type}</td>
              <td className="px-4 py-3 text-gray-600">{row.how}</td>
              <td className="px-4 py-3 text-gray-600 italic">{row.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
