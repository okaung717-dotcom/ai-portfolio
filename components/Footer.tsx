export default function Footer() {
  return (
    <footer className="bg-cinematicCharcoal border-t border-editorialIvory/10 py-12 text-sm text-editorialIvory/60">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="font-serif italic text-center md:text-left">
          “Created with direction, experimentation, and attention to every frame.”
        </p>
        <div className="text-center md:text-right">
          <p className="tracking-wider">&copy; {new Date().getFullYear()} Kaung Sett Oo / Burma AI Studio</p>
          <span className="text-[11px] text-editorialIvory/40">Based in Myanmar &middot; Remote Available</span>
        </div>
      </div>
    </footer>
  );
}