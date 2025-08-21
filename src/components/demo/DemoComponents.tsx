import { useState } from 'react'

// Reusable color picker component
export function ColorPicker({ 
  children, 
  label = "Pick a color:",
  defaultColor = "red" 
}: { 
  children: React.ReactNode
  label?: string
  defaultColor?: string
}) {
  const [color, setColor] = useState(defaultColor)
  
  return (
    <div style={{ color }}>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">
          {label}
        </label>
        <input
          type="color"
          value={color}
          onChange={(event) => setColor(event.target.value)}
          className="w-16 h-8 border border-gray-300 rounded"
        />
        <span className="ml-2 text-sm">Current color: {color}</span>
      </div>
      {children}
    </div>
  )
}

// Reusable demo section wrapper
export function DemoSection({ 
  title, 
  variant = "neutral",
  children,
  description
}: {
  title: string
  variant?: "good" | "bad" | "warning" | "neutral"
  children: React.ReactNode
  description?: string
}) {
  const variants = {
    good: "border-green-500 text-green-600",
    bad: "border-red-500 text-red-600", 
    warning: "border-yellow-500 text-yellow-600",
    neutral: "border-gray-500 text-gray-600"
  }
  
  const icons = {
    good: "✅",
    bad: "❌",
    warning: "🟡",
    neutral: "📋"
  }
  
  return (
    <div className={`p-6 border-2 rounded-lg ${variants[variant]}`}>
      <h3 className={`text-lg font-bold mb-4 ${variants[variant].split(' ')[1]}`}>
        {icons[variant]} {title}
      </h3>
      {description && (
        <p className="text-sm text-gray-600 mb-4">{description}</p>
      )}
      {children}
    </div>
  )
}

// Reusable insights/takeaways section
export function InsightsSection({ 
  title = "🎯 Key Insights:",
  insights 
}: {
  title?: string
  insights: {
    title: string
    variant: "good" | "bad" | "warning"
    items: string[]
  }[]
}) {
  const variants = {
    good: "text-green-600",
    bad: "text-red-600",
    warning: "text-yellow-600"
  }
  
  const icons = {
    good: "✅",
    bad: "❌", 
    warning: "⚠️"
  }
  
  return (
    <div className="mt-8 bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 className="font-semibold text-gray-800 mb-3">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-700">
        {insights.map((insight, index) => (
          <div key={index}>
            <h4 className={`font-semibold mb-2 ${variants[insight.variant]}`}>
              {icons[insight.variant]} {insight.title}:
            </h4>
            <ul className="space-y-1">
              {insight.items.map((item, itemIndex) => (
                <li key={itemIndex}>• {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

// Reusable observation guide
export function ObservationGuide({ 
  title = "📊 What to observe:",
  observations 
}: {
  title?: string
  observations: string[]
}) {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
      <h3 className="font-semibold text-blue-800 mb-2">{title}</h3>
      <ul className="text-sm text-blue-700 space-y-1">
        {observations.map((observation, index) => (
          <li key={index}>• {observation}</li>
        ))}
      </ul>
    </div>
  )
}

// Reusable reset button
export function ResetButton({ 
  onReset,
  label = "🔄 Reset All Render Counts"
}: {
  onReset: () => void
  label?: string
}) {
  return (
    <button
      onClick={onReset}
      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-6"
    >
      {label}
    </button>
  )
}
