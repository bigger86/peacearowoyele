import './SplitHoverText.css'

function Chars({ text }) {
  return Array.from(text).map((char, i) => (
    <span key={i} className="split-hover-char" style={{ transitionDelay: `${i * 14}ms` }}>
      {char === ' ' ? ' ' : char}
    </span>
  ))
}

function SplitHoverText({ text, as: Tag = 'span', className = '' }) {
  return (
    <Tag className={`split-hover ${className}`} aria-label={text}>
      <span className="split-hover-row split-hover-row--top" aria-hidden="true">
        <Chars text={text} />
      </span>
      <span className="split-hover-row split-hover-row--bottom" aria-hidden="true">
        <Chars text={text} />
      </span>
    </Tag>
  )
}

export default SplitHoverText
