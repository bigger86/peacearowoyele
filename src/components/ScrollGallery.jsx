import { useRef } from 'react'
import './ScrollGallery.css'

function ScrollGallery({ images }) {
  const trackRef = useRef(null)

  if (!images || images.length === 0) return null

  const scroll = (direction) => {
    const track = trackRef.current
    if (!track) return
    const amount = track.clientWidth * 0.8 * direction
    track.scrollBy({ left: amount, behavior: 'smooth' })
  }

  return (
    <div className="scroll-gallery">
      <div className="scroll-gallery-header">
        <h2>Gallery</h2>
        <div className="scroll-gallery-nav">
          <button type="button" onClick={() => scroll(-1)} aria-label="Scroll gallery left">←</button>
          <button type="button" onClick={() => scroll(1)} aria-label="Scroll gallery right">→</button>
        </div>
      </div>

      <div className="scroll-gallery-track" ref={trackRef}>
        {images.map((image) => (
          <figure className="scroll-gallery-item" key={image.id}>
            <img src={image.image_url} alt={image.alt_text || image.gallery_label || ''} />
            {image.gallery_label && (
              <figcaption>{image.gallery_label}</figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  )
}

export default ScrollGallery
