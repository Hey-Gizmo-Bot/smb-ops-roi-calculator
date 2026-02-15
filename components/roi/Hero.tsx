import { Assessment } from '@/lib/types'
import { formatCurrency, formatDate } from '@/lib/utils'

export default function Hero({ assessment }: { assessment: Assessment }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
      <div className="text-center">
        <div className="text-sm text-gray-500 mb-2">
          Assessment Date: {formatDate(assessment.Date)}
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {assessment['Client Name']}
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          You're losing money to broken operations
        </p>
        <div className="inline-block bg-red-50 border-2 border-red-500 rounded-lg p-6">
          <div className="text-sm text-red-600 font-semibold uppercase mb-2">
            Total Annual Operational Waste
          </div>
          <div className="text-5xl md:text-7xl font-bold text-red-600">
            {formatCurrency(assessment['Total Annual Waste'])}
          </div>
          <div className="text-sm text-red-600 mt-2">
            per year
          </div>
        </div>
        <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
          Based on your call logs, payment data, and workflow analysis, we've identified 
          exactly where this waste is occurring—and how to fix it.
        </p>
      </div>
    </div>
  )
}
