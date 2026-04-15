import { journey as defaultJourney } from '../journeyConfig'
import './Sidebar.css'

export default function Sidebar({ journey = defaultJourney, selectedStep, onStepSelect = () => {} }) {
  let stepCounter = 1

  return (
    <div className="sidebar">

      <div className="sidebar-scroll">
        {journey.map(phase => (
          <div key={phase.phase}>
            <div className={`phase-label ${phase.color}`}>{phase.phase}</div>
            {phase.steps.map(step => {
              const num = stepCounter++
              if (step.link) {
                return (
                  <a
                    key={step.id}
                    className={`step-cta ${phase.color}`}
                    href={step.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="step-number">{num}</div>
                    <div className="cta-content">
                      <div className="step-title">{step.title}</div>
                      <div className="cta-label">Navigate to demo →</div>
                    </div>
                  </a>
                )
              }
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
