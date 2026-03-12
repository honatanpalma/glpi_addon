"use client";

import { useState, useEffect } from "react";
import { RefreshCw, MonitorSmartphone, Key, ArrowRightLeft, Wrench, MoreVertical, Plus, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import styles from "./dashboard.module.css";
import Modal from "@/components/Modal/Modal";
import { glpiService } from "@/services/glpi";

export default function DashboardPage() {
  const [isSyncing, setIsSyncing] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // API Data States
  const [isLoadingMetrics, setIsLoadingMetrics] = useState(true);
  const [metrics, setMetrics] = useState({ computers: 0, printers: 0, software: 0, users: 0 });
  const [apiError, setApiError] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoadingMetrics(true);
    setApiError(null);
    try {
      const [compRes, printRes, softRes, userRes] = await Promise.all([
        glpiService.getComputers(),
        glpiService.getPrinters(),
        glpiService.getSoftwareLicenses(),
        glpiService.getUsers()
      ]);

      if (compRes.error || printRes.error) {
        setApiError("Using offline mock data. Connect GLPI API via .env.local");
      }

      setMetrics({
        computers: compRes.data ? compRes.data.length : 124,
        printers: printRes.data ? printRes.data.length : 32,
        software: softRes.data ? softRes.data.length : 482,
        users: userRes.data ? userRes.data.length : 1240
      });

    } catch (e) {
      setApiError("Failed to connect to GLPI.");
    } finally {
      setIsLoadingMetrics(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSync = async () => {
    setIsSyncing(true);
    await loadData();
    setIsSyncing(false);
  };
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Asset Overview</h1>
          <p className={styles.subtitle}>
            {apiError ? (
              <><span className={styles.statusDotWarning}></span> {apiError}</>
            ) : (
              <><span className={styles.statusDot}></span> Live connected to GLPI API</>
            )}
          </p>
        </div>
        <div className={styles.headerActions}>
          <button 
            className={`${styles.secondaryBtn} ${isSyncing ? styles.syncing : ""}`}
            onClick={handleSync}
            disabled={isSyncing}
          >
            <RefreshCw size={16} className={isSyncing ? styles.spinIcon : ""} /> 
            {isSyncing ? "Syncing..." : "Force Sync"}
          </button>
          <button className={styles.primaryBtn} onClick={() => setIsAddModalOpen(true)}>
            <Plus size={16} /> Add Asset
          </button>
        </div>
      </header>

      <div className={styles.metricsGrid}>
        <div className={`${styles.metricCard} ${styles.borderBlue}`}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconBox} ${styles.iconBlue}`}>
              <MonitorSmartphone size={20} />
            </div>
            <span className={`${styles.badge} ${styles.badgeGreen}`}>+5%</span>
          </div>
          <p className={styles.metricLabel}>Total Computers & Printers</p>
          {isLoadingMetrics ? <div className={styles.skeletonText} /> : <h2 className={styles.metricValue}>{metrics.computers + metrics.printers}</h2>}
        </div>

        <div className={`${styles.metricCard} ${styles.borderGreen}`}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconBox} ${styles.iconGreen}`}>
              <Key size={20} />
            </div>
            <span className={`${styles.badge} ${styles.badgeGreen}`}>+12%</span>
          </div>
          <p className={styles.metricLabel}>Software Licenses</p>
          {isLoadingMetrics ? <div className={styles.skeletonText} /> : <h2 className={styles.metricValue}>{metrics.software}</h2>}
        </div>

        <div className={`${styles.metricCard} ${styles.borderYellow}`}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconBox} ${styles.iconYellow}`}>
              <ArrowRightLeft size={20} />
            </div>
            <span className={`${styles.badge} ${styles.badgeGray}`}>Steady</span>
          </div>
          <p className={styles.metricLabel}>Pending Transfers</p>
          <h2 className={styles.metricValue}>12</h2>
        </div>

        <div className={`${styles.metricCard} ${styles.borderRed}`}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconBox} ${styles.iconRed}`}>
              <Wrench size={20} />
            </div>
            <span className={`${styles.badge} ${styles.badgeRed}`}>+8%</span>
          </div>
          <p className={styles.metricLabel}>Assets for Repair</p>
          <h2 className={styles.metricValue}>43</h2>
        </div>
      </div>

      <div className={styles.mainGrid}>
        <div className={styles.bentoLeft}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h3 className={styles.panelTitle}>Assets by Type</h3>
              <select className={styles.select}>
                <option>This Month</option>
              </select>
            </div>
            <div className={styles.chartArea}>
              {/* Mock Bar Chart */}
              <div className={styles.bars}>
                <div className={styles.barGroup}>
                  <div className={`${styles.bar} ${styles.barBlue}`} style={{ height: "80%" }}></div>
                  <span className={styles.barLabel}>PCs</span>
                </div>
                <div className={styles.barGroup}>
                  <div className={`${styles.bar} ${styles.barGreen}`} style={{ height: "60%" }}></div>
                  <span className={styles.barLabel}>Laptops</span>
                </div>
                <div className={styles.barGroup}>
                  <div className={`${styles.bar} ${styles.barPurple}`} style={{ height: "40%" }}></div>
                  <span className={styles.barLabel}>Monitors</span>
                </div>
                <div className={styles.barGroup}>
                  <div className={`${styles.bar} ${styles.barYellow}`} style={{ height: "20%" }}></div>
                  <span className={styles.barLabel}>Other</span>
                </div>
              </div>
              <div className={styles.legend}>
                <div className={styles.legendItem}><span className={`${styles.dot} ${styles.bgBlue}`}></span> Computers <span>42%</span></div>
                <div className={styles.legendItem}><span className={`${styles.dot} ${styles.bgGreen}`}></span> Laptops <span>32%</span></div>
                <div className={styles.legendItem}><span className={`${styles.dot} ${styles.bgPurple}`}></span> Monitors <span>18%</span></div>
                <div className={styles.legendItem}><span className={`${styles.dot} ${styles.bgYellow}`}></span> Peripherals <span>8%</span></div>
              </div>
            </div>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h3 className={styles.panelTitle}>High Priority Assets</h3>
              <button className={styles.iconBtn}><MoreVertical size={16}/></button>
            </div>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Asset Name</th>
                  <th>Serial Number</th>
                  <th>Assigned To</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className={styles.cellWithIcon}>
                      <div className={styles.tinyIconBox}><MonitorSmartphone size={14}/></div>
                      <strong>MacBook Pro 16" (M2)</strong>
                    </div>
                  </td>
                  <td className={styles.textMuted}>SN-8294-XJ2</td>
                  <td>
                    <div className={styles.userCell}>
                      <div className={styles.avatar}>SJ</div>
                      <span>Sarah Jenkins</span>
                    </div>
                  </td>
                  <td><span className={styles.statusBadgeGreen}>ACTIVE</span></td>
                  <td><button className={styles.iconBtn}><MoreVertical size={16}/></button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.bentoRight}>
          <div className={`${styles.panel} ${styles.fullHeight}`}>
            <div className={styles.panelHeader}>
              <h3 className={styles.panelTitle}>Recent Activity</h3>
              <a href="#" className={styles.link}>View All</a>
            </div>
            <div className={styles.timeline}>
              <div className={styles.timelineItem}>
                <div className={styles.timelineIcon}><ArrowRightLeft size={16}/></div>
                <div className={styles.timelineContent}>
                  <h4>MacBook Pro #123 transferred to Sarah J.</h4>
                  <p>Just now • Asset Transfer</p>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={`${styles.timelineIcon} ${styles.iconGreen}`}><Plus size={16}/></div>
                <div className={styles.timelineContent}>
                  <h4>New Dell XPS 15 added to inventory</h4>
                  <p>45 mins ago • Inventory Add</p>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={`${styles.timelineIcon} ${styles.iconRed}`}><Wrench size={16}/></div>
                <div className={styles.timelineContent}>
                  <h4>Monitor #882 marked for repair</h4>
                  <p>2 hours ago • Maintenance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Asset Modal */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title="Register New Asset"
      >
        <form className={styles.modalForm} onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }}>
          <div className={styles.inputGroupFull}>
            <label>Asset Type</label>
            <select className={styles.selectFull}>
              <option>Computer / Laptop</option>
              <option>Monitor</option>
              <option>Mobile Phone</option>
              <option>Peripheral</option>
            </select>
          </div>
          <div className={styles.inputGroupFull}>
            <label>Serial Number (SN)</label>
            <input type="text" placeholder="e.g. SN-8294-XJ2" className={styles.inputFull} required />
          </div>
          <div className={styles.inputGroupFull}>
            <label>Model Name</label>
            <input type="text" placeholder="e.g. MacBook Pro 16" className={styles.inputFull} required />
          </div>
          <div className={styles.modalActions}>
             <button type="button" className={styles.secondaryBtnFull} onClick={() => setIsAddModalOpen(false)}>Cancel</button>
             <button type="submit" className={styles.primaryBtnFull}>Save Asset</button>
          </div>
        </form>
      </Modal>

    </div>
  );
}
