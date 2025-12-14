export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black flex flex-col items-center justify-center px-6">
      
      {/* HERO SECTION */}
      <section className="text-center max-w-3xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-black dark:text-white">
          Build Faster with Modern Web Technology
        </h1>
        <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400">
          A simple and clean landing page built using Next.js and React to
          demonstrate frontend development skills.
        </p>

        <div className="mt-8 flex gap-4 justify-center">
          <button className="px-6 py-3 rounded-lg bg-black text-white dark:bg-white dark:text-black">
            Get Started
          </button>
          <button className="px-6 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 text-black dark:text-white">
            Learn More
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl">
        <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow">
          <h3 className="text-xl font-semibold">Fast</h3>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Optimized performance using modern React and Next.js features.
          </p>
        </div>

        <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow">
          <h3 className="text-xl font-semibold">Responsive</h3>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Works smoothly across all devices and screen sizes.
          </p>
        </div>

        <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow">
          <h3 className="text-xl font-semibold">Scalable</h3>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Built with reusable components and clean architecture.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-20 text-sm text-zinc-500">
        Built by Vijay · Next.js Landing Page
      </footer>
    </main>
  );
}
