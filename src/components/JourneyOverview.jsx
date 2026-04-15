import { useState } from 'react'
import JourneyFlowchart from './JourneyFlowchart'
import './JourneyOverview.css'

const phases = [
  {
    id: 'opd',
    label: 'OPD',
    color: 'blue',
    steps: [
      { title: 'Appointment Booking',          agents: ['Appointment Agent'] },
      { title: 'Patient Check-in',             agents: [] },
      { title: 'AI Symptom Collection',        agents: ['Mira'] },
      { title: 'Doctor Consultation & Rx',     agents: ['Point & Click', 'Ambient Rx', 'SmartSync', 'Snap Rx'] },
      { title: 'Lab Tests & Follow-up',        agents: ['Smart Reports', 'AI Care Pathways'] },
    ],
  },
  {
    id: 'preauth',
    label: 'Pre-Auth',
    color: 'yellow',
    steps: [
      { title: 'Eligibility Check',            agents: ['Eligibility Agent'] },
      { title: 'Admission & Cost Estimate',    agents: ['Charge Capture', 'Estimate Assistant'] },
      { title: 'Pre-Auth Submission',          agents: ['Pre-auth Agent'] },
      { title: 'Patient Notified',             agents: ['Communication Channels'] },
    ],
  },
  {
    id: 'ipd',
    label: 'IPD',
    color: 'green',
    steps: [
      { title: 'Hospital Admission',           agents: [] },
      { title: 'Admission Assessment',         agents: ['Ambient Rx', 'Nurse Rostering'] },
      { title: 'Surgery & OT Notes',           agents: ['AI Summarisation', 'CPOE'] },
      { title: 'Medication & Auto Cart',       agents: [] },
      { title: 'Discharge Processing',         agents: ['Discharge Agent', 'Claim Scrubber'] },
    ],
  },
  {
    id: 'empi',
    label: 'EMPI',
    color: 'purple',
    steps: [
      { title: 'Analytics Dashboard & Care Pathways', agents: ['Unified View Across All Facilities'] },
    ],
  },
]

export default function JourneyOverview() {
  const [slide, setSlide] = useState(1)

  return (
    <div className="overview-shell">
      {/* Slide navigation */}
      <div className="slide-nav">
        <button
          className={`slide-btn${slide === 0 ? ' active' : ''}`}
          onClick={() => setSlide(0)}
        >
          Journey Flowchart
        </button>
        <button
          className={`slide-btn${slide === 1 ? ' active' : ''}`}
          onClick={() => setSlide(1)}
        >
          Agent Overview
        </button>
      </div>

      {/* Slide content */}
      <div className="slide-content">
        {slide === 0 ? (
          <JourneyFlowchart />
        ) : (
          <OverviewGrid phases={phases} />
        )}
      </div>
    </div>
  )
}

function OverviewGrid({ phases }) {
  return (
    <div className="overview">
      <div className="overview-header">
        <div className="overview-eyebrow">TatvaCare Portal</div>
        <h1 className="overview-title">
          AI Agents &mdash; Future Vision of a Patient Journey
        </h1>
        <p className="overview-subtitle">AI-enabled Smart Hospital</p>
      </div>

      <div className="overview-flow">
        {phases.map((phase, pi) => (
          <div key={phase.id} className={`phase-column col-${phase.color}`}>
            <div className={`phase-header ph-${phase.color}`}>
              {phase.label}
            </div>

            <div className="steps-list">
              {phase.steps.map((step, si) => (
                <div key={si} className="step-card">
                  <div className="step-card-title">{step.title}</div>
                  {step.agents.length > 0 && (
                    <div className="agent-tags">
                      {step.agents.map((agent, ai) => (
                        <span key={ai} className={`agent-tag at-${phase.color}`}>
                          {agent}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {pi < phases.length - 1 && (
              <div className="phase-arrow" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
