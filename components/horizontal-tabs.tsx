"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface Tab {
  label: string
  value: string
}

interface HorizontalTabsProps {
  tabs: Tab[]
  defaultValue?: string
  onValueChange?: (value: string) => void
}

export default function HorizontalTabs({ tabs, defaultValue, onValueChange }: HorizontalTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultValue || tabs[0]?.value)

  const handleTabClick = (value: string) => {
    setActiveTab(value)
    onValueChange?.(value)
  }

  return (
    <div className="w-full overflow-x-auto">
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            className={cn(
              "whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors duration-200",
              activeTab === tab.value
                ? "border-b-2 border-orange-500 text-orange-600"
                : "text-gray-600 hover:text-gray-800 hover:border-gray-300",
            )}
            onClick={() => handleTabClick(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  )
}
