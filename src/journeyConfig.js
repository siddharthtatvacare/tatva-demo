export const journey = [
  {
    phase: 'OPD',
    color: 'blue',
    steps: [
      { id: 'opd-1', title: 'Appointment Booking',           video: 'appointment-booking.mp4' },
      { id: 'opd-2', title: 'MIRA Symptom Collection',       video: 'mira-symptom-collection.mp4' },
      { id: 'opd-3', title: 'Patient Check-In',          video: 'patient-checkin.mp4' },
      

      {
        id: 'opd-4',
        title: 'Doctor Consultation & Rx Generation',
        variants: [
          { id: 'rx-voice', label: 'Voice',         video: 'rx-voice.mp4' },
          { id: 'rx-click', label: 'Point & Click', video: 'rx-click.mp4' },
          { id: 'rx-snap',  label: 'Snap Rx',       video: 'snap-rx.mp4' },
          { id: 'rx-sync',  label: 'Smart Sync',    video: 'SmartSync.mp4' },
        ],
      },
      { id: 'opd-6', title: 'Booking Lab Tests',         video: 'lab-tests.mp4' },
    ],
  },
  {
    phase: 'Pre-Auth',
    color: 'yellow',
    steps: [
      { id: 'pa-1', title: 'Surgery booking and Pre-Auth', video: 'Surgery Booking and Pre-Auth.mp4' },
    ] 
  },
  {
    phase: 'IPD',
    color: 'green',
    steps: [
      { id: 'ipd-1', title: 'Admission',     video: 'Admission_Module_New.mp4' },
      { id: 'ipd-2', title: 'Admission Assessment',     video: 'IPD Preassessment.mp4' },
      { id: 'ipd-3', title: 'IPD Journey',         video: 'IPD Journey.mp4' },
      { id: 'ipd-4', title: 'Discharge Summary Generation',  video: 'dischargesummary.mp4' },
      { id: 'ipd-5', title: 'CPOE',         video: 'CPOE_NEW.mp4' },
      { id: 'ipd-6', title: 'Discharge claims',         video: 'Maori Discharge.mp4' },
      { id: 'ipd-7', title: 'Appendix - Nurse Rostering',         video: 'Appendix- Nursing Roster.mp4' },
      { id: 'ipd-8', title: 'Appendix - Pre-Auth New',         video: 'Appendix-Pre Auth Agentic Platform.mp4'},
    
      ],
  },
  
  {
    phase: 'Velora',
    color: 'orange',
    steps: [
      { id: 'Velora-1', title: 'Velora Action Center', video: 'Velora OS - Action Center.mp4' },
      { id: 'Velora-2', title: 'Velora - Intelligence Layer', video: 'Velora OS - Action Center.mp4' },
      { id: 'Velora-3', title: 'Velora - Multi Disciplinary Care', video: 'Velora-Multi Disciplinary Care - enabled by Velora.mp4' },
      { id: 'Velora-4', title: 'ZyVelor Insights Demo', link: 'https://zyvelor-insights.netlify.app/' },
    ],
  },

  
  {
    phase: 'EMPI',
    color: 'purple',
    steps: [
      { id: 'empi-1', title: 'Analytics Dashboard', video: 'EMPI Hospital with Predictions.mp4' },
    ],
  },

]