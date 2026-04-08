import { useState } from 'react'
import { journey } from './journeyConfig'
import Sidebar from './components/Sidebar'
import VideoPlayer from './components/VideoPlayer'
import './App.css'

function App() {
  const firstStep = journey[0].steps[0]
  const [selectedStep, setSelectedStep] = useState(firstStep)
  const [selectedVariant, setSelectedVariant] = useState(
    firstStep.variants ? firstStep.variants[0].id : null
  )

  function handleStepSelect(step) {
    setSelectedStep(step)
    setSelectedVariant(step.variants ? step.variants[0].id : null)
  }

  function handleVariantSelect(variantId) {
    setSelectedVariant(variantId)
  }

  return (
    <div className="app">
      <Sidebar
        journey={journey}
        selectedStep={selectedStep}
        onStepSelect={handleStepSelect}
      />
      <VideoPlayer
        step={selectedStep}
        selectedVariant={selectedVariant}
        onVariantSelect={handleVariantSelect}
      />
    </div>
  )
}

export default App
