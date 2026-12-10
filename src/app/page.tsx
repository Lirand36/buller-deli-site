import site from "@/content/site.json";

export default function Home() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1440px] flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-xs font-medium tracking-[0.22em] text-muted">
        {site.address.street} · {site.address.city}
      </p>
      <h1 className="mt-5 text-5xl font-extralight tracking-[0.03em] md:text-7xl">{site.headline}</h1>
      <p className="mt-6 max-w-sm text-base">
        ארוחות בוקר, סנדוויצ׳ים, מאפים טריים וקפה כמו שצריך. פתוחים לכם מ־7:30.
      </p>
    </section>
  );
}
