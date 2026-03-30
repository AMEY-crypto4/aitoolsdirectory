import tools from "../data/tools.json";
import Link from "next/link";

export default function CategoriesPage() {
  const categories = [...new Set(tools.map((t) => t.category))];

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">Categories</h1>

      <div className="flex gap-4 flex-wrap">
        {categories.map((cat, index) => (
          <Link key={index} href={`/categories/${cat.toLowerCase()}`}>
            <div className="border px-4 py-2 rounded hover:bg-gray-100 cursor-pointer">
              {cat}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}