"use client";

import { useState } from "react";
import { Printer, Network, MapPin, Droplet, Plus, Send, Loader2, CheckCircle2 } from "lucide-react";
import styles from "./setup.module.css";

export default function PrinterSetupPage() {
  const [isTesting, setIsTesting] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const handleTest = () => {
    setIsTesting(true);
    setTimeout(() => setIsTesting(false), 2000);
  };

  const handleRegister = () => {
    setIsRegistering(true);
    setTimeout(() => setIsRegistering(false), 2000);
  };
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>New Printer Setup</h1>
        <p className={styles.subtitle}>Register a new network printer and initialize its consumable trackers.</p>
      </header>

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          <div className={styles.panel}>
            <div className={styles.panelHeaderWithIcon}>
              <Printer size={20} className={styles.primaryIcon} />
              <h2 className={styles.panelTitle}>Printer Hardware Details</h2>
            </div>
            
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>Manufacturer</label>
                <select className={styles.select}>
                  <option>HP</option>
                  <option>Epson</option>
                  <option>Canon</option>
                  <option>Brother</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Model Number</label>
                <input type="text" placeholder="e.g. LaserJet Pro M404" className={styles.input} />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Serial Number (S/N)</label>
              <input type="text" placeholder="Scan or enter SN..." className={styles.input} />
            </div>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeaderWithIcon}>
              <Network size={20} className={styles.primaryIcon} />
              <h2 className={styles.panelTitle}>Network Configuration</h2>
            </div>
            
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>IP Address</label>
                <input type="text" placeholder="192.168.1.100" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>MAC Address</label>
                <input type="text" placeholder="00:1B:44:11:3A:B7" className={styles.input} />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Host Name</label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputPrefix}>PRN-</span>
                <input type="text" placeholder="HQ-FL4-01" className={styles.inputWithPrefix} />
              </div>
            </div>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeaderWithIcon}>
              <MapPin size={20} className={styles.primaryIcon} />
              <h2 className={styles.panelTitle}>Location Assignment</h2>
            </div>
            
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>Building / Site</label>
                <select className={styles.select}>
                  <option>HQ (Main Campus)</option>
                  <option>Logistics Center</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Floor / Room</label>
                <input type="text" placeholder="e.g. 4th Floor, Marketing Area" className={styles.input} />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.sideCol}>
          <div className={styles.panel}>
            <div className={styles.panelHeaderWithIcon}>
              <Droplet size={20} className={styles.primaryIcon} />
              <h2 className={styles.panelTitle}>Initial Consumables</h2>
            </div>
            
            <p className={styles.helperText}>Setting starting levels for GLPI auto-alerts.</p>

            <div className={styles.cartridgeList}>
              <div className={styles.cartridgeItem}>
                <div className={styles.cartLabel}>
                  <span className={styles.colorDot} style={{backgroundColor: '#000'}}></span>
                  Black (K)
                </div>
                <div className={styles.cartInput}>
                  <input type="number" defaultValue={100} className={styles.numInput} /> %
                </div>
              </div>

              <div className={styles.cartridgeItem}>
                <div className={styles.cartLabel}>
                  <span className={styles.colorDot} style={{backgroundColor: '#00FFFF'}}></span>
                  Cyan (C)
                </div>
                <div className={styles.cartInput}>
                  <input type="number" defaultValue={100} className={styles.numInput} /> %
                </div>
              </div>

              <div className={styles.cartridgeItem}>
                <div className={styles.cartLabel}>
                  <span className={styles.colorDot} style={{backgroundColor: '#FF00FF'}}></span>
                  Magenta (M)
                </div>
                <div className={styles.cartInput}>
                  <input type="number" defaultValue={100} className={styles.numInput} /> %
                </div>
              </div>

              <div className={styles.cartridgeItem}>
                <div className={styles.cartLabel}>
                  <span className={styles.colorDot} style={{backgroundColor: '#FFFF00'}}></span>
                  Yellow (Y)
                </div>
                <div className={styles.cartInput}>
                  <input type="number" defaultValue={100} className={styles.numInput} /> %
                </div>
              </div>
            </div>
          </div>

          <div className={styles.summaryPanel}>
            <h3 className={styles.summaryTitle}>Actions</h3>
            
            <button 
              className={`${styles.testBtn} ${isTesting ? styles.successStateSubmit : ''}`}
              onClick={handleTest}
              disabled={isTesting}
            >
              {isTesting ? <CheckCircle2 size={16} /> : <Send size={16} />} 
              {isTesting ? "Test Page Sent!" : "Print GLPI Test Page"}
            </button>

            <button 
              className={`${styles.primaryBtnFull} ${isRegistering ? styles.successStateSubmit : ''}`}
              onClick={handleRegister}
              disabled={isRegistering}
            >
              {isRegistering ? <Loader2 size={18} className={styles.spinIcon} /> : <Plus size={18} />} 
              {isRegistering ? "Registering..." : "Register Printer"}
            </button>
            <p className={styles.hintText}>This asset will be immediately available in the inventory.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
