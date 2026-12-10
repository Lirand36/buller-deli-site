import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-xs font-medium tracking-[0.22em] text-muted">404</p>
      <h1 className="mb-6 mt-4 text-4xl font-extralight tracking-[0.03em] md:text-5xl">הדף הזה יצא להפסקת קפה.</h1>
      <p className="mb-8">לא מצאנו אותו. אפשר לחזור לעמוד הבית או לעבור ישר לתפריט.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href="/">לעמוד הבית</Button>
        <Button href="/menu">לתפריט</Button>
      </div>
    </section>
  );
}
