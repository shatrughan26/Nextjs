import Sidebar from "@/components/sidebar";
import SearchUsers from "@/components/SearchUsers";

export default function ExplorePage() {
  return (
    <div className="min-h-screen">
      <Sidebar />

      <div className="ml-28 p-8">
        <h1 className="mb-5 text-3xl font-bold">Search...</h1>
        <SearchUsers />
      </div>
    </div>
  );
}
