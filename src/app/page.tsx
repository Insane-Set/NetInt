import styles from './Dashboard.module.css';

export default function Dashboard() {
  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div>
          <h1>Overview</h1>
          <p className={styles.subtitle}>Networking Intelligence Discovery</p>
        </div>
        <div className={styles.timeInfo}>
          <h2>13:42 PM</h2>
          <p>20 March</p>
        </div>
      </header>
      
      <div className={styles.grid}>
        {/* Statistics Cards */}
        <div className={`card ${styles.statsCard}`}>
          <div className="flex justify-between items-center">
            <h3>Total Discovery Runs</h3>
            <button className="btn btn-primary">This Week &darr;</button>
          </div>
          <div className={styles.statsNumbers}>
            <div className={styles.stat}>
              <span className={styles.statValue}>52<span style={{fontSize: '1.5rem', color: 'var(--text-secondary)'}}>-71</span></span>
              <span className={styles.statLabel}>Quant/Finance tracks</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>29<span style={{fontSize: '1.5rem', color: 'var(--text-secondary)'}}>-37</span></span>
              <span className={styles.statLabel}>AI Builders</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>49<span style={{fontSize: '1.5rem', color: 'var(--text-secondary)'}}>-85</span></span>
              <span className={styles.statLabel}>Visa Sponsors</span>
            </div>
          </div>
        </div>
        
        {/* Track Trigger Card */}
        <div className={`card ${styles.triggerCard}`}>
          <div className="flex justify-between items-center mb-4">
            <h3>Discovery Tracks</h3>
            <span className={styles.badge}>Ready</span>
          </div>
          <p className="text-xs mb-4">Run all 3 tracks simultaneously to find high-quality contacts.</p>
          
          <button className="btn btn-fill w-full">Run Discovery (5 mins)</button>
          
          <div className={styles.trackList}>
            <div className={styles.trackItem}>
              <span className={styles.trackDot}></span>
              <span>Track A: Quant/Financial Execs</span>
            </div>
            <div className={styles.trackItem}>
              <span className={styles.trackDot}></span>
              <span>Track B: AI Automation Indies</span>
            </div>
            <div className={styles.trackItem}>
              <span className={styles.trackDot}></span>
              <span>Track C: Visa Sponsor Tech</span>
            </div>
          </div>
        </div>
        
        {/* Recent Shortlist Summary */}
        <div className={`card ${styles.trackingCard}`}>
          <div className="flex justify-between">
            <h3>Tracking</h3>
            <span>...</span>
          </div>
          <p className="text-xs mt-2">Pending outreach messages</p>
          <div className={styles.bigNumber}>
            10
          </div>
          <p className="text-xs" style={{marginTop: '0.5rem'}}>Waiting in Shortlist</p>
          <div className="mt-8">
            <a href="/shortlist" className="btn btn-accent">Review Shortlist</a>
          </div>
        </div>
        
        {/* Weekly Report Graph */}
        <div className={`card ${styles.reportCard}`}>
          <div className="flex justify-between items-center">
            <div>
              <h3>Weekly Report</h3>
              <p className="text-xs" style={{marginTop: '0.25rem'}}>Outreach acceptance rate progression</p>
            </div>
            <button className="btn btn-primary">Week &darr;</button>
          </div>
          
          <div className={styles.mockGraph}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
              const heights = ['30%', '40%', '85%', '60%', '50%', '20%', '15%'];
              const isToday = day === 'Wed';
              return (
                <div key={day} className={styles.barContainer}>
                  <div className={styles.statsDetails}>
                    <span>{20 + i * 5}</span>
                    <span style={{fontSize: '0.6rem'}}>sent</span>
                  </div>
                  <div 
                    className={styles.bar} 
                    style={{
                      height: heights[i], 
                      backgroundColor: isToday ? 'var(--accent-color)' : 'rgba(255,255,255,0.05)',
                      boxShadow: isToday ? '0 0 10px rgba(255,51,68,0.3)' : 'none'
                    }}
                  ></div>
                  <span style={{color: isToday ? 'var(--text-primary)' : 'var(--text-secondary)'}}>
                    {day} {isToday ? <span style={{color: 'var(--accent-color)'}}>&uarr;</span> : ''}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
