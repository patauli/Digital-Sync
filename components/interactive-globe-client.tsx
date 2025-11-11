"use client"

import dynamic from "next/dynamic"
import { Suspense } from "react"

const InteractiveGlobe = dynamic(
  () => import("./interactive-globe").then((mod) => ({ default: mod.InteractiveGlobe })),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-96 bg-gradient-to-br from-teal-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 rounded-lg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading Interactive Globe...</p>
        </div>
      </div>
    ),
  },
)

export default function InteractiveGlobeClient() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-96 bg-gradient-to-br from-teal-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading Interactive Globe...</p>
          </div>
        </div>
      }
    >
      <InteractiveGlobe />
    </Suspense>
  )
}
