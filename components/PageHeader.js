// Simple page-header used by all inner pages

export default function PageHeader({ eyebrow, title, subtitle, breadcrumb }) {
  return (
    <section className="bg-blue-gradient text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-grid"></div>
      <div className="container-narrow py-12 md:py-16 relative">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="text-sm text-blue-200 mb-3">
            {breadcrumb.map((b, i) => (
              <span key={i}>
                {b.href ? (
                  <a href={b.href} className="hover:text-white transition">{b.label}</a>
                ) : (
                  <span className="text-white">{b.label}</span>
                )}
                {i < breadcrumb.length - 1 && <span className="mx-2 opacity-60">/</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <span className="inline-block text-blue-200 text-sm font-semibold uppercase tracking-wider">
            {eyebrow}
          </span>
        )}
        <h1 className="heading-1 text-white mt-2 max-w-3xl text-balance">{title}</h1>
        {subtitle && <p className="text-blue-100 text-lg mt-4 max-w-2xl text-balance">{subtitle}</p>}
      </div>
    </section>
  );
}
