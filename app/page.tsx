export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen gap-6">

      <h1 className="text-4xl font-bold">
        NeoConnect
      </h1>

      <p className="text-gray-500">
        Staff Feedback & Complaint Platform
      </p>

      <div className="flex gap-4">

        <a
          href="/submit"
          className="bg-black text-white px-6 py-2 rounded"
        >
          Submit Complaint
        </a>

        <a
          href="/dashboard"
          className="border px-6 py-2 rounded"
        >
          Dashboard
        </a>

      </div>

    </main>
  );
}