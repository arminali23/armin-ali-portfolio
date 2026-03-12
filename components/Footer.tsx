"use client";

export default function Footer() {
  return (
    <footer className="relative py-10 px-6 border-t border-white/05">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-white/20">
          © {new Date().getFullYear()} Armin Ali. All rights reserved.
        </p>
        <p className="text-xs text-white/15">
          Creative Developer 
        </p>
      </div>
    </footer>
  );
}
