import { chapters } from "@/content/site";

/** Section label: "(01)  About ... i / viii", the quiet book reference. */
export default function Label({ id, children }: { id: string; children?: React.ReactNode }) {
  const i = chapters.findIndex((c) => c.id === id);
  const c = chapters[i];
  const roman = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii"];
  return (
    <p className="label mono">
      <span>({c.n})</span>
      <span>{children ?? c.label}</span>
      <span className="f" aria-hidden="true" data-f={`${roman[i]} / ${roman[chapters.length - 1]}`} />
    </p>
  );
}
