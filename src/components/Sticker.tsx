interface StickerProps {
  text: string;
  variant?: 'lime' | 'pink' | 'blue';
  tilt?: boolean;
}

// Sticker badge using the Shrikhand font
export function Sticker({ text, variant = 'lime', tilt = false }: StickerProps) {
  const variantClass = variant === 'lime' ? '' : `sticker-${variant}`;
  const tiltClass = tilt ? 'sticker-tilt' : '';

  return <span className={`sticker ${variantClass} ${tiltClass}`}>{text}</span>;
}
