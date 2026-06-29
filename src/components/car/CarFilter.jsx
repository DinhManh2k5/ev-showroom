import { ArrowDownAZ, ArrowUpAZ, Sparkles } from 'lucide-react';
import { categories } from '../../data/cars';

const sortOptions = [
  { value: 'price-asc', label: 'Giá tăng', icon: ArrowUpAZ },
  { value: 'price-desc', label: 'Giá giảm', icon: ArrowDownAZ },
  { value: 'newest', label: 'Mới nhất', icon: Sparkles },
];

const CarFilter = ({ activeCategory, onCategoryChange, activeSort, onSortChange, resultCount }) => (
  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between mb-8">
    <div className="flex items-center gap-2 flex-wrap">
      {categories.map((cat) => (
        <button
          key={cat.value}
          onClick={() => onCategoryChange(cat.value)}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            activeCategory === cat.value
              ? 'bg-electric-500 text-white border-electric-500'
              : 'border-ink/15 dark:border-white/15 hover:border-electric-500 hover:text-electric-500'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>

    <div className="flex items-center gap-3">
      <span className="text-sm body-muted readout">{resultCount} mẫu xe</span>
      <select
        value={activeSort}
        onChange={(e) => onSortChange(e.target.value)}
        className="rounded-full border border-ink/15 dark:border-white/15 bg-transparent px-4 py-2 text-sm focus:border-electric-500 outline-none"
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  </div>
);

export default CarFilter;
