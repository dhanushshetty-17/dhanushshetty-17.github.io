export default function SectionHead({ title, note, label }: {
  title: string;
  note?: string;
  label?: string;
}) {
  return (
    <header className="page-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h1>{title}</h1>
      {note && <p className="lead">{note}</p>}
    </header>
  );
}
