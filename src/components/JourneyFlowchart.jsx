import './JourneyFlowchart.css'

const phases = [
  {
    id: 'opd',
    label: 'OPD',
    color: 'blue',
    steps: [
      { title: 'Appointment Booking',       agents: ['Appointment Agent'] },
      { title: 'Patient Check-in',          agents: [] },
      { title: 'AI Symptom Collection',     agents: ['Mira'] },
      { title: 'Doctor Consultation & Rx',  agents: ['Ambient Rx', 'Point & Click', 'SmartSync', 'Snap Rx'] },
      { title: 'Lab Tests & Follow-up',     agents: ['Smart Reports', 'AI Care Pathways'] },
    ],
  },
  {
    id: 'preauth',
    label: 'Pre-Auth',
    color: 'yellow',
    steps: [
      { title: 'Eligibility Check',         agents: ['Eligibility Agent'] },
      { title: 'Admission & Cost Estimate', agents: ['Charge Capture', 'Estimate Assistant'] },
      { title: 'Pre-Auth Submission',       agents: ['Pre-auth Agent'] },
      { title: 'Patient Notified',          agents: ['Communication Channels'] },
    ],
  },
  {
    id: 'ipd',
    label: 'IPD',
    color: 'green',
    steps: [
      { title: 'Hospital Admission',        agents: [] },
      { title: 'Admission Assessment',      agents: ['Ambient Rx', 'Nurse Rostering'] },
      { title: 'Surgery & OT Notes',        agents: ['AI Summarisation', 'CPOE'] },
      { title: 'Medication & Auto Cart',    agents: [] },
      { title: 'Discharge Processing',      agents: ['Discharge Agent', 'Claim Scrubber'] },
    ],
  },
  {
    id: 'velora',
    label: 'Velora',
    color: 'orange',
    steps: [
      { title: 'Deep Patient Knowledge',              agents: ['Clinical Context Engine'] },
      { title: 'Medical Intelligence',                agents: ['Evidence-based Insights'] },
      { title: 'Action Center + Guided Pathways',     agents: ['Multi-Disciplinary Care'] },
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

export default function JourneyFlowchart() {
  return (
    <div className="flowchart">
      <div className="flowchart-header">
        <div className="fc-eyebrow">TatvaCare Portal · April 2026</div>
        <h1 className="fc-title">AI-enabled Smart Hospital</h1>
        <p className="fc-subtitle">Future Vision of a Patient Journey</p>
      </div>

      <div className="fc-lanes">
        {phases.map((phase, pi) => (
          <>
            {/* Phase lane */}
            <div key={phase.id} className="fc-lane">
              <div className="fc-badge-col">
                <div className={`fc-badge fc-badge-${phase.color}`}>
                  {phase.label}
                </div>
              </div>

              <div className="fc-steps">
                {phase.steps.map((step, si) => (
                  <div key={si} className="fc-step-wrap">
                    <div className={`fc-box fc-box-${phase.color}`}>
                      <div className="fc-box-title">{step.title}</div>
                      {step.agents.length > 0 && (
                        <div className="fc-tags">
                          {step.agents.map((a, ai) => (
                            <span key={ai} className={`fc-tag fc-tag-${phase.color}`}>{a}</span>
                          ))}
                        </div>
                      )}
                    </div>

                    {si < phase.steps.length - 1 && (
                      <div className={`fc-arrow fc-arrow-${phase.color}`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Vertical connector to next phase */}
            {pi < phases.length - 1 && (
              <div key={`conn-${pi}`} className="fc-connector">
                <div className="fc-connector-inner">
                  <div className="fc-conn-line" />
                  <div className="fc-conn-arrow">↓</div>
                  <div className="fc-conn-line" />
                </div>
                <div className="fc-connector-rule" />
              </div>
            )}
          </>
        ))}
      </div>
    </div>
  )
}
