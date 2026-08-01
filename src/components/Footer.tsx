export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] px-6 py-16 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <p className="font-[family-name:var(--font-clash)] text-4xl tracking-tight md:text-5xl">
          <span className="gradient-text">Our Journey Begins</span>
        </p>
        <p className="mt-4 max-w-md text-sm text-[var(--mute)]">
          © {new Date().getFullYear()} E-Cell, Chandigarh University Lucknow Campus. Built by
          students, for students.
        </p>
        <div className="mt-8 flex gap-4 text-sm text-[var(--mute)]">
          <a href="#" data-cursor="hover" className="hover:text-[var(--chalk)]">
            Instagram
          </a>
          <a href="#" data-cursor="hover" className="hover:text-[var(--chalk)]">
            LinkedIn
          </a>
          <a href="#" data-cursor="hover" className="hover:text-[var(--chalk)]">
            X
          </a>
        </div>
      </div>
    </footer>
  );
}
