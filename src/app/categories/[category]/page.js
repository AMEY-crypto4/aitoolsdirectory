import  tools  from "../../data/tools.json";

export default function CategoryPage({ params }) {
  const { category } = params;

  const filteredTools = tools.filter(
    (tool) =>
      tool.category &&
      category &&
      tool.category.toLowerCase() === category.toLowerCase()
  );

  if (filteredTools.length === 0) {
    return <div className="p-10">No tools found</div>;
  }

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        {category} Tools
      </h1>

      <div className="grid grid-cols-3 gap-6">
        {filteredTools.map((tool) => (
          <div
            key={tool.id}
            className="border p-4 rounded shadow hover:shadow-xl transition"
          >
            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
              {tool.category}
            </span>

            <h2 className="font-bold text-lg mt-2">
              🔥 {tool.name}
            </h2>

            <p className="text-gray-600 mt-2">
              {tool.description}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}