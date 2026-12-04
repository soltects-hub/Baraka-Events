import type { ReactNode } from 'react';
import { Btn } from './ui';

interface Props {
  children: ReactNode;
  className?: string;
  /** kept for call-site compatibility */
  strength?: number;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
  size?: 'sm' | 'md';
  /** 'primary': the orange pill. 'ghost': the outlined pill. */
  variant?: 'primary' | 'ghost';
  disabled?: boolean;
}

/** The older call sites' button, now the reference's pill (see Btn in ui.tsx). */
export default function MagneticButton({ children, className = '', onClick, href, type = 'button', size = 'md', variant = 'primary', disabled = false }: Props) {
  const plain = href && !/^(https?:|mailto:|tel:)/.test(href) && !href.startsWith('#') && !href.startsWith('/');
  return (
    <Btn
      variant={variant === 'ghost' ? 'secondary' : 'primary'}
      href={plain ? undefined : href}
      external={!!href && /^https?:/.test(href)}
      onClick={onClick ? () => onClick() : undefined}
      type={type}
      compact={size === 'sm'}
      className={className}
      disabled={disabled}
    >
      {children}
    </Btn>
  );
}
