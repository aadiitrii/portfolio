export default function Stamp({ children, className = '' }) {
  return (
    <span className={`label inline-flex items-center gap-1 rounded-full border-2 border-dashed border-red px-2.5 py-1 text-red ${className}`}>
      {children}
    </span>
  )
}
