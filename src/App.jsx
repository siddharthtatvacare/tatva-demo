import { useState } from 'react'
import { journey } from './journeyConfig'
import Sidebar from './components/Sidebar'
import VideoPlayer from './components/VideoPlayer'
import JourneyOverview from './components/JourneyOverview'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('overview')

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
    <div className="root">
      <div className="tab-bar">
        <div className="tab-brand">Tatva<span>Care</span></div>
        <div className="tab-list">
          <button
            className={`tab-btn${activeTab === 'overview' ? ' active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Journey Overview
          </button>
          <button
            className={`tab-btn${activeTab === 'demo' ? ' active' : ''}`}
            onClick={() => setActiveTab('demo')}
          >
            Interactive Demo
          </button>
        </div>
      </div>

      <div className="tab-content">
        {activeTab === 'overview' ? (
          <JourneyOverview />
        ) : (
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
        )}
      </div>
    </div>
  )
}

export default App
