"use client";

import { KeyRound, Plus, Filter, Download, AlertTriangle, CheckCircle2, Search } from "lucide-react";
import styles from "./licenses.module.css";

export default function LicensesPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Software Licenses</h1>
          <p className={styles.subtitle}>Track digital asset allocations, compliance, and expiration dates.</p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.secondaryBtn}>
            <Download size={16} /> Export
          </button>
          <button className={styles.primaryBtn}>
            <Plus size={16} /> Add License
          </button>
        </div>
      </header>

      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>Total Active Licenses</span>
          <h2 className={styles.metricValue}>1,248</h2>
          <div className={styles.trendRow}>
            <span className={styles.trendUp}>+12 this month</span>
          </div>
        </div>
        
        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>Expiring Within 30d</span>
          <h2 className={styles.metricValueWarn}>42</h2>
          <div className={styles.trendRow}>
            <span className={styles.trendWarn}>Requires immediate action</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>Compliance Score</span>
          <h2 className={styles.metricValueSuccess}>98%</h2>
          <div className={styles.trendRow}>
            <span className={styles.trendSuccess}>Optimal range</span>
          </div>
        </div>
      </div>

      <div className={styles.mainPanel}>
        <div className={styles.toolbar}>
          <div className={styles.searchWrapper}>
            <Search size={16} className={styles.searchIcon} />
            <input type="text" placeholder="Search by software name, publisher, or key..." className={styles.searchInput} />
          </div>
          <button className={styles.filterBtn}>
            <Filter size={16} /> Filters
          </button>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>SOFTWARE</th>
              <th>PUBLISHER</th>
              <th>UTILIZATION</th>
              <th>EXPIRATION</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div className={styles.softwareCell}>
                  <div className={styles.appIcon} style={{backgroundColor: '#E0F2FE', color: '#0284C7'}}><KeyRound size={16}/></div>
                  <div>
                    <strong>Adobe Creative Cloud</strong>
                    <span>All Apps Plan • v2024</span>
                  </div>
                </div>
              </td>
              <td>Adobe Inc.</td>
              <td>
                <div className={styles.utilization}>
                  <div className={styles.utilMeta}><span>142 / 150</span><span>94%</span></div>
                  <div className={styles.barWrap}><div className={styles.barFill} style={{width: '94%', backgroundColor: '#3B82F6'}}></div></div>
                </div>
              </td>
              <td>Nov 15, 2024</td>
              <td><span className={styles.badgeSuccess}><CheckCircle2 size={12}/> Active</span></td>
            </tr>

            <tr>
              <td>
                <div className={styles.softwareCell}>
                  <div className={styles.appIcon} style={{backgroundColor: '#FEF3C7', color: '#D97706'}}><KeyRound size={16}/></div>
                  <div>
                    <strong>JetBrains All Products</strong>
                    <span>Enterprise Yearly</span>
                  </div>
                </div>
              </td>
              <td>JetBrains s.r.o.</td>
              <td>
                <div className={styles.utilization}>
                  <div className={styles.utilMeta}><span>45 / 45</span><span>100%</span></div>
                  <div className={styles.barWrap}><div className={styles.barFill} style={{width: '100%', backgroundColor: '#10B981'}}></div></div>
                </div>
              </td>
              <td className={styles.textWarn}>Oct 28, 2023</td>
              <td><span className={styles.badgeWarn}><AlertTriangle size={12}/> Expiring</span></td>
            </tr>

            <tr>
              <td>
                <div className={styles.softwareCell}>
                  <div className={styles.appIcon} style={{backgroundColor: '#F3E8FF', color: '#9333EA'}}><KeyRound size={16}/></div>
                  <div>
                    <strong>Figma Organization</strong>
                    <span>Design & FigJam</span>
                  </div>
                </div>
              </td>
              <td>Figma, Inc.</td>
              <td>
                <div className={styles.utilization}>
                  <div className={styles.utilMeta}><span>28 / 50</span><span>56%</span></div>
                  <div className={styles.barWrap}><div className={styles.barFill} style={{width: '56%', backgroundColor: '#3B82F6'}}></div></div>
                </div>
              </td>
              <td>Mar 01, 2025</td>
              <td><span className={styles.badgeSuccess}><CheckCircle2 size={12}/> Active</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
