"use client";

import { useState } from "react";
import { Search, UserPlus, MonitorSmartphone, Trash2, Plus, Printer, Share2, Mail, CheckCircle2 } from "lucide-react";
import styles from "./delivery.module.css";
import Modal from "@/components/Modal/Modal";

export default function AssetDeliveryPage() {
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSendEmail = () => {
    // Mock sending email
    setEmailSent(true);
    setTimeout(() => {
      setIsEmailModalOpen(false);
      setEmailSent(false);
    }, 2000);
  };
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Asset Delivery</h1>
        <p className={styles.subtitle}>Assign hardware to employees and generate verification labels</p>
      </header>

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          
          <div className={styles.panel}>
            <div className={styles.panelHeaderWithIcon}>
              <UserPlus size={20} className={styles.primaryIcon} />
              <h2 className={styles.panelTitle}>Recipient Information</h2>
            </div>
            <div className={styles.inputGroup}>
              <label>Select User</label>
              <div className={styles.searchWrapper}>
                <input type="text" placeholder="Search user by name, ID or email..." className={styles.searchInput} />
              </div>
            </div>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeaderWithIcon}>
              <MonitorSmartphone size={20} className={styles.primaryIcon} />
              <h2 className={styles.panelTitle}>Asset Selection</h2>
            </div>
            
            <div className={styles.searchWrapper}>
              <Search size={18} className={styles.searchIcon} />
              <input type="text" placeholder="Search GLPI Inventory (Monitor, Keyboard, Mouse...)" className={styles.searchInputWithIcon} />
            </div>

            <div className={styles.selectedAssets}>
              <div className={styles.assetCard}>
                <div className={styles.assetIcon}><MonitorSmartphone size={20} /></div>
                <div className={styles.assetDetails}>
                  <h4>Dell UltraSharp 27" 4K</h4>
                  <p>SN: DE-99283-X | Tag: IT-2024-081</p>
                </div>
                <button className={styles.deleteBtn}><Trash2 size={18} /></button>
              </div>

              <div className={styles.assetCard}>
                <div className={styles.assetIcon}><MonitorSmartphone size={20} /></div>
                <div className={styles.assetDetails}>
                  <h4>Logitech MX Mechanical</h4>
                  <p>SN: LOGI-331-M | Tag: IT-2024-094</p>
                </div>
                <button className={styles.deleteBtn}><Trash2 size={18} /></button>
              </div>

              <button className={styles.addAssetBtn}>
                <Plus size={18} /> Add another asset
              </button>
            </div>
          </div>
        </div>

        <div className={styles.sideCol}>
          <div className={`${styles.panel} ${styles.qrPanel}`}>
            <span className={styles.badgeSecure}>✓ SECURE TRANSFER</span>
            <h3 className={styles.qrTitle}>Delivery QR Token</h3>
            
            <div className={styles.qrCodeWrapper}>
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=GLPI-DEL-2024" alt="QR Code" className={styles.qrImg}/>
            </div>

            <div className={styles.instructions}>
              <h4>How it works:</h4>
              <p>Ask the user to scan this code using their mobile GLPI app to digitally sign for the delivery.</p>
            </div>

            <div className={styles.actionButtons}>
              <button className={styles.primaryBtnFull} onClick={() => setIsPrintModalOpen(true)}>
                <Printer size={18} /> Print QR Label
              </button>
              <button className={styles.secondaryBtnFull} onClick={() => setIsEmailModalOpen(true)}>
                <Share2 size={18} /> Send to Email
              </button>
            </div>
          </div>

          <div className={styles.summaryPanel}>
            <h3 className={styles.summaryTitle}>DELIVERY SUMMARY</h3>
            <div className={styles.summaryItem}>
              <span>Recipient</span>
              <strong>Alex Rivera</strong>
            </div>
            <div className={styles.summaryItem}>
              <span>Total Items</span>
              <strong className={styles.largeNum}>02</strong>
            </div>
            <div className={styles.summaryItem}>
              <span>Location</span>
              <strong>HQ - Floor 4</strong>
            </div>
            <div className={styles.summaryItem}>
              <span>Status</span>
              <span className={styles.statusBadge}>PENDING SCAN</span>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.footerInfo}>
        Connected to GLPI Production Instance • Transaction ID: #DEL-2024-9981
      </div>

      {/* Print QR Label Modal */}
      <Modal 
        isOpen={isPrintModalOpen} 
        onClose={() => setIsPrintModalOpen(false)} 
        title="Print Delivery Label"
      >
        <div className={styles.printModalContent}>
          <div className={styles.printPreview}>
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=GLPI-DEL-2024" alt="QR Code" className={styles.printQrImg}/>
            <div className={styles.printText}>
              <p><strong>GLPI DELIVERY: #DEL-2024-9981</strong></p>
              <p>Recipient: Alex Rivera</p>
              <p>Items: 2</p>
              <p>Date: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
          <div className={styles.modalActions}>
             <button className={styles.secondaryBtn} onClick={() => setIsPrintModalOpen(false)}>Cancel</button>
             <button className={styles.primaryBtn} onClick={() => window.print()}>
               <Printer size={16} /> Confirm Print
             </button>
          </div>
        </div>
      </Modal>

      {/* Send to Email Modal */}
      <Modal 
        isOpen={isEmailModalOpen} 
        onClose={() => setIsEmailModalOpen(false)} 
        title="Send Verification Email"
      >
        <div className={styles.emailModalContent}>
          {emailSent ? (
            <div className={styles.successState}>
              <CheckCircle2 size={48} className={styles.successIcon} />
              <p>Delivery email sent to <strong>arivera@company.com</strong></p>
            </div>
          ) : (
            <>
              <p className={styles.emailDesc}>
                This will send the QR token to the recipient's corporate email address so they can accept the delivery securely from their mobile device.
              </p>
              <div className={styles.inputGroupFull}>
                <label>Recipient Email</label>
                <div className={styles.searchWrapper}>
                  <Mail size={18} className={styles.searchIcon} />
                  <input type="email" value="arivera@company.com" readOnly className={styles.searchInputWithIcon} />
                </div>
              </div>
              <div className={styles.modalActions}>
                <button className={styles.secondaryBtn} onClick={() => setIsEmailModalOpen(false)}>Cancel</button>
                <button className={styles.primaryBtn} onClick={handleSendEmail}>
                  <Share2 size={16} /> Send Email
                </button>
              </div>
            </>
          )}
        </div>
      </Modal>

    </div>
  );
}
