import { memo } from 'react'

// Simple expensive component for all demos
import type { ReactNode } from 'react'

export function ExpensiveComponent({ children, style }: { children?: ReactNode, style?: React.CSSProperties }) {
  // Heavy computation to make re-renders very noticeable
  new Array(5000000)
    .fill(0)
    .map((_, i) => i * Math.random())
    .filter(x => x > 0.5)
    .reduce((acc, curr) => acc + curr, 0)

  
  return (
    <div style={style} className="p-4 bg-gray-100 border border-gray-300 rounded">
      <h4 className="font-semibold text-gray-800">💰 Expensive Component</h4>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {Array.from({ length: 9 }, (_, i) => (
          <div key={i} className="h-8 bg-blue-200 rounded flex items-center justify-center text-xs">
            Item {i + 1}
          </div>
        ))}
      </div>
      {children}
    </div>
  )
}

// Memoized version for memo demos
export const MemoizedExpensiveComponent = memo(ExpensiveComponent)
