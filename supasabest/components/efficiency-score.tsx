interface EfficiencyScoreProps {
  score: number
}

export function EfficiencyScore({ score }: EfficiencyScoreProps) {
  const getColor = (score: number) => {
    if (score >= 90) return "text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-950"
    if (score >= 80) return "text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-950"
    if (score >= 70) return "text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-950"
    return "text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-950"
  }

  return <div className={`px-3 py-2 rounded-lg font-semibold text-sm ${getColor(score)}`}>{score}% Match</div>
}
