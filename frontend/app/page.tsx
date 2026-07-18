import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-100 text-black">
      <h1 className="text-5xl font-bold mb-8">Django + Next.js Login</h1>

      <Link href="/login" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">Go to Login</Link>
    </main>
  );
}
