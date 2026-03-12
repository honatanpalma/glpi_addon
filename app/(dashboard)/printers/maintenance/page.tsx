"use client";

import { useState } from "react";
import { Wrench, CheckCircle2, History, AlertCircle, Plus, PenTool, Loader2 } from "lucide-react";
import styles from "./maintenance.module.css";

export default function PrinterMaintenancePage() {
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1500);
  };

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => setIsLoadingMore(false), 1000);
  };
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Printer Maintenance Log</h1>
        <p className={styles.subtitle}>Document repairs, page counts, and toner replacements.</p>
      </header>

      <div className={styles.grid}>
        <div className={styles.sideCol}>
          <div className={styles.panel}>
            <div className={styles.panelHeaderWithIcon}>
              <Wrench size={20} className={styles.primaryIcon} />
              <h2 className={styles.panelTitle}>Log New Entry</h2>
            </div>
            
            <div className={styles.formGroup}>
              <label>Select Printer</label>
              <select className={styles.select}>
                <option>PRN-HQ-FL4-01 (LaserJet M404)</option>
                <option>PRN-LOG-02 (Brother HL-L8360CDW)</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>Maintenance Type</label>
              <select className={styles.select}>
                <option>Toner Replacement</option>
                <option>Paper Jam Clear</option>
                <option>Drum Replacement</option>
                <option>Firmware Update</option>
                <option>Hardware Repair</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>Current Page Count</label>
              <input type="number" placeholder="e.g. 42500" className={styles.input} />
            </div>

            <div className={styles.formGroup}>
              <label>Service Notes</label>
              <textarea placeholder="Describe action taken..." className={styles.textarea} rows={4}></textarea>
            </div>

            <button 
              className={`${styles.primaryBtnFull} ${isSaving ? styles.successStateSubmit : ''}`}
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving ? <Loader2 size={16} className={styles.spinIcon} /> : <Plus size={16} />} 
              {isSaving ? "Saving Entry..." : "Save Log Entry"}
            </button>
          </div>

          <div className={styles.alertCard}>
            <div className={styles.alertTop}>
              <AlertCircle size={20} className={styles.iconWarn} />
              <h3>Action Needed</h3>
            </div>
            <p><strong>PRN-HQ-FL3-02</strong> is reporting generic paper feed errors. Maintenance highly advised.</p>
          </div>
        </div>

        <div className={styles.mainCol}>
          <div className={styles.panel}>
            <div className={styles.panelHeaderWithIcon}>
              <History size={20} className={styles.primaryIcon} />
              <h2 className={styles.panelTitle}>Recent Global Maintenance</h2>
            </div>

            <div className={styles.timeline}>
              <div className={styles.timelineItem}>
                <div className={`${styles.timelineIcon} ${styles.bgBlue}`}><PenTool size={16}/></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineHeader}>
                    <h4>Toner Replacement (Black & Cyan)</h4>
                    <span className={styles.timeLabel}>TODAY, 10:24 AM</span>
                  </div>
                  <p className={styles.printerTarget}>PRN-HQ-FL4-01 • Page Count: 14,290</p>
                  <p className={styles.notes}>Replaced empty K and C cartridges with genuine HP supplies. Calibrated successfully.</p>
                  <div className={styles.authorBadge}>Logged by: M. Garcia</div>
                </div>
              </div>

              <div className={styles.timelineItem}>
                <div className={`${styles.timelineIcon} ${styles.bgGray}`}><Wrench size={16}/></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineHeader}>
                    <h4>Fuser Unit Cleaning</h4>
                    <span className={styles.timeLabel}>YESTERDAY, 02:15 PM</span>
                  </div>
                  <p className={styles.printerTarget}>PRN-LOG-02 • Page Count: 88,102</p>
                  <p className={styles.notes}>Roller was smudging pages. Cleaned with isopropyl alcohol. Test print OK.</p>
                  <div className={styles.authorBadge}>Logged by: IT Support Engine</div>
                </div>
              </div>

              <div className={styles.timelineItem}>
                <div className={`${styles.timelineIcon} ${styles.bgGreen}`}><CheckCircle2 size={16}/></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineHeader}>
                    <h4>Firmware Upgrade v2.4</h4>
                    <span className={styles.timeLabel}>OCT 18, 2023</span>
                  </div>
                  <p className={styles.printerTarget}>PRN-EXEC-01 • Page Count: 5,200</p>
                  <p className={styles.notes}>Patched known security vulnerability (CVE-2023-XXXX). Applied via GLPI remote script.</p>
                  <div className={styles.authorBadge}>Logged by: System Auto</div>
                </div>
              </div>
            </div>

            <button 
              className={styles.loadMoreBtn}
              onClick={handleLoadMore}
              disabled={isLoadingMore}
            >
              {isLoadingMore ? "LOADING..." : "LOAD OLDER LOGS"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
