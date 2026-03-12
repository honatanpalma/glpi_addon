"use client";

import { useState } from "react";
import { Download, FileText, Search, Check, Printer, CheckCircle2, MonitorSmartphone, Keyboard, Clock } from "lucide-react";
import styles from "./audit.module.css";
import Modal from "@/components/Modal/Modal";

export default function AuditPage() {
  const [isExporting, setIsExporting] = useState(false);
  const [isSelectUserModalOpen, setIsSelectUserModalOpen] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => setIsExporting(false), 2000);
  };
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Financial Audit Center</h1>
          <p className={styles.subtitle}>Generate assignment documents and track financial depreciation.</p>
        </div>
        <div className={styles.headerActions}>
          <button 
            className={`${styles.secondaryBtn} ${isExporting ? styles.successState : ''}`}
            onClick={handleExport}
            disabled={isExporting}
          >
            {isExporting ? <CheckCircle2 size={16} /> : <Download size={16} />}
            {isExporting ? "Exported!" : "Export CSV"}
          </button>
          <button className={styles.primaryBtn} onClick={() => setIsSelectUserModalOpen(true)}>
            <FileText size={16} /> Generate Asset Sheet
          </button>
        </div>
      </header>

      <div className={styles.grid}>
        <div className={styles.leftCol}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h3 className={styles.panelTitle}>Employee Assignment</h3>
              <span className={styles.badgeGreen}>Audit Ready</span>
            </div>
            
            <div className={styles.selectedUser}>
              <div className={styles.avatarLarge}>SJ</div>
              <div className={styles.userInfo}>
                <span className={styles.userLabel}>Currently Selected</span>
                <h4 className={styles.userName}>Sarah Jenkins</h4>
                <p className={styles.userDept}>Senior UI/UX Designer • Product Team</p>
              </div>
              <button 
                className={styles.changeLink}
                onClick={(e) => { e.preventDefault(); setIsSelectUserModalOpen(true); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Change
              </button>
            </div>

            <div className={styles.assetList}>
              <div className={styles.assetRow}>
                <div className={styles.assetIcon}><MonitorSmartphone size={18}/></div>
                <div className={styles.assetInfo}>
                  <h5>MacBook Pro 16" (M2 Max)</h5>
                  <span>ID: #ASSET-8829</span>
                </div>
                <div className={styles.assetFinancials}>
                  <strong>$3,499.00</strong>
                  <span className={styles.depr}>DEPR: -$420/YR</span>
                </div>
              </div>

              <div className={styles.assetRow}>
                <div className={styles.assetIcon}><MonitorSmartphone size={18}/></div>
                <div className={styles.assetInfo}>
                  <h5>Pro Display XDR</h5>
                  <span>ID: #ASSET-4102</span>
                </div>
                <div className={styles.assetFinancials}>
                  <strong>$4,999.00</strong>
                  <span className={styles.depr}>DEPR: -$650/YR</span>
                </div>
              </div>

              <div className={styles.assetRow}>
                <div className={styles.assetIcon}><Keyboard size={18}/></div>
                <div className={styles.assetInfo}>
                  <h5>Magic Keyboard & Mouse</h5>
                  <span>ID: #ASSET-0921</span>
                </div>
                <div className={styles.assetFinancials}>
                  <strong>$199.00</strong>
                  <span className={styles.depr}>DEPR: -$50/YR</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.metricRow}>
            <div className={styles.panel}>
              <span className={styles.metricLabel}>TOTAL BOOK VALUE</span>
              <h2 className={styles.metricLarge}>$8,697.00</h2>
              <div className={styles.statusLine}>
                <Check size={14} className={styles.textGreen}/>
                <span className={styles.textGreen}>Verified for 2024 Audit</span>
              </div>
            </div>
            <div className={styles.panel}>
              <span className={styles.metricLabel}>ANNUAL DEPRECIATION</span>
              <h2 className={styles.metricLarge}>$1,120.00</h2>
              <div className={styles.statusLine}>
                <Clock size={14} className={styles.textBlue}/>
                <span className={styles.textBlue}>Next review in 4 months</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.previewCol}>
          <div className={styles.pdfBrowser}>
            <div className={styles.pdfBrowserHeader}>
              <div className={styles.pdfTitle}>
                <FileText size={16}/>
                <span>PREVIEW: ASSET_SHEET_JENKINS_S.PDF</span>
              </div>
              <div className={styles.pdfActions}>
                <Search size={16}/>
                <Printer size={16}/>
              </div>
            </div>
            <div className={styles.pdfPage}>
              <div className={styles.watermark}><Check size={120}/></div>
              
              <h2 className={styles.docTitle}>IT ASSET ASSIGNMENT</h2>
              <p className={styles.docRef}>REF NO: IT-2024-00129-SJ</p>
              
              <div className={styles.docHeaderInfo}>
                <div className={styles.docCol}>
                  <label>ASSIGNEE</label>
                  <strong>Sarah Jenkins</strong>
                  <span>UI/UX Department</span>
                </div>
                <div className={styles.docCol}>
                  <label>EFFECTIVE DATE</label>
                  <strong>October 24, 2023</strong>
                  <span>Review Date: Oct 2024</span>
                </div>
              </div>

              <table className={styles.docTable}>
                <thead>
                  <tr>
                    <th>ASSET DESCRIPTION</th>
                    <th style={{textAlign: "right"}}>CONDITION</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Apple MacBook Pro 16" - M2 Max / 64GB / 2TB</td>
                    <td style={{textAlign: "right"}}>Excellent</td>
                  </tr>
                  <tr>
                    <td>Apple Pro Display XDR - 32" Nano-Texture</td>
                    <td style={{textAlign: "right"}}>Pristine</td>
                  </tr>
                  <tr>
                    <td>Peripherals Bundle (Keyboard, Mouse, Cables)</td>
                    <td style={{textAlign: "right"}}>New</td>
                  </tr>
                </tbody>
              </table>

              <div className={styles.docSigs}>
                <div className={styles.sigBox}>
                  <label>AUTHORIZED IT OFFICER SIGNATURE</label>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/f/fc/Signature_of_John_Hancock.svg" alt="Sig" className={styles.sigImg} />
                  <span>Alex Rivers</span>
                </div>
                <div className={styles.sigBox}>
                  <label>EMPLOYEE ACKNOWLEDGMENT</label>
                  <div className={styles.sigLineDashed}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Select User Modal */}
      <Modal 
        isOpen={isSelectUserModalOpen} 
        onClose={() => setIsSelectUserModalOpen(false)} 
        title="Select Employee for Asset Sheet"
      >
        <form className={styles.modalForm} onSubmit={(e) => { e.preventDefault(); setIsSelectUserModalOpen(false); }}>
          <div className={styles.inputGroupFull}>
            <label>Employee Name or ID</label>
            <input type="text" placeholder="Search team member..." className={styles.inputFull} autoFocus />
          </div>
          <div className={styles.inputGroupFull}>
            <label>Department Override</label>
            <select className={styles.selectFull}>
              <option>Default (UI/UX Department)</option>
              <option>Engineering</option>
              <option>Sales</option>
            </select>
          </div>
          <div className={styles.modalActions}>
             <button type="button" className={styles.secondaryBtnFull} onClick={() => setIsSelectUserModalOpen(false)}>Cancel</button>
             <button type="submit" className={styles.primaryBtnFull}>Generate Sheet</button>
          </div>
        </form>
      </Modal>

    </div>
  );
}
