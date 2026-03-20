import styles from './Outreach.module.css';

export default function OutreachPage() {
  return (
    <div className={styles.container}>
      <header className="mb-4">
        <h1>Outreach Drafts</h1>
        <p className="text-secondary" style={{marginTop: '0.5rem'}}>Edit and finalize connection messages before manual sending.</p>
      </header>
      
      <div className={styles.draftsList}>
        <div className={`card ${styles.draftCard}`}>
          <div className={styles.draftHeader}>
            <div className="flex items-center gap-4">
              <div className={styles.avatar}>E</div>
              <div>
                <h3>Elena Rodriguez</h3>
                <p className="text-xs">Director of AI Automation at TechFlow Enterprises</p>
              </div>
            </div>
            <div className={styles.platformBadge}>LinkedIn</div>
          </div>
          
          <div className={styles.draftBody}>
            <label className={styles.label}>Connection Message</label>
            <textarea 
              className={styles.textarea}
              defaultValue={`Hi Elena, really enjoyed your recent post about the challenges of scaling internal LLM evaluation pipelines. It's a common bottleneck I'm seeing across AI automation teams. \n\nI'm active in the AI startup space and would love to connect and follow your work!`}
            />
            <div className={styles.charCount}>278 / 300 characters</div>
          </div>
          
          <div className={styles.editorTips}>
            <strong>Quality Check:</strong>
            <ul>
              <li><span className={styles.check}>&check;</span> References specific post hook</li>
              <li><span className={styles.check}>&check;</span> Natural tone</li>
              <li><span className={styles.check}>&check;</span> Under 300 characters</li>
            </ul>
          </div>
          
          <div className={styles.actions}>
            <button className="btn btn-primary">Mark as Sent</button>
            <button className="btn btn-accent">Copy to Clipboard</button>
          </div>
        </div>
      </div>
    </div>
  );
}
