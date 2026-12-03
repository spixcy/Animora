import { HOMEPAGE_CATEGORIES } from '../data/marketplace';

export function CategorySection({ onSelectCategory }) {
  return (
    <section id="categories" className="category-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow-pill eyebrow-pill--matcha">
              Categories ✦ Explore by craft
            </span>
            <h2 className="section-title">Everything for your creative corner.</h2>
          </div>
          <p className="section-subtitle">
            Browse every discovered module collection, animated toggle, typing companion, and cozy UI pattern.
          </p>
        </div>

        <div className="category-grid">
          {HOMEPAGE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`category-card tone-${cat.tone}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              <div className="category-icon-box">
                <span style={{ fontSize: '1.45rem' }} aria-hidden="true">
                  {cat.icon}
                </span>
              </div>
              <div className="category-meta">
                <div className="category-top-row">
                  <h3 className="category-name">{cat.title}</h3>
                  <span className="category-count">{cat.count}</span>
                </div>
                <p className="category-desc">{cat.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
