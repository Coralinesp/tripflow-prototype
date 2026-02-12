"use client"

interface BudgetDonutProps {
  percentage: number
  categories: { name: string; color: string; amount: number }[]
}

export function BudgetDonut({ percentage, categories }: BudgetDonutProps) {
  const total = categories.reduce((s, c) => s + c.amount, 0)
  const size = 100
  const strokeWidth = 14
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  let cumulativeOffset = 0
  const segments = categories.map((cat) => {
    const catPercentage = total > 0 ? cat.amount / total : 0
    const dashArray = catPercentage * circumference
    const dashOffset = -cumulativeOffset
    cumulativeOffset += dashArray
    return { ...cat, dashArray, dashOffset, catPercentage }
  })

  const remainingPercent = 1 - (total > 0 ? Math.min(cumulativeOffset / circumference, 1) : 0)

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
        />
        {segments.map((seg, i) => (
          <circle
            key={i}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${seg.dashArray} ${circumference - seg.dashArray}`}
            strokeDashoffset={seg.dashOffset}
            strokeLinecap="butt"
          />
        ))}
        {remainingPercent > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#d1d5db"
            strokeWidth={strokeWidth}
            strokeDasharray={`${remainingPercent * circumference} ${(1 - remainingPercent) * circumference}`}
            strokeDashoffset={-cumulativeOffset}
            strokeLinecap="butt"
          />
        )}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold text-foreground">{percentage}%</span>
      </div>
    </div>
  )
}
