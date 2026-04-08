import './VideoPlayer.css'

function getVideoSrc(step, selectedVariant) {
  if (step.variants) {
    const variant = step.variants.find(v => v.id === selectedVariant) || step.variants[0]
    return `/videos/${variant.video}`
  }
  return `/videos/${step.video}`
}

export default function VideoPlayer({ step, selectedVariant, onVariantSelect }) {
  const videoSrc = getVideoSrc(step, selectedVariant)

  return (
    <div className="video-player">
      <div className="topbar">
        <div className="topbar-title">{step.title}</div>
        {step.variants && (
          <div className="chips">
            {step.variants.map(variant => (
              <div
                key={variant.id}
                className={`chip${selectedVariant === variant.id ? ' active' : ''}`}
                onClick={() => onVariantSelect(variant.id)}
              >
                {variant.label}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="video-frame">
        <video
          key={videoSrc}
          src={videoSrc}
          controls
          autoPlay
          muted
        />
      </div>
    </div>
  )
}
