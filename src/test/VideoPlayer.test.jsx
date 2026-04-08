import { render, screen, fireEvent } from '@testing-library/react'
import VideoPlayer from '../components/VideoPlayer'

const regularStep = { id: 'opd-1', title: 'Appointment Booking', video: 'appointment-booking.mp4' }
const variantStep = {
  id: 'opd-5',
  title: 'Prescription Generation',
  variants: [
    { id: 'rx-voice', label: 'Voice',         video: 'rx-voice.mp4' },
    { id: 'rx-click', label: 'Point & Click', video: 'rx-click.mp4' },
  ],
}

describe('VideoPlayer', () => {
  test('shows step title in topbar', () => {
    render(<VideoPlayer step={regularStep} selectedVariant={null} onVariantSelect={() => {}} />)
    expect(screen.getByText('Appointment Booking')).toBeInTheDocument()
  })

  test('does not show chips for a regular step', () => {
    render(<VideoPlayer step={regularStep} selectedVariant={null} onVariantSelect={() => {}} />)
    expect(screen.queryByRole('button', { name: /voice/i })).not.toBeInTheDocument()
  })

  test('shows chips for a variant step', () => {
    render(<VideoPlayer step={variantStep} selectedVariant="rx-voice" onVariantSelect={() => {}} />)
    expect(screen.getByText('Voice')).toBeInTheDocument()
    expect(screen.getByText('Point & Click')).toBeInTheDocument()
  })

  test('active chip has active class', () => {
    render(<VideoPlayer step={variantStep} selectedVariant="rx-voice" onVariantSelect={() => {}} />)
    expect(screen.getByText('Voice').closest('.chip')).toHaveClass('active')
    expect(screen.getByText('Point & Click').closest('.chip')).not.toHaveClass('active')
  })

  test('clicking a chip calls onVariantSelect with its id', () => {
    const onVariantSelect = vi.fn()
    render(<VideoPlayer step={variantStep} selectedVariant="rx-voice" onVariantSelect={onVariantSelect} />)
    fireEvent.click(screen.getByText('Point & Click'))
    expect(onVariantSelect).toHaveBeenCalledWith('rx-click')
  })

  test('video src is /videos/<video> for regular step', () => {
    render(<VideoPlayer step={regularStep} selectedVariant={null} onVariantSelect={() => {}} />)
    const video = document.querySelector('video')
    expect(video.getAttribute('src')).toBe('/videos/appointment-booking.mp4')
  })

  test('video src reflects selected variant', () => {
    render(<VideoPlayer step={variantStep} selectedVariant="rx-click" onVariantSelect={() => {}} />)
    const video = document.querySelector('video')
    expect(video.getAttribute('src')).toBe('/videos/rx-click.mp4')
  })
})
