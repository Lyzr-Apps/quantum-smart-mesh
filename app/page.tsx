'use client'

import { useState, useEffect } from 'react'
import { FiDownload, FiPlay, FiSettings, FiLoader } from 'react-icons/fi'
import { FaCheck } from 'react-icons/fa'

type CalculatorState = {
  problemStatement: string
  monthlyUsers: number
  sessionsPerUser: number
  model: string
}

type ArchitectureAgent = {
  name: string
  type: string
  purpose: string
}

type UsageMetric = {
  metric: string
  value: string | number
}

type CostItem = {
  category: string
  description: string
  unitPrice: string
  quantity: string | number
  subtotal: string
}

type CalculatorResult = {
  architecture: {
    pattern: string
    agents: ArchitectureAgent[]
    components: string[]
  }
  usage: UsageMetric[]
  costs: CostItem[]
  summary: {
    monthlyTotal: string
    annualTotal: string
    costPerUserMonth: string
    costPerSession: string
  }
  recommendations: string[]
}

const SAMPLE_PROBLEM = 'Customer support chatbot with knowledge base for product documentation'
const SAMPLE_USERS = 2000
const SAMPLE_SESSIONS = 10
const SAMPLE_MODEL = 'GPT-5 Mini'

const MANAGER_AGENT_ID = '6942c17d707dd1e4d8ed3684'

const sampleResult: CalculatorResult = {
  architecture: {
    pattern: 'Multi-Agent Orchestration with Knowledge Retrieval',
    agents: [
      {
        name: 'Request Router',
        type: 'Routing Agent',
        purpose: 'Analyzes user queries and routes to appropriate specialist agents'
      },
      {
        name: 'Knowledge Base Retriever',
        type: 'Retrieval Agent',
        purpose: 'Fetches relevant documentation from product knowledge base'
      },
      {
        name: 'Response Generator',
        type: 'LLM Agent',
        purpose: 'Generates contextual responses using retrieved knowledge'
      }
    ],
    components: ['3 Agents', '1 Knowledge Base', '5 Tools']
  },
  usage: [
    { metric: 'Total Users', value: '2,000' },
    { metric: 'Sessions per User', value: '10' },
    { metric: 'Total Sessions', value: '20,000' },
    { metric: 'API Calls per Session', value: '4' },
    { metric: 'Total API Calls', value: '80,000' },
    { metric: 'KB Retrievals per Session', value: '2' },
    { metric: 'Total KB Retrievals', value: '40,000' },
    { metric: 'Tokens per Session', value: '1,500' },
    { metric: 'Total Monthly Tokens', value: '30,000,000' }
  ],
  costs: [
    {
      category: 'Agents',
      description: 'Multi-agent orchestration',
      unitPrice: '$0.10',
      quantity: '20,000',
      subtotal: '$2,000'
    },
    {
      category: 'API Calls',
      description: 'Agent API executions',
      unitPrice: '$0.001',
      quantity: '80,000',
      subtotal: '$80'
    },
    {
      category: 'Tokens',
      description: 'LLM token consumption (GPT-5 Mini)',
      unitPrice: '$0.00006',
      quantity: '30,000,000',
      subtotal: '$1,800'
    },
    {
      category: 'Knowledge Base',
      description: 'KB storage and retrievals',
      unitPrice: '$0.0001',
      quantity: '40,000',
      subtotal: '$4'
    },
    {
      category: 'Tools',
      description: 'Integrated tool calls',
      unitPrice: '$0.002',
      quantity: '30,000',
      subtotal: '$60'
    },
    {
      category: 'Memory',
      description: 'Session memory storage',
      unitPrice: '$0.001',
      quantity: '20,000',
      subtotal: '$20'
    }
  ],
  summary: {
    monthlyTotal: '$3,964',
    annualTotal: '$47,568',
    costPerUserMonth: '$1.98',
    costPerSession: '$0.20'
  },
  recommendations: [
    'Consider batch processing for non-interactive queries to reduce per-session token usage',
    'Implement caching for frequently accessed knowledge base articles to reduce KB retrieval costs',
    'Monitor session duration and optimize prompt engineering to reduce token consumption',
    'Consider pricing tier discount for annual commitment - potential 15% savings',
    'Implement rate limiting to prevent token waste from duplicate requests'
  ]
}

