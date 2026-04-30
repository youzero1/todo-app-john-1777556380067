import { CheckCircle2, Circle, LayoutList } from 'lucide-react';
import styles from './StatsBar.module.css';

type StatsBarProps = {
  total: number;
  active: number;
  completed: number;
};

export default function StatsBar({ total, active, completed }: StatsBarProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.stat}>
        <LayoutList size={18} className={styles.icon} />
        <div>
          <div className={styles.value}>{total}</div>
          <div className={styles.label}>Total</div>
        </div>
      </div>
      <div className={styles.divider} />
      <div className={styles.stat}>
        <Circle size={18} className={styles.iconActive} />
        <div>
          <div className={styles.value}>{active}</div>
          <div className={styles.label}>Active</div>
        </div>
      </div>
      <div className={styles.divider} />
      <div className={styles.stat}>
        <CheckCircle2 size={18} className={styles.iconDone} />
        <div>
          <div className={styles.value}>{completed}</div>
          <div className={styles.label}>Done</div>
        </div>
      </div>
    </div>
  );
}
