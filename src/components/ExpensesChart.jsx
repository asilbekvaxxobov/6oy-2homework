import { useMemo, useState } from 'react'
import data from '../data/expenses.json'

function getMaxAmount(items) {
  return Math.max(...items.map(i => i.amount))
}

export default function ExpensesChart() {
  const [active, setActive] = useState(null)
  const maxAmount = useMemo(() => getMaxAmount(data), [])

  const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1 

  return (
    <div className="grid grid-cols-7 gap-3 items-end h-56">
      {data.map((d, idx) => {
        const height = Math.round((d.amount / maxAmount) * 160) + 8
        const isToday = idx === todayIndex
        return (
          <div key={d.day} className="flex flex-col items-center gap-2">
            <div
              className={`relative w-8 rounded-md transition-all duration-200 cursor-pointer
                ${isToday ? 'bg-cyan hover:opacity-80' : 'bg-soft-red hover:opacity-80'}`}
              style={{ height }}
              onMouseEnter={() => setActive(idx)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(idx)}
              onBlur={() => setActive(null)}
              tabIndex={0}
              aria-label={`${d.day} spending $${d.amount}`}
            >
              {active === idx && (
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-dark-brown text-very-pale-orange text-xs font-bold px-2 py-1 rounded-md">
                  ${d.amount}
                </div>
              )}
            </div>
            <span className="text-xs text-medium-brown">{d.day}</span>
          </div>
        )
      })}
    </div>
  )
}