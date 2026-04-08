import { journey } from '../journeyConfig'

describe('journeyConfig', () => {
  test('exports exactly 4 phases', () => {
    expect(Array.isArray(journey)).toBe(true)
    expect(journey.length).toBe(4)
  })

  test('each phase has the expected step count', () => {
    const counts = journey.map(p => p.steps.length)
    expect(counts).toEqual([6, 3, 4, 1])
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

  test('all step ids are unique', () => {
    const ids = journey.flatMap(p => p.steps).map(s => s.id)
    expect(new Set(ids).size).toBe(ids.length)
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

  test('exactly one step has variants, each variant has id, label, and video', () => {
    const variantSteps = journey.flatMap(p => p.steps).filter(s => Array.isArray(s.variants))
    expect(variantSteps.length).toBe(1)
    variantSteps.forEach(step => {
      expect(step.variants.length).toBe(4)
      step.variants.forEach(v => {
        expect(typeof v.id).toBe('string')
        expect(typeof v.label).toBe('string')
        expect(typeof v.video).toBe('string')
      })
    })
  })
})
