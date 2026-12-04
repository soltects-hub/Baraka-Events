interface Props {
  text: string;
  className?: string;
  /** kept for call-site compatibility; headings no longer animate word by word (2027 redesign) */
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  once?: boolean;
  highlightWords?: number[];
  highlightClass?: string;
}

/** A heading's text, set once and left still. The per-word slide-and-rotate reveal on every
 *  heading was one of the template tells the redesign removes; sections fade in as a whole instead. */
export default function RevealText({ text, className = '', as = 'span' }: Props) {
  const Tag = as;
  return <Tag className={className}>{text}</Tag>;
}
