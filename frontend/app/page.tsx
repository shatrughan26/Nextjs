import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-black rounded-lg">
      <div className="bg-white px-6 py-7 rounded-lg">
        <h1 className="text-5xl font-bold mb-10 font-style: italic font-serif">LETS TALK</h1>

        <div>
          <Link
            href="/login"
            className="bg-blue-600 text-white m-5.5 px-6 py-3 rounded-lg hover:bg-slate-700 transition duration-300"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-slate-700 transition duration-300"
          >
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}
