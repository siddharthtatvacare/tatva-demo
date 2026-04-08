export const journey = [
  {
    phase: 'OPD',
    color: 'blue',
    steps: [
      { id: 'opd-1', title: 'Appointment Booking',           video: 'appointment-booking.mp4' },
      { id: 'opd-2', title: 'Patient Registration',          video: 'patient-registration.mp4' },
      { id: 'opd-3', title: 'Mira Symptom Collection',       video: 'mira-symptom-collection.mp4' },
      { id: 'opd-4', title: 'Doctor Consultation & Diagnosis', video: 'doctor-consultation.mp4' },
      {
        id: 'opd-5',
        title: 'Prescription Generation',
        variants: [
          { id: 'rx-voice', label: 'Voice',         video: 'rx-voice.mp4' },
          { id: 'rx-click', label: 'Point & Click', video: 'rx-click.mp4' },
          { id: 'rx-snap',  label: 'Snap Rx',       video: 'snap-rx.mp4' },
          { id: 'rx-sync',  label: 'Smart Sync',    video: 'smart-sync.mp4' },
        ],
      },
      { id: 'opd-6', title: 'Lab Tests & Follow-up',         video: 'lab-tests-followup.mp4' },
    ],
  },
  {
    phase: 'Pre-Auth',
    color: 'orange',
    steps: [
      { id: 'pa-1', title: 'IPD Admission & Cost Estimate', video: 'ipd-admission.mp4' },
      { id: 'pa-2', title: 'Pre-Auth Request & Approval',   video: 'preauth-approval.mp4' },
      { id: 'pa-3', title: 'Patient Notification',          video: 'patient-notification.mp4' },
    ],
  },
  {
    phase: 'IPD',
    color: 'green',
    steps: [
      { id: 'ipd-1', title: 'Admission & Assessment',     video: 'admission-assessment.mp4' },
      { id: 'ipd-2', title: 'Surgery & OT Notes',         video: 'surgery-ot-notes.mp4' },
      { id: 'ipd-3', title: 'Medication Administration',  video: 'medication-admin.mp4' },
      { id: 'ipd-4', title: 'Discharge & Claims',         video: 'discharge-claims.mp4' },
    ],
  },
  {
    phase: 'EMPI',
    color: 'purple',
    steps: [
      { id: 'empi-1', title: 'Analytics Dashboard', video: 'empi-dashboard.mp4' },
    ],
  },
]
