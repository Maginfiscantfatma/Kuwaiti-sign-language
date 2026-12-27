export function PageHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="page-heading">
      <h1>{title}</h1>
      {intro && <p>{intro}</p>}
    </header>
  );
}
