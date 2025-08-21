import { useState } from 'react'

// Reusable search input component
export function SearchSection({ placeholder = "Search..." }: { placeholder?: string }) {
  const [searchTerm, setSearchTerm] = useState('')
  
  return (
    <div>
      <label className="block text-sm font-medium mb-2">Search:</label>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder={placeholder}
        className="w-full p-2 border border-gray-300 rounded"
      />
    </div>
  )
}

// Reusable filter dropdown component
export function FilterSection({ 
  options = [
    { value: 'all', label: 'All Categories' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'clothing', label: 'Clothing' },
    { value: 'books', label: 'Books' }
  ]
}: { 
  options?: { value: string; label: string }[] 
}) {
  const [filterCategory, setFilterCategory] = useState('all')
  
  return (
    <div>
      <label className="block text-sm font-medium mb-2">Filter:</label>
      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded"
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

// Reusable sort dropdown component
export function SortSection({ 
  options = [
    { value: 'asc', label: 'Price: Low to High' },
    { value: 'desc', label: 'Price: High to Low' }
  ]
}: { 
  options?: { value: string; label: string }[] 
}) {
  const [sortOrder, setSortOrder] = useState('asc')
  
  return (
    <div>
      <label className="block text-sm font-medium mb-2">Sort:</label>
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded"
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

// Reusable settings section component
export function SettingsSection({ 
  namePrefix = "theme"
}: { 
  namePrefix?: string 
}) {
  const [userSettings, setUserSettings] = useState({ theme: 'light', notifications: true })
  
  return (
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
            name={`${namePrefix}-light`}
            checked={userSettings.theme === 'light'}
            onChange={() => setUserSettings(prev => ({ ...prev, theme: 'light' }))}
            className="mr-2"
          />
          Light theme
        </label>
        <label className="flex items-center">
          <input
            type="radio"
            name={`${namePrefix}-dark`}
            checked={userSettings.theme === 'dark'}
            onChange={() => setUserSettings(prev => ({ ...prev, theme: 'dark' }))}
            className="mr-2"
          />
          Dark theme
        </label>
      </div>
    </div>
  )
}
