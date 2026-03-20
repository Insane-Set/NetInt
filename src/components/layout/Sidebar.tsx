import Link from 'next/link';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.logoIcon}></div>
        <h2>NetIntel</h2>
      </div>
      
      <nav className={styles.nav}>
        <Link href="/" className={`${styles.navItem} ${styles.active}`}>
          Dashboard
        </Link>
        <Link href="/shortlist" className={styles.navItem}>
          My Shortlist
        </Link>
        <Link href="/outreach" className={styles.navItem}>
          Outreach
        </Link>
        <Link href="/settings" className={styles.navItem}>
          Settings
        </Link>
      </nav>
      
      <div className={styles.profile}>
        <div className={styles.avatar}>U</div>
        <div className={styles.profileInfo}>
          <span className={styles.username}>User</span>
          <span className={styles.role}>Owner</span>
        </div>
      </div>
    </aside>
  );
}
