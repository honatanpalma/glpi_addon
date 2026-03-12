"use client";

import { useState } from "react";
import { Download, Plus, ArrowRight, CheckCircle2, Navigation, Inbox, Search, User, MonitorSmartphone } from "lucide-react";
import styles from "./transfers.module.css";
import Modal from "@/components/Modal/Modal";

export default function TransfersPage() {
  const [isExporting, setIsExporting] = useState(false);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isApproved, setIsApproved] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => setIsExporting(false), 2000);
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // alert or reset could go here
    }, 1500);
  };
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Asset Transfers</h1>
          <p className={styles.subtitle}>Manage hardware movements between personnel and departments</p>
        </div>
        <div className={styles.headerActions}>
          <button 
            className={`${styles.secondaryBtn} ${isExporting ? styles.successState : ''}`}
            onClick={handleExport}
            disabled={isExporting}
          >
            {isExporting ? <CheckCircle2 size={16} /> : <Download size={16} />}
            {isExporting ? "Downloaded!" : "Download Report"}
          </button>
          <button className={styles.primaryBtn} onClick={() => setIsNewModalOpen(true)}>
            <Plus size={16} /> Start New Transfer
          </button>
        </div>
      </header>

      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricTop}>
            <span className={styles.metricLabel}>Pending Requests</span>
            <div className={styles.metricIconWrap}><Inbox size={20} className={styles.iconOrange}/></div>
          </div>
          <h2 className={styles.metricValueOrange}>12</h2>
          <span className={styles.metricTrendGreen}>+2% this week</span>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricTop}>
            <span className={styles.metricLabel}>In Transit</span>
            <div className={styles.metricIconWrap}><Navigation size={20} className={styles.iconBlue}/></div>
          </div>
          <h2 className={styles.metricValueBlue}>05</h2>
          <span className={styles.metricTrendGray}>Active movement</span>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricTop}>
            <span className={styles.metricLabel}>Completed (MTD)</span>
            <div className={styles.metricIconWrap}><CheckCircle2 size={20} className={styles.iconGreen}/></div>
          </div>
          <h2 className={styles.metricValueGreen}>148</h2>
          <span className={styles.metricTrendGreen}>+12% vs last month</span>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.leftCol}>
          <div className={styles.formPanel}>
            <div className={styles.panelHeader}>
              <h3 className={styles.panelTitle}>Initiate New Transfer</h3>
              <p className={styles.panelSubtitle}>GLPI synchronization active</p>
            </div>

            <div className={styles.formGroup}>
              <label>Search Asset</label>
              <div className={styles.inputWrapper}>
                <Search size={16} className={styles.inputIcon} />
                <input type="text" placeholder="SN: 8F92-K10 or Asset Name" className={styles.input} />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Current Owner (Detected)</label>
              <div className={styles.ownerCard}>
                <div className={styles.tinyAvatar}><User size={14}/></div>
                <span>Sarah Jenkins (Design Team)</span>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>New Owner</label>
              <select className={styles.select}>
                <option>Select user from GLPI directory</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>Reason for Transfer</label>
              <select className={styles.select}>
                <option>Onboarding</option>
              </select>
            </div>

            <button 
              className={`${styles.submitBtn} ${isSubmitting ? styles.successStateSubmit : ''}`}
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? "SUBMITTING..." : "SUBMIT TRANSFER REQUEST"} 
              {!isSubmitting && <Navigation size={18} />}
            </button>
          </div>
        </div>

        <div className={styles.rightCol}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h3 className={styles.panelTitle}>Pending & In Transit</h3>
              <span className={styles.badgeOrange}>12 ACTIVE</span>
            </div>
            
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ASSET DETAIL</th>
                  <th>MOVEMENT</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className={styles.assetCell}>
                      <div className={styles.assetIcon}><MonitorSmartphone size={16} /></div>
                      <div>
                        <strong>MacBook Pro 16"</strong>
                        <span>SN: MB16-2023-4412</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className={styles.movement}>
                      <span className={styles.userTag}>S. Jenkins</span>
                      <ArrowRight size={14} className={styles.arrow} />
                      <span className={styles.userTagBlue}>D. Chen</span>
                    </div>
                  </td>
                  <td><span className={styles.statusBlue}>IN TRANSIT</span></td>
                  <td>
                    {isConfirmed ? (
                      <span className={styles.statusGreen}><CheckCircle2 size={14}/> Confirmed</span>
                    ) : (
                      <button className={styles.actionBtnGreen} onClick={() => setIsConfirmed(true)}>Confirm Receipt</button>
                    )}
                  </td>
                </tr>

                <tr>
                  <td>
                    <div className={styles.assetCell}>
                      <div className={styles.assetIcon}><MonitorDisplay size={16} /></div>
                      <div>
                        <strong>Dell UltraSharp 27"</strong>
                        <span>SN: DELL-U27-0992</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className={styles.movement}>
                      <span className={styles.userTag}>IT Storage</span>
                      <ArrowRight size={14} className={styles.arrow} />
                      <span className={styles.userTagBlue}>M. Garcia</span>
                    </div>
                  </td>
                  <td><span className={styles.statusOrange}>REQUESTED</span></td>
                  <td>
                    {isApproved ? (
                      <span className={styles.statusGreen}><CheckCircle2 size={14}/> Approved</span>
                    ) : (
                      <button className={styles.actionBtnGray} onClick={() => setIsApproved(true)}>Approve</button>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h3 className={styles.panelTitle}>Transfer History</h3>
            </div>
            
            <div className={styles.timeline}>
              <div className={styles.timelineItem}>
                <div className={`${styles.timelineIcon} ${styles.bgGreen}`}><CheckCircle2 size={16}/></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineHeader}>
                    <h4>Transfer Completed: iPad Pro 12.9"</h4>
                    <span className={styles.timeLabel}>2 HOURS AGO</span>
                  </div>
                  <p>From Robert Smith to Engineering Lab</p>
                  <div className={styles.timelineActions}>
                    <button className={styles.metaBtn}><Download size={14}/> VIEW RECEIPT</button>
                    <button className={styles.metaBtnPrimary}><Navigation size={14}/> GLPI RECORD</button>
                  </div>
                </div>
              </div>

              <div className={styles.timelineItem}>
                <div className={`${styles.timelineIcon} ${styles.bgBlue}`}><Navigation size={16}/></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineHeader}>
                    <h4>Handover Initiated: iPhone 15 Pro</h4>
                    <span className={styles.timeLabel}>OCT 24, 09:12 AM</span>
                  </div>
                  <p>Onboarding: New Hire Maria Garcia</p>
                </div>
              </div>

              <div className={styles.timelineItem}>
                <div className={`${styles.timelineIcon} ${styles.bgGray}`}><Inbox size={16}/></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineHeader}>
                    <h4>End of Cycle: Monitor 24"</h4>
                    <span className={styles.timeLabel}>OCT 23, 04:45 PM</span>
                  </div>
                  <p>Moved to Surplus / E-Waste Disposal</p>
                </div>
              </div>
            </div>

            <button 
              className={styles.loadMoreBtn}
              onClick={() => { setIsLoadingMore(true); setTimeout(() => setIsLoadingMore(false), 1000); }}
              disabled={isLoadingMore}
            >
              {isLoadingMore ? "LOADING..." : "LOAD MORE HISTORY"}
            </button>
          </div>
        </div>
      </div>

      {/* New Transfer Modal */}
      <Modal 
        isOpen={isNewModalOpen} 
        onClose={() => setIsNewModalOpen(false)} 
        title="Quick Asset Transfer"
      >
        <form className={styles.modalForm} onSubmit={(e) => { e.preventDefault(); setIsNewModalOpen(false); }}>
          <div className={styles.inputGroupFull}>
            <label>Asset Serial Number</label>
            <input type="text" placeholder="Scan or enter SN..." className={styles.inputFull} autoFocus />
          </div>
          <div className={styles.inputGroupFull}>
            <label>Target Employee</label>
            <select className={styles.selectFull}>
              <option>Search employee directory...</option>
              <option>John Doe (Engineering)</option>
              <option>Sarah Chen (Product)</option>
            </select>
          </div>
          <div className={styles.inputGroupFull}>
            <label>Authorization Note</label>
            <input type="text" placeholder="Required for transfer approval..." className={styles.inputFull} />
          </div>
          <div className={styles.modalActions}>
             <button type="button" className={styles.secondaryBtnFull} onClick={() => setIsNewModalOpen(false)}>Cancel</button>
             <button type="submit" className={styles.primaryBtnFull}>Initiate</button>
          </div>
        </form>
      </Modal>

    </div>
  );
}

// Mock Missing icon locally
function MonitorDisplay(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>
}
