import Link from "next/link";
import  tools  from "./data/tools.json";

export default function Home() {
  const featuredTools = tools.slice(0, 6);
  const categories = [...new Set(tools.map((t) => t.category))];

  return (
    <main className="max-w-6xl mx-auto p-6 space-y-12">
      
      {/* Hero Section */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border">
        <h1 className="text-5xl font-bold mb-4">
          Discover the Best AI Tools 🚀
        </h1>

        <p className="text-lg text-gray-600 mb-6">
          Find tools for writing, coding, design, and more.
        </p>

        <div className="flex gap-4">
          <Link
            href="/tools"
            className="bg-black text-white px-6 py-3 rounded-lg inline-block hover:bg-gray-800 transition"
          >
            Explore Tools
          </Link>

          <Link
            href="/categories"
            className="border px-6 py-3 rounded-lg inline-block hover:bg-gray-100 transition"
          >
            Browse Categories
          </Link>
        </div>
      </div>

      {/* Featured Tools */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border">
        <h2 className="text-2xl font-bold mb-6">🔥 Featured Tools</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredTools.map((tool) => (
            <Link key={tool.slug} href={`/tools/${tool.slug}`}>
              <div className="bg-white border border-gray-200 p-5 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition duration-200 cursor-pointer">

                {/* Category */}
                <span className="inline-block bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded mb-3">
                  {tool.category}
                </span>

                {/* Logo + Title */}
                <div className="flex items-center gap-3 mb-3">
                  <img
                  src={tool.logo || "/logo.png"}
                  alt={tool.name}
                  className="w-10 h-10 rounded-lg bg-white p-1 border shadow-sm"
                  />
                  <h3 className="font-semibold text-lg">
                    🔥 {tool.name}
                  </h3>
                </div>

                {/* Subtitle */}
                <p className="text-sm text-gray-500 mb-2">
                  Trusted by developers
                </p>

                {/* Description */}
                <p className="text-gray-600 text-sm">
                  {tool.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border">
        <h2 className="text-2xl font-bold mb-6">Categories</h2>

        <div className="flex gap-4 flex-wrap">
          {categories.map((cat) => (
            <Link key={cat} href={`/categories/${cat.toLowerCase()}`}>
              <div className="border px-5 py-3 rounded-xl hover:bg-gray-100 hover:shadow-sm transition cursor-pointer">
                {cat}
              </div>
            </Link>
          ))}
        </div>
      </div>

    </main>
  );
}