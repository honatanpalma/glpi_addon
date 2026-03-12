"use client";

import { useState } from "react";
import { Calendar, Download, Clock, MoreVertical, FileText, CheckCircle2 } from "lucide-react";
import styles from "./reports.module.css";
import Modal from "@/components/Modal/Modal";

export default function AdvancedReportsPage() {
  const [isExporting, setIsExporting] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => setIsExporting(false), 2000);
  };
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Advanced Reports</h1>
          <p className={styles.subtitle}>Real-time system-wide analytics and performance metrics.</p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.secondaryBtn} onClick={() => setIsScheduleModalOpen(true)}>
            <Clock size={16} /> Schedule Report
          </button>
          <button 
            className={`${styles.primaryBtn} ${isExporting ? styles.successState : ''}`}
            onClick={handleExport}
            disabled={isExporting}
          >
            {isExporting ? <CheckCircle2 size={16} /> : <Download size={16} />}
            {isExporting ? "Exported!" : "Export Data"}
          </button>
        </div>
      </header>

      <div className={styles.filtersBar}>
        <div className={styles.filterGroup}>
          <label>ASSET TYPE</label>
          <select className={styles.select}><option>All Categories</option></select>
        </div>
        <div className={styles.filterGroup}>
          <label>DEPARTMENT</label>
          <select className={styles.select}><option>All Departments</option></select>
        </div>
        <div className={styles.filterGroup}>
          <label>USER ASSIGNMENT</label>
          <select className={styles.select}><option>Active Users</option></select>
        </div>
        <div className={styles.filterGroup}>
          <label>DATE RANGE</label>
          <div className={styles.dateInput}>
            <span>Oct 1, 2023 - Oct 31, 2023</span>
            <Calendar size={16} />
          </div>
        </div>
      </div>

      <div className={styles.bentoGridTop}>
        <div className={`${styles.panel} ${styles.allocPanel}`}>
          <div className={styles.panelHeader}>
            <div>
              <h3 className={styles.panelTitle}>Asset Allocation</h3>
              <p className={styles.panelSubtitle}>Distribution by department across the organization</p>
            </div>
            <button className={styles.iconBtn}><MoreVertical size={16}/></button>
          </div>
          <div className={styles.chartArea}>
            <div className={styles.allocBars}>
              <div className={styles.allocBarGroup}>
                <div className={styles.allocBar} style={{ height: "65%", backgroundColor: "#3B82F6" }}></div>
                <span>ENG</span>
              </div>
              <div className={styles.allocBarGroup}>
                <div className={styles.allocBar} style={{ height: "45%", backgroundColor: "#A855F7" }}></div>
                <span>PRD</span>
              </div>
              <div className={styles.allocBarGroup}>
                <div className={styles.allocBar} style={{ height: "55%", backgroundColor: "#10B981" }}></div>
                <span>SLS</span>
              </div>
              <div className={styles.allocBarGroup}>
                <div className={styles.allocBar} style={{ height: "75%", backgroundColor: "#3B82F6" }}></div>
                <span>HR</span>
              </div>
              <div className={styles.allocBarGroup}>
                <div className={styles.allocBar} style={{ height: "35%", backgroundColor: "#F59E0B" }}></div>
                <span>FIN</span>
              </div>
              <div className={styles.allocBarGroup}>
                <div className={styles.allocBar} style={{ height: "50%", backgroundColor: "#A855F7" }}></div>
                <span>OPS</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`${styles.panel} ${styles.expensePanel}`}>
          <div className={styles.panelHeader}>
            <div>
              <h3 className={styles.panelTitle}>Expense Breakdown</h3>
              <p className={styles.panelSubtitle}>Total expenditure per category</p>
            </div>
          </div>
          <div className={styles.donutArea}>
            <div className={styles.donutChart}>
              <div className={styles.donutInner}>
                <span className={styles.donutValue}>$42.8k</span>
                <span className={styles.donutLabel}>TOTAL COST</span>
              </div>
            </div>
            <div className={styles.donutLegend}>
              <div className={styles.legendRow}><span className={styles.dot} style={{ background: "#3B82F6" }}></span> Cloud Services <span>45%</span></div>
              <div className={styles.legendRow}><span className={styles.dot} style={{ background: "#10B981" }}></span> Hardware <span>25%</span></div>
              <div className={styles.legendRow}><span className={styles.dot} style={{ background: "#A855F7" }}></span> SaaS Subscriptions <span>30%</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bentoGridBottom}>
        <div className={`${styles.panel} ${styles.activityPanel}`}>
          <div className={styles.panelHeader}>
            <h3 className={styles.panelTitle}>System Activity</h3>
            <a href="#" className={styles.link}>View All Logs</a>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>USER</th>
                <th>ACTION</th>
                <th>OBJECT</th>
                <th>TIME</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><div className={styles.user}><span className={styles.avatarGray}>JD</span> John Doe</div></td>
                <td>Deprovisioned</td>
                <td>MacBook Pro M2</td>
                <td className={styles.textMuted}>2h ago</td>
                <td><span className={styles.badgeSuccess}>Complete</span></td>
              </tr>
              <tr>
                <td><div className={styles.user}><span className={styles.avatarBlue}>SC</span> Sarah Chen</div></td>
                <td>Assigned</td>
                <td>AWS Instance X2</td>
                <td className={styles.textMuted}>5h ago</td>
                <td><span className={styles.badgeWarn}>Pending</span></td>
              </tr>
              <tr>
                <td><div className={styles.user}><span className={styles.avatarPurple}>MK</span> Mike King</div></td>
                <td>Modified</td>
                <td>License #8821</td>
                <td className={styles.textMuted}>1d ago</td>
                <td><span className={styles.badgeSuccess}>Complete</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={`${styles.panel} ${styles.schedulePanel}`}>
          <div className={styles.panelHeader}>
            <h3 className={styles.panelTitle}>Scheduled Dates</h3>
            <div className={styles.calArrows}>
              <span>&lt;</span><span>&gt;</span>
            </div>
          </div>
          <div className={styles.miniCal}>
            <div className={styles.calDays}>
              <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
            </div>
            <div className={styles.calNums}>
              <span>26</span><span>27</span><span>28</span><span>29</span><span>30</span><span>1</span><span>2</span>
              <span>3</span><span className={styles.calActive}>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span>
              <span>10</span><span>11</span><span>12</span><span className={styles.calDark}>13</span><span>14</span><span>15</span><span>16</span>
            </div>
          </div>
          <div className={styles.scheduleItems}>
            <div className={styles.schItem}>
              <span className={styles.schTime}>09:00 AM</span>
              <span className={styles.schTitle}>Quarterly Budget Report</span>
            </div>
            <div className={styles.schItem}>
              <span className={styles.schTime}>02:30 PM</span>
              <span className={styles.schTitle}>Cloud Usage Sync</span>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Report Modal */}
      <Modal 
        isOpen={isScheduleModalOpen} 
        onClose={() => setIsScheduleModalOpen(false)} 
        title="Schedule Auto-Report"
      >
        <form className={styles.modalForm} onSubmit={(e) => { e.preventDefault(); setIsScheduleModalOpen(false); }}>
          <div className={styles.inputGroupFull}>
            <label>Report Name</label>
            <input type="text" defaultValue="Monthly Asset Allocation" className={styles.inputFull} required />
          </div>
          <div className={styles.inputGroupFull}>
            <label>Frequency</label>
            <select className={styles.selectFull}>
              <option>Weekly</option>
              <option>Bi-Weekly</option>
              <option>Monthly</option>
              <option>Quarterly</option>
            </select>
          </div>
          <div className={styles.inputGroupFull}>
            <label>Recipients (Comma separated)</label>
            <input type="text" defaultValue="it-team@company.com" className={styles.inputFull} required />
          </div>
          <div className={styles.modalActions}>
             <button type="button" className={styles.secondaryBtnFull} onClick={() => setIsScheduleModalOpen(false)}>Cancel</button>
             <button type="submit" className={styles.primaryBtnFull}>Save Schedule</button>
          </div>
        </form>
      </Modal>

    </div>
  );
}
