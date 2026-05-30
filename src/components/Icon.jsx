function Icon({ name, filled = false, className = '', size }) {
  const style = {
    fontVariationSettings: filled ? "'FILL' 1" : "'FILL' 0",
  }
  if (size) style.fontSize = size

  return (
    <span className={`material-symbols-outlined ${className}`} style={style}>
      {name}
    </span>
  )
}

export default Icon
