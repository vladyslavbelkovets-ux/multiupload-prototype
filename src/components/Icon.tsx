// Material Symbols Rounded — the same icon family the Figma design uses.
export function Icon({
  name,
  size = 24,
  weight = 300,
  fill = 0,
  className,
  style,
}: {
  name: string;
  size?: number;
  weight?: number;
  fill?: 0 | 1;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={`material-symbols-rounded${className ? ` ${className}` : ''}`}
      style={{
        fontSize: size,
        width: size,
        height: size,
        alignItems: 'center',
        justifyContent: 'center',
        fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${size}`,
        ...style,
      }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
