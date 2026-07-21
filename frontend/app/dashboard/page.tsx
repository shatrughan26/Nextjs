import Sidebar from "@/components/sidebar";

export default function Dashboard() {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <Sidebar />
      <main className="ml-28 p-8">
        <h1 className="text-4xl font-bold">Welcome to Dashboard</h1>
      </main>
    </div>
  );
}
