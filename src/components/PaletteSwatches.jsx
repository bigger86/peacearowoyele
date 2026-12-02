import './PaletteSwatches.css'

function PaletteSwatches({ palette }) {
  if (!palette || palette.length === 0) return null

  return (
    <div className="palette-swatches">
      {palette.map((swatch, i) => (
        <div className="palette-swatch" key={`${swatch.hex}-${i}`}>
          <div className="palette-swatch-color" style={{ backgroundColor: swatch.hex }} />
          <span className="palette-swatch-name">{swatch.name}</span>
          <span className="palette-swatch-hex">{swatch.hex}</span>
        </div>
      ))}
    </div>
  )
}

export default PaletteSwatches
