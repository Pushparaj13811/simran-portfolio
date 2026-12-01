/** Text sized in CSS (container query units) to fill its container's width.
 *  No JavaScript measuring, so it never shifts the layout. */
export default function FitText({ text, className = "", as: Tag = "p" }: { text: string; className?: string; as?: "p" | "h1" | "h2" }) {
  return <Tag className={`fit ${className}`}>{text}</Tag>;
}
