import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        <img
          src="https://tse4.mm.bing.net/th/id/OIP.Y-wZ2BeqBkjepuW56RpS7QHaHa?pid=ImgDet&w=474&h=474&rs=1&o=7&rm=3"
          className="h-10 object-contain"
        />

        <nav className="hidden md:flex gap-8 text-sm">
          {["Home", "Pages", "Contact"].map(i => (
            <a key={i} href="#" className="border-b-2 border-transparent hover:border-blue-600">
              {i}
            </a>
          ))}
        </nav>

        <button onClick={() => setOpen(true)} className="md:hidden">
          ☰
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/80 text-white p-10">
          <button onClick={() => setOpen(false)} className="mb-10">✕</button>
          <div className="space-y-6 text-lg">
            <a href="#">Home</a>
            <a href="#">Pages</a>
            <a href="#">Contact</a>
          </div>
        </div>
      )}
    </header>
  );
}
