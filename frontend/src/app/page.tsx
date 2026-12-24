import SystemStatus from "@/components/SystemStatus";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-5xl font-bold tracking-tight">
        PalateWise
      </h1>

      <p className="mt-4 max-w-2xl text-lg text-neutral-600">
        A Personalized Food Discovery and Preference Management Platform
      </p>

      <SystemStatus />

      <p className="mt-6 text-sm text-neutral-500">
        Under Development
      </p>
    </main>
  );
}