function InputPanel({ state, setState, loading, onCalculate, onAdjust }: {
  state: CalculatorState
  setState: (state: CalculatorState) => void
  loading: boolean
  onCalculate: () => void
  onAdjust: () => void
}) {
  const charCount = state.problemStatement.length
  const charLimit = 500

  return (
    <div className="w-2/5 bg-white border-r border-gray-200 p-8 overflow-y-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Lyzr</h1>
      <p className="text-gray-600 mb-8">Credit Calculator</p>

      {/* Problem Statement Card */}
      <div className="mb-8">
        <label className="block text-sm font-bold text-gray-900 mb-2">
          Problem Statement
        </label>
        <textarea
          value={state.problemStatement}
          onChange={(e) => {
            const value = e.target.value.slice(0, charLimit)
            setState({ ...state, problemStatement: value })
          }}
          placeholder="Describe your app idea..."
          rows={6}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-900"
        />
        <div className="mt-2 text-xs text-gray-600">
          {charCount} / {charLimit} characters
        </div>
      </div>

      {/* Parameters Section */}
      <div className="mb-8 space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">
            Expected Monthly Users
          </label>
          <input
            type="number"
            value={state.monthlyUsers}
            onChange={(e) => setState({ ...state, monthlyUsers: Math.max(10, Math.min(1000000, Number(e.target.value) || 10)) })}
            min={10}
            max={1000000}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">
            Sessions per User
          </label>
          <input
            type="number"
            value={state.sessionsPerUser}
            onChange={(e) => setState({ ...state, sessionsPerUser: Math.max(1, Math.min(100, Number(e.target.value) || 1)) })}
            min={1}
            max={100}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">
            Model
          </label>
          <select
            value={state.model}
            onChange={(e) => setState({ ...state, model: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
          >
            <option>GPT-4.1</option>
            <option>GPT-5 Mini</option>
            <option>GPT-5 Nano</option>
          </select>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={onCalculate}
          disabled={loading || !state.problemStatement.trim()}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <FiLoader className="animate-spin" />
              Calculating...
            </>
          ) : (
            <>
              <FiPlay size={18} />
              Calculate Estimate
            </>
          )}
        </button>

        <button
          onClick={onAdjust}
          className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <FiSettings size={18} />
          Adjust Parameters
        </button>
      </div>
    </div>
  )
}

function ResultsPanel({ result, loading }: {
  result: CalculatorResult | null
  loading: boolean
}) {
  if (loading) {
    return (
      <div className="w-3/5 bg-gray-50 p-8 overflow-y-auto flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin mb-4">
            <FiLoader size={40} className="text-blue-500" />
          </div>
          <p className="text-gray-600 font-medium">Analyzing requirements...</p>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="w-3/5 bg-gray-50 p-8 overflow-y-auto flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Results will appear here</p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-3/5 bg-gray-50 p-8 overflow-y-auto">
      {/* Architecture Panel */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Architecture</h2>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">{result.architecture.pattern}</h3>

          <div className="space-y-3 mb-6">
            {result.architecture.agents.map((agent, i) => (
              <div key={i} className="border border-gray-200 rounded p-3 bg-gray-50">
                <p className="font-bold text-gray-900">{agent.name}</p>
                <p className="text-xs text-blue-600 font-medium">{agent.type}</p>
                <p className="text-sm text-gray-600 mt-1">{agent.purpose}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            {result.architecture.components.map((comp, i) => (
              <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                {comp}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Usage Projections Table */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Usage Projections</h2>
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Metric</th>
                <th className="px-6 py-3 text-right text-sm font-bold text-gray-900">Value</th>
              </tr>
            </thead>
            <tbody>
              {result.usage.map((item, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-3 text-sm text-gray-900">{item.metric}</td>
                  <td className="px-6 py-3 text-right text-sm font-mono text-gray-900">{item.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cost Breakdown Table */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Cost Breakdown</h2>
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Category</th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Description</th>
                <th className="px-4 py-3 text-right text-sm font-bold text-gray-900">Unit Price</th>
                <th className="px-4 py-3 text-right text-sm font-bold text-gray-900">Quantity</th>
                <th className="px-4 py-3 text-right text-sm font-bold text-gray-900">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {result.costs.map((item, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-4 py-3 text-sm font-bold text-gray-900">{item.category}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{item.description}</td>
                  <td className="px-4 py-3 text-right text-sm font-mono text-gray-900">{item.unitPrice}</td>
                  <td className="px-4 py-3 text-right text-sm font-mono text-gray-900">{typeof item.quantity === 'number' ? item.quantity.toLocaleString() : item.quantity}</td>
                  <td className="px-4 py-3 text-right text-sm font-bold text-gray-900">{item.subtotal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Card */}
      <div className="mb-8 bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Summary</h2>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Monthly Total</p>
            <p className="text-3xl font-bold text-blue-500">{result.summary.monthlyTotal}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Annual Total</p>
            <p className="text-3xl font-bold text-gray-900">{result.summary.annualTotal}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Cost per User/Month</p>
            <p className="text-lg font-bold text-gray-900">{result.summary.costPerUserMonth}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Cost per Session</p>
            <p className="text-lg font-bold text-gray-900">{result.summary.costPerSession}</p>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="mb-8 bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recommendations</h2>
        <ul className="space-y-3">
          {result.recommendations.map((rec, i) => (
            <li key={i} className="flex gap-3">
              <FaCheck className="text-green-500 mt-1 flex-shrink-0" size={16} />
              <span className="text-sm text-gray-700">{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Export Button */}
      <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 mb-8">
        <FiDownload size={18} />
        Export PDF
      </button>
    </div>
  )
}

export default function HomePage() {
  const [state, setState] = useState<CalculatorState>({
    problemStatement: SAMPLE_PROBLEM,
    monthlyUsers: SAMPLE_USERS,
    sessionsPerUser: SAMPLE_SESSIONS,
    model: SAMPLE_MODEL
  })

  const [result, setResult] = useState<CalculatorResult | null>(sampleResult)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleCalculate = async () => {
    if (!state.problemStatement.trim()) return

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemStatement: state.problemStatement,
          monthlyUsers: state.monthlyUsers,
          sessionsPerUser: state.sessionsPerUser,
          model: state.model,
          agent_id: MANAGER_AGENT_ID
        })
      })

      const data = await response.json()

      if (data.success) {
        const agentResponse = data.response
        setResult(agentResponse.result || sampleResult)
      } else {
        setError(data.error || 'Failed to calculate estimate')
        setResult(sampleResult)
      }
    } catch (err) {
      console.error('Error:', err)
      setError('Network error - showing sample data')
      setResult(sampleResult)
    } finally {
      setLoading(false)
    }
  }

  const handleAdjust = () => {
    setResult(null)
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 flex items-center px-8 z-50">
        <div>
          <p className="text-sm font-bold text-gray-600">LYZR</p>
          <p className="text-sm text-gray-500">Credit Calculator</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full pt-16 flex">
        <InputPanel
          state={state}
          setState={setState}
          loading={loading}
          onCalculate={handleCalculate}
          onAdjust={handleAdjust}
        />
        <ResultsPanel result={result} loading={loading} />
      </div>

      {/* Error Message */}
      {error && (
        <div className="fixed bottom-4 right-4 bg-red-50 border border-red-200 rounded-lg p-4 max-w-sm">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}
    </div>
  )
}
