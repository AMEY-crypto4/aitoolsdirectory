import tools from "../../data/tools.json";

export default async function ToolPage({ params }) {
  // ✅ FIX: unwrap params (VERY IMPORTANT)
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const tool = tools.find((t) => t.slug === slug);

  if (!tool) {
    return (
      <div className="p-10">
        Tool not found<br />
        Slug: {slug}
      </div>
    );
  }

  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">{tool.name}</h1>

      <p className="text-lg text-gray-700 mb-4">
        {tool.description}
      </p>

      <p className="text-sm text-gray-500 mb-2">
        Category: {tool.category}
      </p>

      <p className="text-sm text-gray-500 mb-4">
        Pricing: {tool.pricing}
      </p>

      <a
        href={tool.url}
        target="_blank"
        className="inline-block bg-black text-white px-6 py-3 rounded-lg"
      >
        Visit Website 🚀
      </a>
    </main>
  );
}