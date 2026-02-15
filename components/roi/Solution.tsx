import { Assessment } from '@/lib/types'
import { formatCurrency, formatPercent, formatNumber } from '@/lib/utils'

export default function Solution({ assessment }: { assessment: Assessment }) {
  const packageDetails = {
    'Voice Agent': {
      description: 'AI phone answering + appointment booking + lead capture',
      features: ['24/7 phone answering', 'Appointment booking', 'Lead capture', 'Emergency routing', 'Call transcripts']
    },
    'The Ops Stack': {
      description: 'Voice + payment automation + workflows + reviews + dashboard',
      features: ['Everything in Voice Agent', 'Automated invoicing & reminders', 'Appointment reminders', 'Review requests & responses', 'Custom dashboard', 'Weekly reports']
    },
    'Enterprise Ops': {
      description: 'Complete ops transformation with dedicated support',
      features: ['Everything in Ops Stack', 'Dedicated ops manager', 'Custom workflows', 'Advanced integrations', 'Priority support', 'Weekly strategy calls']
    }
  }

  const pkg = packageDetails[assessment['Recommended Package']]

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg shadow-xl p-8 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Recommended Solution</h2>
          <p className="text-gray-300">Based on your operations analysis</p>
        </div>

        <div className="bg-white/10 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm text-gray-300 uppercase mb-1">Recommended Package</div>
              <h3 className="text-2xl font-bold">{assessment['Recommended Package']}</h3>
              <p className="text-gray-300 mt-1">{pkg.description}</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-300 mb-1">Monthly Investment</div>
              <div className="text-3xl font-bold">{formatCurrency(assessment['Monthly Investment'])}</div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-4 mt-4">
            <div className="text-sm text-gray-300 mb-2">What's included:</div>
            <ul className="grid gap-2 md:grid-cols-2">
              {pkg.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-300 mb-1">Annual Investment</div>
            <div className="text-2xl font-bold">{formatCurrency(assessment['Annual Investment'])}</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-300 mb-1">Annual Value Recovered</div>
            <div className="text-2xl font-bold text-green-400">{formatCurrency(assessment['Annual Value Recovered'])}</div>
            <div className="text-xs text-gray-400 mt-1">({formatPercent(assessment['Expected Recovery Percent'])} of waste)</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-300 mb-1">Net Benefit (Year 1)</div>
            <div className="text-2xl font-bold text-green-400">{formatCurrency(assessment['Net Benefit (Year 1)'])}</div>
          </div>
        </div>

        <div className="bg-green-500/20 border-2 border-green-500 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-green-300 uppercase mb-1">Return on Investment</div>
              <div className="text-4xl font-bold text-green-400">{formatPercent(assessment['ROI Percent'])}</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-green-300 uppercase mb-1">Payback Period</div>
              <div className="text-4xl font-bold text-green-400">{formatNumber(assessment['Payback (Days)'])} days</div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <a
            href="https://cal.com/smb-ops/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition"
          >
            Book Implementation Kickoff
          </a>
          <p className="text-sm text-gray-400 mt-4">
            30-day money-back guarantee • Month-to-month billing • Cancel anytime
          </p>
        </div>
      </div>
    </div>
  )
}
