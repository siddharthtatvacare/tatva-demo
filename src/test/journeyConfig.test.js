import { journey } from '../journeyConfig'

describe('journeyConfig', () => {
  test('exports a non-empty array of phases', () => {
    expect(Array.isArray(journey)).toBe(true)
    expect(journey.length).toBeGreaterThan(0)
  })

  test('every phase has phase name, color, and steps array', () => {
    journey.forEach(phase => {
      expect(typeof phase.phase).toBe('string')
      expect(typeof phase.color).toBe('string')
      expect(Array.isArray(phase.steps)).toBe(true)
      expect(phase.steps.length).toBeGreaterThan(0)
    })
  })

  test('every step has id and title', () => {
    journey.forEach(phase => {
      phase.steps.forEach(step => {
        expect(typeof step.id).toBe('string')
        expect(typeof step.title).toBe('string')
      })
    })
  })

  test('every step has video (string) or variants (array), not both, not neither', () => {
    journey.forEach(phase => {
      phase.steps.forEach(step => {
        const hasVideo = typeof step.video === 'string'
        const hasVariants = Array.isArray(step.variants)
        expect(hasVideo || hasVariants).toBe(true)
        expect(hasVideo && hasVariants).toBe(false)
      })
    })
  })

  test('every variant has id, label, and video string', () => {
    journey.forEach(phase => {
      phase.steps.forEach(step => {
        if (step.variants) {
          step.variants.forEach(v => {
            expect(typeof v.id).toBe('string')
            expect(typeof v.label).toBe('string')
            expect(typeof v.video).toBe('string')
          })
        }
      })
    })
  })
})
