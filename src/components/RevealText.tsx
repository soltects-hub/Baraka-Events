interface Props {
  text: string;
  className?: string;
  /** kept for call-site compatibility */
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  once?: boolean;
  highlightWords?: number[];
  highlightClass?: string;
}

/**
 * A heading in the reference's style: the text slides up out of a mask when it
 * scrolls in. Headings ending in a second sentence drop it to the soft ink.
 */
export default function RevealText({ text, className = '', as = 'span' }: Props) {
  const Tag = as;
  const m = text.match(/^(.+?[.?!:])\s+(.+)$/);
  if (as === 'span' || as === 'p') return <Tag className={className}>{text}</Tag>;
  return (
    <Tag className={`lines ${className}`} data-reveal="">
      {m ? (
        <>
          <span><span>{m[1]}</span></span>{' '}
          <span><span className="soft">{m[2]}</span></span>
        </>
      ) : (
        <span><span>{text}</span></span>
      )}
    </Tag>
  );
}
