import { Link } from '@tanstack/react-router'

export default function Header() {
  return (
    <header className="p-4 flex gap-2 bg-white border-b border-gray-200 text-black">
      <nav className="flex flex-row gap-6">
        <div className="font-bold text-lg text-gray-800">
          React Performance Demos
        </div>
        
        <div className="flex gap-4 items-center">
          <div className="px-2 font-medium">
            <Link 
              to="/memo-fragility" 
              className="text-blue-600 hover:text-blue-800 hover:underline"
              activeProps={{ className: "text-blue-800 underline" }}
            >
              Memo Fragility
            </Link>
          </div>
          
          <div className="px-2 font-medium">
            <Link 
              to="/lift-content-up" 
              className="text-blue-600 hover:text-blue-800 hover:underline"
              activeProps={{ className: "text-blue-800 underline" }}
            >
              Lift Content Up
            </Link>
          </div>
          
          <div className="px-2 font-medium">
            <Link 
              to="/move-state-down" 
              className="text-blue-600 hover:text-blue-800 hover:underline"
              activeProps={{ className: "text-blue-800 underline" }}
            >
              Move State Down
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
