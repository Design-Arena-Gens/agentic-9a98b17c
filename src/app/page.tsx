export default function Home() {
  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Amruthsai Studio
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Introduction video
          </p>
        </div>

        <div className="w-full">
          <video
            className="w-full max-w-4xl mx-auto rounded-xl shadow-lg"
            src="https://www.w3schools.com/html/mov_bbb.mp4"
            controls
            preload="metadata"
            poster="https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b?w=1200&q=80&auto=format&fit=crop"
          >
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="text-center text-sm text-zinc-500 dark:text-zinc-400">
          Replace the sample video URL with your own hosted intro video.
        </div>
      </main>
    </div>
  );
}
