import { useEffect, useRef } from 'react'

// Textarea que crece con el texto
export default function AutoTextarea({ value, onChange, className = '', ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }, [value])

  return (
    <textarea
      ref={ref}
      rows={1}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full resize-none overflow-hidden bg-transparent outline-none placeholder:text-ink-soft/60 ${className}`}
      {...props}
    />
  )
}
