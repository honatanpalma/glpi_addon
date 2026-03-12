"use client";

import { useState } from "react";
import { Search, MonitorSmartphone, Trash2, ShieldAlert, ArrowLeftRight, UserMinus, Info, Loader2, CheckCircle2 } from "lucide-react";
import styles from "./offboarding.module.css";

export default function OffboardingPage() {
  const [isSearching, setIsSearching] = useState(false);
  const [isReturningAll, setIsReturningAll] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);
  const [asset1Returned, setAsset1Returned] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 1000);
  };

  const handleReturnAll = () => {
    setIsReturningAll(true);
    setTimeout(() => setIsReturningAll(false), 1500);
  };

  const handleComplete = () => {
    setIsCompleting(true);
    setTimeout(() => setIsCompleting(false), 2000);
  };
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>User Offboarding</h1>
        <p className={styles.subtitle}>Process asset returns and service hand-offs for departing team members.</p>
      </header>

      <div className={styles.searchPanel}>
        <div className={styles.inputGroup}>
          <label>Search Departing User</label>
          <div className={styles.searchRow}>
            <div className={styles.searchWrapper}>
              <Search size={18} className={styles.searchIcon} />
              <input type="text" placeholder="Sarah Jenkins" className={styles.searchInput} defaultValue="Sarah Jenkins" />
            </div>
            <button 
              className={styles.primaryBtn} 
              onClick={handleSearch}
              disabled={isSearching}
            >
              {isSearching ? <Loader2 size={16} className={styles.spinIcon} /> : "Select User"}
            </button>
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          <div className={styles.assetsHeader}>
            <h3>Assigned Assets (3)</h3>
            <button 
              className={styles.returnAllBtn} 
              onClick={handleReturnAll}
              disabled={isReturningAll}
            >
              {isReturningAll ? <Loader2 size={16} className={styles.spinIcon} /> : <ArrowLeftRight size={16}/>} 
              {isReturningAll ? "Processing..." : "Return All"}
            </button>
          </div>

          <div className={styles.assetList}>
            {/* Asset 1 Pending */}
            <div className={styles.assetCard}>
              <div className={styles.assetTop}>
                <div className={styles.assetIcon}><MonitorSmartphone size={24} /></div>
                <div className={styles.assetDetails}>
                  <h4>MacBook Pro 16" - M2 Max</h4>
                  <p>SN: GLPI-LAP-9923 | Tag: #4402</p>
                </div>
                <span className={styles.badgePending}>PENDING</span>
              </div>
              <div className={styles.assetActions}>
                <button className={styles.actionBtn}><UserMinus size={16}/> Transfer</button>
                {asset1Returned ? (
                  <span className={styles.textSuccess} style={{display:'flex', alignItems:'center', gap:'0.25rem', padding:'0.75rem', flex: 1, justifyContent:'center'}}><CheckCircle2 size={16}/> Returned</span>
                ) : (
                  <button className={styles.actionBtn} onClick={() => setAsset1Returned(true)}><ArrowLeftRight size={16}/> Return</button>
                )}
                <button className={`${styles.actionBtn} ${styles.actionBtnDanger}`}><ShieldAlert size={16}/> Damaged</button>
              </div>
            </div>

            {/* Asset 2 Recovered */}
            <div className={`${styles.assetCard} ${styles.assetCardRecovered}`}>
              <div className={styles.assetTop}>
                <div className={`${styles.assetIcon} ${styles.iconRecovered}`}><MonitorSmartphone size={24} /></div>
                <div className={styles.assetDetails}>
                  <h4>Dell UltraSharp 27" 4K</h4>
                  <p>SN: DELL-MON-0012 | Tag: #3118</p>
                  <p className={styles.textSuccess}>✓ Returned to Main Stock - Shelf B2</p>
                </div>
                <span className={styles.badgeRecovered}>RECOVERED</span>
              </div>
            </div>

            {/* Asset 3 Pending */}
            <div className={styles.assetCard}>
              <div className={styles.assetTop}>
                <div className={styles.assetIcon}><MonitorSmartphone size={24} /></div>
                <div className={styles.assetDetails}>
                  <h4>iPhone 14 Pro - 256GB</h4>
                  <p>SN: APPL-PH-552 | Tag: #8812</p>
                </div>
                <span className={styles.badgePending}>PENDING</span>
              </div>
              <div className={styles.assetActions}>
                <button className={styles.actionBtn}><UserMinus size={16}/> Transfer</button>
                <button className={styles.actionBtn}><ArrowLeftRight size={16}/> Return</button>
                <button className={`${styles.actionBtn} ${styles.actionBtnDanger}`}><ShieldAlert size={16}/> Damaged</button>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.sideCol}>
          <div className={styles.progressPanel}>
            <div className={styles.progressHeader}>
              <span className={styles.progressTitle}>OFFBOARDING PROGRESS</span>
              <h2 className={styles.progressUser}>Sarah Jenkins</h2>
            </div>
            
            <div className={styles.progressBody}>
              <div className={styles.progressMeta}>
                <span>Hand-off Status</span>
                <strong>1 / 3 Assets</strong>
              </div>
              <div className={styles.progressBarWrapper}>
                <div className={styles.progressBar} style={{width: "33%"}}></div>
              </div>

              <div className={styles.statusList}>
                <div className={styles.statusItem}>
                  <span>Asset Recovery</span>
                  <strong className={styles.textSuccess}>33%</strong>
                </div>
                <div className={styles.statusItem}>
                  <span>Network Access</span>
                  <strong className={styles.textWarn}>Active</strong>
                </div>
                <div className={styles.statusItem}>
                  <span>LDAP Status</span>
                  <strong className={styles.textDanger}>Locked</strong>
                </div>
              </div>

              <button 
                className={`${styles.completeBtn} ${isCompleting ? styles.successStateSubmit : ''}`}
                onClick={handleComplete}
                disabled={isCompleting}
              >
                {isCompleting ? <CheckCircle2 size={18} /> : <UserMinus size={18}/>}
                {isCompleting ? "Offboarding Complete!" : "Complete Offboarding"}
              </button>
              <p className={styles.disclaimer}>
                <i>This will update the GLPI API record and release all assigned licenses.</i>
              </p>
            </div>
          </div>

          <div className={styles.infoBox}>
            <div className={styles.infoIcon}><Info size={18}/></div>
            <div>
              <h5>Manager Hand-off</h5>
              <p>Sarah's direct manager is <strong>Mark Henderson</strong>. Transfers will automatically assign assets to him.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
