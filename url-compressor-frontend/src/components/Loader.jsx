import React from 'react'
import { SpinnerCircular } from 'spinners-react'

function Loader() {
  return (
    <div className="flex justify-center items-center w-full h-[450px]">
      <div className="flex flex-col items-center gap-3">
        <SpinnerCircular 
          size={65}
          thickness={120}
          speed={100}
          color="#6366F1"         // Indigo-500
          secondaryColor="#E5E7EB" // Tailwind gray-200
        />
        <p className="text-sm font-medium text-slate-600 animate-pulse">
          Loading, please wait...
        </p>
      </div>
    </div>
  )
}

export default Loader
