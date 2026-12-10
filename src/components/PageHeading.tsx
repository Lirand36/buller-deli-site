export default function PageHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[1440px] px-6 pb-8 pt-16 text-center md:px-16 md:pt-24">
      {eyebrow && <p className="text-xs font-medium tracking-[0.22em] text-muted">{eyebrow}</p>}
      <h1 className="mt-4 text-4xl font-extralight tracking-[0.03em] md:text-6xl">{title}</h1>
      {children && <div className="mx-auto mt-6 max-w-xl text-base">{children}</div>}
    </div>
  );
}
