import { journey as defaultJourney } from '../journeyConfig'
import './Sidebar.css'

export default function Sidebar({ journey = defaultJourney, selectedStep, onStepSelect = () => {} }) {
  let stepCounter = 1

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand">
          Tatva<span>Practice</span>
        </div>
        <div className="sidebar-patient">Anita · 38F · Gynaecology</div>
      </div>

      <div className="sidebar-scroll">
        {journey.map(phase => (
          <div key={phase.phase}>
            <div className={`phase-label ${phase.color}`}>{phase.phase}</div>
            {phase.steps.map(step => {
              const num = stepCounter++
              const isActive = selectedStep?.id === step.id
              return (
                <div
                  key={step.id}
                  className={`step-row${isActive ? ' active' : ''}`}
                  onClick={() => onStepSelect(step)}
                >
                  <div className="step-number">{num}</div>
                  <div className="step-title">{step.title}</div>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
