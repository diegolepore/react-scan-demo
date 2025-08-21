import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { 
  MemoizedExpensiveComponent,
  ExpensiveComponent,
  ColorPicker,
  DemoSection, 
  ObservationGuide, 
  InsightsSection 
} from '../components/demo'

export const Route = createFileRoute('/memo-fragility')({
  component: MemoFragilityDemo,
})

// 🔴 Example 1: Shows how memo can be effective but fragile
function MemoExample() {
  const [color, setColor] = useState('#ff0000')
  
  return (
    <DemoSection 
      title="React.memo Example" 
      variant="warning"
      description="This component is memoized, but it's fragile and easy to break"
    >
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Color:</label>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-16 h-8 border border-gray-300 rounded"
        />
        <span className="ml-2 text-sm">Current: {color}</span>
      </div>
      
      {/* 1️⃣ This component is memoized and won't re-render when color changes */}
      <MemoizedExpensiveComponent />

      {/* 2️⃣ This component is memoized but receives a new object which will cause it to re-render */}
      {/* <MemoizedExpensiveComponent style={{ backgroundColor: color }} /> */}

      {/* 3️⃣ Memoized components won't work as you might expect if they accept children.
            JSX is just syntactic sugar for React.createElement, which will create a new object 
            on every render. So, even though the <p> tag looks like it's the same to us, 
            it won't be the same reference. 
      */}
      {/* <MemoizedExpensiveComponent>
        <p>Hello there!</p>
      </MemoizedExpensiveComponent> */}

      
      <div className="mt-4 text-sm text-gray-600">
        <p>✅ <strong>Currently works:</strong> Component is memoized and doesn't re-render</p>
        <p>⚠️ <strong>But fragile:</strong> Adding any props with inline objects would break it</p>
      </div>
    </DemoSection>
  )
}

// ✅ Example 2: Better solution with composition  
function CompositionExample() {
  // GOTCHA: If we introduce state here (e.g. const [color, setColor] = useState('#ff0000'))
  // every change will re-render this component AND its children, including ExpensiveComponent.
  // We purposely keep state inside ColorPicker to keep ExpensiveComponent stable.
  return (
    <DemoSection 
      title="Better Solution: Composition" 
      variant="good"
      description="Uses component composition instead of memoization (in this case lifting content up)"
    >
      {/* If children are always the exact same references, React can short-circuit the render. Even if color changes, the ExpensiveTree will not re-render with it. */}
      <ColorPicker>
        <p className="mb-4">This text changes color, but the expensive component stays stable!</p>
        <ExpensiveComponent />
      </ColorPicker>
      
      <div className="mt-4 text-sm text-gray-600">
        <p>✅ <strong>Solution:</strong> Lift content up using composition</p>
        <p>🎯 <strong>Benefit:</strong> Expensive component stays stable as children</p>
        <p>📊 <strong>Result:</strong> No memoization needed, naturally optimized</p>
        <p className="mt-3 text-xs italic text-amber-700 bg-amber-50 border border-amber-200 rounded p-2">⚠️ <strong>Gotcha:</strong> If this component itself (CompositionExample) had state, every state change would re-render its children (including the expensive tree). The win comes from keeping state either lower (where it's needed) or higher while passing already-stable children. Composition helps only when the parent of the expensive part stays stable.</p>
      </div>
    </DemoSection>
  )
}

function MemoFragilityDemo() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">The Fragility of React.memo</h1>
        <p className="text-gray-700 mb-4">
          This demonstrates how React.memo can work but is fragile, and why composition 
          is often a better solution. Watch the React Scan highlights!
        </p>

        <div className="mb-4">
          <p className="text-gray-600 mb-4 text-sm italic">
            "The idea is to let component composition solve the problem for you, either by moving state down or lifting content up. This is brilliant because component composition is React's natural mental model."
          </p>
          <a className='text-blue-500 hover:underline mb-4' href="https://tkdodo.eu/blog/the-uphill-battle-of-memoization" target="_blank" rel="noopener noreferrer">
            Source: The Uphill Battle of Memoization ↗
          </a>
        </div>

        
        <ObservationGuide observations={[
          "React Scan: See which components re-render when you change colors",
          "Memo vs Composition: Compare the two approaches",
          "Code Complexity: Notice how composition is simpler",
          "Maintainability: Composition is harder to break accidentally"
        ]} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MemoExample />
        <CompositionExample />
      </div>
      
      <InsightsSection insights={[
        {
          title: "React.memo Challenges",
          variant: "warning",
          items: [
            "React.memo does an Object.is comparison per prop to decide re-render",
            "Great for primitives (string/number/boolean) but fragile for new object/array/function identities",
            "JSX children create new objects",
            "Easy to break accidentally with future changes"
          ]
        },
        {
          title: "Composition Benefits",
          variant: "good",
          items: [
            "Use component composition patterns",
            "Lift content up as children",
            "Move state closer to where it's needed", 
            "Consider external state management",
            "Avoid premature memoization",
            "Natural performance optimization"
          ]
        }
      ]} />
    </div>
  )
}
