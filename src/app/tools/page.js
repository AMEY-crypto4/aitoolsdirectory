"use client";

import { useState } from "react";
import tools  from "../data/tools.json";
import Link from "next/link";

export default function ToolsPage() {
  const [search, setSearch] = useState("");

  const filteredTools = tools.filter((tool) =>
    tool.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="max-w-6xl mx-auto p-6 space-y-12">
      <h1 className="text-3xl font-bold mb-6">AI Tools</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search tools..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-3 mb-6 w-full max-w-md rounded-lg"
      />

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.length > 0 ? (
          filteredTools.map((tool) => (
            <Link key={tool.slug} href={`/tools/${tool.slug}`}>
              <div className="border p-5 rounded-xl shadow-sm hover:shadow-xl transition cursor-pointer bg-white">
                
                {/* Category Badge */}
                <span className="inline-block bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded mb-2">
                  {tool.category}
                </span>

                {/* Title */}
               <div className="flex items-center gap-3 mb-2">
               <img src={tool.logo} alt={tool.name}className="w-8 h-8 rounded"/>
               <h2 className="font-bold text-lg">🔥 {tool.name}</h2>
               </div>

                {/* Subtitle */}
                <p className="text-sm text-gray-500 mb-2">
                  Trusted by developers
                </p>

                {/* Description */}
                <p className="text-gray-600">{tool.description}</p>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-gray-500">No tools found</p>
        )}
      </div>
    </main>
  );
}