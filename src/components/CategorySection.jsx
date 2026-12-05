import { HOMEPAGE_CATEGORIES } from '../data/marketplace';
import { CategoryGlyph, SparkleDecorIcon } from './Icons';

export function CategorySection({ onSelectCategory }) {
  return (
    <section id="categories" className="category-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title category-heading-accent">
            <SparkleDecorIcon size={24} outlined />
            <span className="category-heading-text">Everything for your creative corner.</span>
          </h2>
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
                <CategoryGlyph id={cat.id} />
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
