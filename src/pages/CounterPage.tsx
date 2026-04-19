import { useState, useCallback } from 'react'

const STEPS = [1, 5, 10, 25, 50, 100] as const

export default function CounterPage() {
  const [count, setCount] = useState(0)
  const [selectedStep, setSelectedStep] = useState<number>(1)

  const handleIncrement = useCallback(() => {
    setCount(prev => prev + selectedStep)
  }, [selectedStep])

  const handleDecrement = useCallback(() => {
    setCount(prev => prev - selectedStep)
  }, [selectedStep])

  const handleReset = useCallback(() => {
    setCount(0)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center w-full mb-12 relative z-10">
      {/* Counter Display */}
      <div className="text-[8rem] md:text-[12rem] font-black tracking-tighter leading-none mb-8">
        {count}
      </div>

      {/* Primary Actions */}
      <div className="flex items-center justify-center gap-6 w-full max-w-sm">
        {/* Azalt Button */}
        <button
          onClick={handleDecrement}
          aria-label="Azalt"
          className="w-16 h-16 rounded-full bg-surface-container-highest text-primary flex items-center justify-center hover:opacity-90 active:scale-95 active:bg-surface-variant transition-all duration-200 ambient-shadow"
        >
          <span className="material-symbols-outlined text-3xl">remove</span>
        </button>

        {/* Arttır Button */}
        <button
          onClick={handleIncrement}
          aria-label="Arttır"
          className="w-24 h-24 rounded-full bg-primary-gradient text-on-primary flex items-center justify-center hover:opacity-90 active:scale-95 active:bg-primary-dim transition-all duration-200 ambient-shadow shadow-[0_20px_40px_rgba(70,71,211,0.2)]"
        >
          <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
        </button>
      </div>

      {/* Secondary Controls */}
      <div className="w-full max-w-sm flex flex-col gap-8 items-center z-10 mt-8">
        {/* Sıfırla Button */}
        <button
          onClick={handleReset}
          aria-label="Sıfırla"
          className="flex items-center gap-2 text-error font-medium text-sm tracking-widest uppercase hover:opacity-80 active:scale-95 transition-all py-2 px-4 rounded-full"
        >
          <span className="material-symbols-outlined text-xl">refresh</span>
          Sıfırla
        </button>

        {/* Step Selector */}
        <div className="w-full bg-surface-container-high rounded-full p-2 flex justify-between items-center ambient-shadow relative">
          {STEPS.map((step) => (
            <button
              key={step}
              onClick={() => setSelectedStep(step)}
              className={`w-10 h-10 rounded-md font-medium flex items-center justify-center z-10 relative transition-colors ${
                selectedStep === step
                  ? 'bg-surface-container-lowest shadow-sm text-primary font-bold'
                  : 'text-on-surface-variant hover:bg-surface-container-highest'
              }`}
            >
              {step}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}


