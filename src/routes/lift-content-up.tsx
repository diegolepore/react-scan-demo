import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { 
  ExpensiveComponent, 
  ColorPicker, 
  DemoSection, 
  ObservationGuide, 
  InsightsSection 
} from '../components/demo'

export const Route = createFileRoute('/lift-content-up')({
  component: LiftContentUpDemo,
})

// 🔴 BAD EXAMPLE: ExpensiveComponent re-renders when color changes
function BadExample() {
  const [color, setColor] = useState('red')
  
  return (
    <DemoSection 
      title="Bad Example (Everything Re-renders)" 
      variant="bad"
      description="State lives in the same component as the expensive component"
    >
      <div style={{ color }}>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">
            Pick a color:
          </label>
          <input
            type="color"
            value={color}
            onChange={(event) => setColor(event.target.value)}
            className="w-16 h-8 border border-gray-300 rounded"
          />
          <span className="ml-2 text-sm">Current color: {color}</span>
        </div>
        <p className="mb-4">Hello, world! This text changes color.</p>
        <ExpensiveComponent />
      </div>
      <div className="mt-4 text-sm text-gray-600">
        <p>🔥 <strong>Problem:</strong> When color changes, everything re-renders including the expensive component</p>
        <p>📈 <strong>Result:</strong> Poor performance on every interaction</p>
      </div>
    </DemoSection>
  )
}

// ✅ GOOD EXAMPLE: ExpensiveComponent doesn't re-render when color changes
function GoodExample() {
  return (
    <DemoSection 
      title="Good Example (Lifted Content Up)" 
      variant="good"
      description="Content is lifted up as children to prevent unnecessary re-renders"
    >
      <ColorPicker>
        <p className="mb-4">Hello, world! This text changes color.</p>
        <ExpensiveComponent />
      </ColorPicker>
      <div className="mt-4 text-sm text-gray-600">
        <p>✅ <strong>Solution:</strong> Expensive component is passed as children</p>
        <p>📊 <strong>Result:</strong> Maintains same reference, no re-renders</p>
      </div>
    </DemoSection>
  )
}

function LiftContentUpDemo() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Lift Content Up Pattern</h1>
        <p className="text-gray-700 mb-4">
          This demonstrates how lifting content up can prevent unnecessary re-renders. 
          Watch the React Scan overlay and observe the performance difference!
        </p>
        
        <ObservationGuide observations={[
          "React Scan: Watch the red highlights when components re-render",
          "Performance: Notice the smoother interactions in the good example",
          "Code Structure: See how composition solves the problem naturally"
        ]} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BadExample />
        <GoodExample />
      </div>
      
      <InsightsSection insights={[
        {
          title: "Bad Example Impact",
          variant: "bad",
          items: [
            "State lives in the same component as the expensive tree",
            "When color changes, everything re-renders including the expensive component",
            "Poor performance on every user interaction",
            "Difficult to optimize without complex memoization"
          ]
        },
        {
          title: "Good Example Benefits", 
          variant: "good",
          items: [
            "Content is lifted up as children to the ColorPicker",
            "Expensive component maintains the same reference",
            "No re-renders when color changes",
            "Natural performance optimization through composition"
          ]
        }
      ]} />
    </div>
  )
}
