import { Assessment, WasteCategory } from '@/lib/types'
import { formatCurrency, formatNumber, formatPercent } from '@/lib/utils'

export default function BreakdownCards({ assessment }: { assessment: Assessment }) {
  const categories: WasteCategory[] = [
    {
      name: 'Missed Calls',
      cost: assessment['Missed Calls Cost'],
      icon: '📞',
      description: 'When a homeowner needs help, they call 3 contractors. First to respond gets the job.',
      details: [
        { label: 'Missed calls per week', value: assessment['Missed Calls Per Week'] },
        { label: 'Missed calls per year', value: formatNumber(assessment['Missed Calls Per Year']) },
        { label: 'Conversion rate', value: formatPercent(assessment['Conversion Rate']) },
        { label: 'Missed jobs per year', value: formatNumber(assessment['Missed Jobs Per Year']) },
        { label: 'Average job value', value: formatCurrency(assessment['Average Job Value']) },
      ]
    },
    {
      name: 'Slow Payments',
      cost: assessment['Cash Flow Drag Cost'],
      icon: '💰',
      description: 'Getting paid 30+ days late kills cash flow. You could invest, hire, or buy materials during that time.',
      details: [
        { label: 'Current time to payment', value: `${assessment['Current Time To Payment (Days)']} days` },
        { label: 'Target time to payment', value: `${assessment['Target Time To Payment (Days)']} days` },
        { label: 'Payment delay', value: `${assessment['Payment Delay (Days)']} days` },
        { label: 'Outstanding balance', value: formatCurrency(assessment['Outstanding Balance']) },
        { label: 'Opportunity cost', value: formatPercent(assessment['Opportunity Cost Percent']) },
      ]
    },
    {
      name: 'Manual Busywork',
      cost: assessment['Wasted Time Cost'],
      icon: '⏰',
      description: 'Time spent on invoicing, follow-ups, and reminders is time not spent closing deals or doing great work.',
      details: [
        { label: 'Admin hours per week', value: assessment['Admin Hours Per Week'] },
        { label: 'Admin hours per year', value: formatNumber(assessment['Admin Hours Per Year']) },
        { label: 'Owner hourly rate', value: formatCurrency(assessment['Owner Hourly Rate']) },
      ]
    },
    {
      name: 'No-Shows',
      cost: assessment['No-Show Cost'],
      icon: '📅',
      description: 'No-shows waste your time and cost you money. Each one is lost revenue plus wasted labor.',
      details: [
        { label: 'No-shows per month', value: assessment['No-Shows Per Month'] },
        { label: 'No-shows per year', value: formatNumber(assessment['No-Shows Per Year']) },
        { label: 'Lost revenue per no-show', value: formatCurrency(assessment['Lost Revenue Per No-Show']) },
      ]
    },
    {
      name: 'Slow Review Growth',
      cost: assessment['Review Gap Cost'],
      icon: '⭐',
      description: 'Each review generates 1-2 jobs per year through referrals. Not asking consistently costs you referrals.',
      details: [
        { label: 'Current reviews per month', value: assessment['Current Reviews Per Month'] },
        { label: 'Target reviews per month', value: assessment['Target Reviews Per Month'] },
        { label: 'Review gap per year', value: formatNumber(assessment['Review Gap Per Year']) },
        { label: 'Jobs per review', value: assessment['Jobs Per Review'] },
        { label: 'Jobs lost per year', value: formatNumber(assessment['Jobs Lost Per Year']) },
      ]
    },
  ]

  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Where The Money Goes</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <div
            key={category.name}
            className="bg-white rounded-lg shadow-md border-2 border-red-200 p-6 hover:shadow-lg transition"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900">{category.name}</h3>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-red-600">
                  {formatCurrency(category.cost)}
                </div>
                <div className="text-xs text-gray-500">per year</div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">{category.description}</p>
            <details className="text-sm">
              <summary className="cursor-pointer text-blue-600 hover:text-blue-800 font-medium">
                Show calculation
              </summary>
              <div className="mt-3 space-y-1 text-gray-600 border-t pt-3">
                {category.details.map((detail) => (
                  <div key={detail.label} className="flex justify-between">
                    <span>{detail.label}:</span>
                    <span className="font-medium">{detail.value}</span>
                  </div>
                ))}
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  )
}
