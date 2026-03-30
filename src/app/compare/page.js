"use client";

import { useState } from "react";
import  tools  from "../data/tools.json";

export default function ComparePage() {
  const [tool1, setTool1] = useState("");
  const [tool2, setTool2] = useState("");
  const [useCase, setUseCase] = useState("");

  const selectedTool1 = tools.find((t) => t.slug === tool1);
  const selectedTool2 = tools.find((t) => t.slug === tool2);

  // 🔥 Smart Decision Logic
  const getBetterTool = () => {
    if (!selectedTool1 || !selectedTool2) return "";

    const t1Matches =
      selectedTool1.category.toLowerCase() === useCase;
    const t2Matches =
      selectedTool2.category.toLowerCase() === useCase;

    if (t1Matches && !t2Matches) return selectedTool1.name;
    if (t2Matches && !t1Matches) return selectedTool2.name;

    // fallback to rating
    return selectedTool1.rating > selectedTool2.rating
      ? selectedTool1.name
      : selectedTool2.name;
  };

  return (
    <main className="max-w-6xl mx-auto p-6 space-y-10">
      <h1 className="text-3xl font-bold">Compare AI Tools ⚔️</h1>

      {/* 🔥 Step 1: Use Case FIRST */}
      <div>
        <label className="block text-sm mb-2">
          Select Use Case
        </label>
        <select
          className="border p-2 rounded w-full md:w-1/3"
          onChange={(e) => setUseCase(e.target.value)}
        >
          <option value="">Select Use Case</option>
          <option value="writing">Writing</option>
          <option value="coding">Coding</option>
          <option value="image">Image</option>
        </select>
      </div>

      {/* 🔥 Step 2: Tool Selection (enabled after use case) */}
      <div className="flex gap-4 flex-wrap">
        <select
          className="border p-2 rounded w-full md:w-1/3"
          disabled={!useCase}
          onChange={(e) => setTool1(e.target.value)}
        >
          <option value="">Select Tool 1</option>
          {tools.map((tool) => (
            <option key={tool.slug} value={tool.slug}>
              {tool.name}
            </option>
          ))}
        </select>

        <select
          className="border p-2 rounded w-full md:w-1/3"
          disabled={!useCase}
          onChange={(e) => setTool2(e.target.value)}
        >
          <option value="">Select Tool 2</option>
          {tools.map((tool) => (
            <option key={tool.slug} value={tool.slug}>
              {tool.name}
            </option>
          ))}
        </select>
      </div>

      {/* 🔥 Comparison Output */}
      {useCase && selectedTool1 && selectedTool2 && (
        <div className="space-y-4">

          {/* 🔥 Smart Decision */}
          <p className="text-sm text-gray-600">
            ⭐ Based on <strong>{useCase}</strong> use case and ratings,{" "}
            <strong>{getBetterTool()}</strong> is a better choice
          </p>

          {/* Cards */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* Tool 1 */}
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center gap-3 mb-2">
              <img
               src={selectedTool1.logo || "/logo.png"}
               className="w-10 h-10 rounded-lg bg-white p-1 border"
              />
              <h2 className="text-xl font-bold">
                  {selectedTool1.name}
              </h2>
           </div>

              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                {selectedTool1.category}
              </span>

              <p className="text-gray-600 mt-3">
                {selectedTool1.description}
              </p>

              <p className="text-sm mt-2">
                Pricing: {selectedTool1.pricing}
              </p>

              <p className="text-sm">
                Rating: ⭐ {selectedTool1.rating}
              </p>

              <a
                href={selectedTool1.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 bg-black text-white px-4 py-2 rounded"
              >
                Visit →
              </a>
            </div>

            {/* Tool 2 */}
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h2 className="text-xl font-bold mb-2">
                {selectedTool2.name}
              </h2>

              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                {selectedTool2.category}
              </span>

              <p className="text-gray-600 mt-3">
                {selectedTool2.description}
              </p>

              <p className="text-sm mt-2">
                Pricing: {selectedTool2.pricing}
              </p>

              <p className="text-sm">
                Rating: ⭐ {selectedTool2.rating}
              </p>

              <a
                href={selectedTool2.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 bg-black text-white px-4 py-2 rounded"
              >
                Visit →
              </a>
            </div>

          </div>
        </div>
      )}
    </main>
  );
}