import styles from './Shortlist.module.css';

// Mock Data
const mockProspects = [
  {
    id: 1,
    name: "Elena Rodriguez",
    role: "Director of AI Automation",
    company: "TechFlow Enterprises",
    track: "Track B: AI Builders",
    postSignal: "Hiring growing team",
    postHook: "Just mentioned struggling to scale their internal LLM evaluation pipeline in her latest post.",
    score: 95,
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "VP Quantitative Research",
    company: "Alpha Sigma Capital",
    track: "Track A: Quant/Finance",
    postSignal: "Pain point discussion",
    postHook: "Posted about the latency issues they face with current data feeds during high-volatility events.",
    score: 92,
  },
  {
    id: 3,
    name: "Sarah Jenkins",
    role: "Head of Engineering",
    company: "EuroTech Solutions (EU Sponsor)",
    track: "Track C: Visa Sponsors",
    postSignal: "Relocation friendly",
    postHook: "Looking for senior full-stack devs to join their Berlin office with full relocation support.",
    score: 88,
  }
];

export default function ShortlistPage() {
  return (
    <div className={styles.container}>
      <header className="mb-4">
        <h1>Review Shortlist</h1>
        <p className="text-secondary" style={{marginTop: '0.5rem'}}>Approve or reject generated prospects before drafting outreach messages.</p>
      </header>
      
      <div className={styles.prospectList}>
        {mockProspects.map(prospect => (
          <div key={prospect.id} className={`card ${styles.prospectCard}`}>
            <div className={styles.header}>
              <div className="flex items-center gap-4">
                <div className={styles.avatar}>{prospect.name.charAt(0)}</div>
                <div>
                  <h3>{prospect.name}</h3>
                  <p className="text-xs">{prospect.role} at {prospect.company}</p>
                </div>
              </div>
              <div className={styles.scoreBadge}>{prospect.score}</div>
            </div>
            
            <div className={styles.details}>
              <div className={styles.detailRow}>
                <span className={styles.label}>Track</span>
                <span className={styles.value}>{prospect.track}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.label}>Signal</span>
                <span className={styles.value}>{prospect.postSignal}</span>
              </div>
              <div className={styles.hookBox}>
                <span className={styles.label}>Conversation Hook</span>
                <p className={styles.hookText}>&quot;{prospect.postHook}&quot;</p>
              </div>
            </div>
            
            <div className={styles.actions}>
              <button className="btn btn-primary">Reject</button>
              <button className="btn btn-accent">Approve & Draft</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
