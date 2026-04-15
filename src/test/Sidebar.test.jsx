import { render, screen, fireEvent } from '@testing-library/react'
import Sidebar from '../components/Sidebar'
import { journey } from '../journeyConfig'

const firstStep = journey[0].steps[0]

function renderSidebar(selectedStep = firstStep, onStepSelect = () => {}) {
  return render(
    <Sidebar journey={journey} selectedStep={selectedStep} onStepSelect={onStepSelect} />
  )
}

describe('Sidebar', () => {
  test('renders all phase names', () => {
    renderSidebar()
    expect(screen.getByText('OPD')).toBeInTheDocument()
    expect(screen.getByText('Pre-Auth')).toBeInTheDocument()
    expect(screen.getByText('IPD')).toBeInTheDocument()
    expect(screen.getByText('EMPI')).toBeInTheDocument()
  })

  test('renders all step titles', () => {
    renderSidebar()
    expect(screen.getByText('Appointment Booking')).toBeInTheDocument()
    expect(screen.getByText('Doctor Consultation & Rx Generation')).toBeInTheDocument()
    expect(screen.getByText('Analytics Dashboard')).toBeInTheDocument()
  })

  test('selected step has active class', () => {
    renderSidebar(firstStep)
    const stepEl = screen.getByText('Appointment Booking').closest('.step-row')
    expect(stepEl).toHaveClass('active')
  })

  test('clicking a step calls onStepSelect with that step', () => {
    const onStepSelect = vi.fn()
    renderSidebar(firstStep, onStepSelect)
    fireEvent.click(screen.getByText('MIRA Symptom Collection'))
    expect(onStepSelect).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'opd-2', title: 'MIRA Symptom Collection' })
    )
  })
})
