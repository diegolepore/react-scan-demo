import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { 
  ExpensiveComponent,
  SearchSection,
  FilterSection, 
  SortSection,
  SettingsSection,
  DemoSection,
  ObservationGuide,
  InsightsSection
} from '../components/demo'

export const Route = createFileRoute('/move-state-down')({
  component: MoveStateDownDemo,
})

//  BAD EXAMPLE: State at the top level causes everything to re-render
function BadExample() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [sortOrder, setSortOrder] = useState('asc')
  const [userSettings, setUserSettings] = useState({ theme: 'light', notifications: true })

  return (
    <DemoSection 
      title="Bad Example (State at Top Level)" 
      variant="bad"
      description="All state lives at the top level, causing unnecessary re-renders"
    >
      {/* All controls in one place - every change re-renders everything */}
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-2">Search:</label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products..."
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Filter:</label>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          >
            <option value="all">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="books">Books</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Sort:</label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          >
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Settings:</label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={userSettings.notifications}
                onChange={(e) => setUserSettings(prev => ({ ...prev, notifications: e.target.checked }))}
                className="mr-2"
              />
              Enable notifications
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="theme"
                checked={userSettings.theme === 'light'}
                onChange={() => setUserSettings(prev => ({ ...prev, theme: 'light' }))}
                className="mr-2"
              />
              Light theme
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="theme"
                checked={userSettings.theme === 'dark'}
                onChange={() => setUserSettings(prev => ({ ...prev, theme: 'dark' }))}
                className="mr-2"
              />
              Dark theme
            </label>
          </div>
        </div>
      </div>

      {/* These expensive components re-render for ANY state change */}
      <div className="space-y-4">
        <ExpensiveComponent />
        <ExpensiveComponent />
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p>🔥 <strong>Problem:</strong> Any input change re-renders ALL expensive components</p>
        <p>📈 <strong>Result:</strong> Typing in search is slow, every interaction is laggy</p>
      </div>
    </DemoSection>
  )
}

// ✅ GOOD EXAMPLE: State moved down to where it's actually needed
function GoodExample() {
  return (
    <DemoSection 
      title="Good Example (State Moved Down)" 
      variant="good"
      description="Each component manages its own state, isolating re-renders"
    >
      <div className="space-y-4 mb-6">
        <SearchSection />
        <FilterSection />
        <SortSection />
        <SettingsSection />
      </div>

      {/* These expensive components only render once - state changes don't affect them */}
      <div className="space-y-4">
        <ExpensiveComponent />
        <ExpensiveComponent />
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p>✅ <strong>Solution:</strong> Each section manages its own state</p>
        <p>📊 <strong>Result:</strong> Expensive components stay stable, interactions are smooth</p>
      </div>
    </DemoSection>
  )
}

function MoveStateDownDemo() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Move State Down Pattern</h1>
        <p className="text-gray-700 mb-4">
          This demonstrates how moving state closer to where it's used can prevent 
          unnecessary re-renders. Try interacting with the controls in both examples!
        </p>
        
        <ObservationGuide observations={[
          "Type in search boxes: Notice the performance difference",
          "Change filters/settings: Watch which components re-render", 
          "React Scan: See the red highlights showing re-renders",
          "Performance: Feel the difference in responsiveness"
        ]} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BadExample />
        <GoodExample />
      </div>
      
      <InsightsSection insights={[
        {
          title: "State at Top Level Problems",
          variant: "bad",
          items: [
            "Every state change triggers re-render of entire tree",
            "Typing in search becomes slow and laggy",
            "Expensive components re-render unnecessarily", 
            "Poor user experience with complex UIs",
            "Hard to optimize without complex memoization"
          ]
        },
        {
          title: "State Moved Down Benefits",
          variant: "good", 
          items: [
            "Each component manages only its own state",
            "Changes are isolated to specific components",
            "Expensive components remain stable",
            "Smooth, responsive user interactions",
            "Natural performance optimization"
          ]
        }
      ]} />
    </div>
  )
}
