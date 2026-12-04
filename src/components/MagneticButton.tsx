import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  /** kept for call-site compatibility; the cursor-following "magnet" was removed in the 2027 redesign */
  strength?: number;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
  size?: 'sm' | 'md';
  /** 'primary': the solid button (orange with black text; black on orange sections).
   *  'ghost': a 2px outline in the section's text colour. */
  variant?: 'primary' | 'ghost';
  disabled?: boolean;
}

/** The site's button. Square, flat, Raleway caps; colour comes from .btn-flame / .btn-ghost per section tone. */
export default function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  type = 'button',
  size = 'md',
  variant = 'primary',
  disabled = false,
}: Props) {
  const sizeClass = size === 'sm' ? 'min-h-[40px] px-5 py-2 text-[12px]' : 'min-h-[52px] px-8 py-3.5 text-[13px]';
  const variantClass = variant === 'ghost' ? 'btn-ghost' : 'btn-flame';
  const buttonClass = `inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-semibold uppercase tracking-[0.14em] disabled:cursor-not-allowed disabled:opacity-50 ${variantClass} ${sizeClass} ${className}`;

  return (
    <div className="inline-block">
      {href ? (
        <a
          href={href}
          onClick={onClick}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          className={buttonClass}
        >
          {children}
        </a>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={buttonClass}>
          {children}
        </button>
      )}
    </div>
  );
}
