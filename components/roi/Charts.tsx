'use client'

import { Assessment } from '@/lib/types'
import { formatCurrency } from '@/lib/utils'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

export default function Charts({ assessment }: { assessment: Assessment }) {
  const wasteData = [
    { name: 'Missed Calls', value: assessment['Missed Calls Cost'], color: '#EF4444' },
    { name: 'Slow Payments', value: assessment['Cash Flow Drag Cost'], color: '#F97316' },
    { name: 'Manual Work', value: assessment['Wasted Time Cost'], color: '#F59E0B' },
    { name: 'No-Shows', value: assessment['No-Show Cost'], color: '#EAB308' },
    { name: 'Slow Reviews', value: assessment['Review Gap Cost'], color: '#84CC16' },
  ]

  const comparisonData = [
    {
      name: 'Current State',
      value: assessment['Total Annual Waste'],
      fill: '#EF4444'
    },
    {
      name: 'With Ops Stack',
      value: assessment['Annual Value Recovered'],
      fill: '#10B981'
    },
  ]

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded shadow-lg">
          <p className="font-semibold">{payload[0].name}</p>
          <p className="text-lg text-red-600 font-bold">{formatCurrency(payload[0].value)}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Visual Breakdown</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {/* Pie Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Waste By Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={wasteData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {wasteData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Before vs After</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Bar dataKey="value" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 text-sm text-gray-600">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span>Current annual waste: {formatCurrency(assessment['Total Annual Waste'])}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>Annual value recovered (60%): {formatCurrency(assessment['Annual Value Recovered'])}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
