import clsx from 'clsx';
import { Trash2 } from 'lucide-react';
import { FilterType } from '@/types';
import styles from './FilterBar.module.css';

type FilterBarProps = {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  completedCount: number;
  onClearCompleted: () => void;
};

export default function FilterBar({ filter, onFilterChange, completedCount, onClearCompleted }: FilterBarProps) {
  const filters: FilterType[] = ['all', 'active', 'completed'];

  return (
    <div className={styles.bar}>
      <div className={styles.filters}>
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={clsx(styles.filterBtn, filter === f && styles.active)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className={styles.clearBtn} onClick={onClearCompleted}>
          <Trash2 size={14} />
          <span>Clear completed ({completedCount})</span>
        </button>
      )}
    </div>
  );
}
