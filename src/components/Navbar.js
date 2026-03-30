import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 border-b bg-white">
      <Link href="/" className="font-bold text-xl">
        AI Tools
      </Link>

      <div className="flex gap-6">
        <Link href="/tools">Tools</Link>
        <Link href="/categories">Categories</Link>
        <Link href="/compare">Compare</Link>
      </div>
    </nav>
  );
}