/** The AI Native UI Kit mark, in one colour. It follows the text colour, so it works in both themes. */
export function Logo({
  className = "",
  title,
  color = "currentColor",
  size,
}: {
  className?: string;
  title?: string;
  /** Fill colour. Defaults to the text colour. */
  color?: string;
  /** Fixed pixel size, for places without CSS such as generated images. */
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path fill={color} d="M17.94 88.59L18.09 87.44L18.54 86.37L19.24 85.45L29.11 72.63L30.03 71.92L31.10 71.48L32.25 71.33L67.75 71.33L68.90 71.48L69.97 71.92L70.89 72.63L80.76 85.45L81.46 86.37L81.91 87.44L82.06 88.59L81.91 89.74L81.46 90.81L80.76 91.73L79.84 92.44L78.77 92.88L77.62 93.03L22.38 93.03L21.23 92.88L20.16 92.44L19.24 91.73L18.54 90.81L18.09 89.74Z" />
      <path fill={color} d="M1.00 59.25L1.15 58.10L1.59 57.03L29.21 9.19L29.92 8.27L30.84 7.56L31.91 7.12L33.06 6.97L34.21 7.12L35.28 7.56L36.20 8.27L36.90 9.19L37.34 10.26L43.52 25.21L43.67 26.36L43.52 27.51L43.07 28.58L25.32 59.33L24.61 60.25L23.69 60.96L22.62 61.40L6.59 63.53L5.44 63.68L4.29 63.53L3.22 63.09L2.30 62.38L1.59 61.46L1.15 60.39Z" />
      <path fill={color} d="M56.33 26.36L56.48 25.21L62.66 10.26L63.10 9.19L63.80 8.27L64.72 7.56L65.79 7.12L66.94 6.97L68.09 7.12L69.16 7.56L70.08 8.27L70.79 9.19L98.41 57.03L98.85 58.10L99.00 59.25L98.85 60.39L98.41 61.46L97.70 62.38L96.78 63.09L95.71 63.53L94.56 63.68L93.41 63.53L77.38 61.40L76.31 60.96L75.39 60.25L74.68 59.33L56.93 28.58L56.48 27.51Z" />
      <path fill={color} d="M37.15 58.51L37.27 57.61L37.61 56.78L47.01 40.51L47.56 39.79L48.27 39.24L49.11 38.90L50.00 38.78L50.89 38.90L51.73 39.24L52.44 39.79L52.99 40.51L62.39 56.78L62.73 57.61L62.85 58.51L62.73 59.40L62.39 60.23L61.84 60.95L61.12 61.50L60.29 61.84L59.40 61.96L40.60 61.96L39.71 61.84L38.88 61.50L38.16 60.95L37.61 60.23L37.27 59.40Z" />
    </svg>
  );
}
