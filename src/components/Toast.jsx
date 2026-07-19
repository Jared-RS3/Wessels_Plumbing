export default function Toast({ toast }) {
  const style = toast.visible
    ? { opacity: 1, translate: '-50% 0' }
    : { opacity: 0, translate: '-50% 120px' }

  return (
    <div className="toast" id="toast" style={style}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
      <span id="toastMsg">{toast.msg || "Thanks! We'll call you back shortly."}</span>
    </div>
  )
}
