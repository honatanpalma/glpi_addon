"use client";

import { useState } from "react";
import { Smartphone, Search, Edit2, CheckCircle2, Loader2, UserPlus, Truck } from "lucide-react";
import styles from "./assignment.module.css";
import Modal from "@/components/Modal/Modal";

export default function DeviceAssignmentPage() {
  const [isSearching, setIsSearching] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditUserModalOpen, setIsEditUserModalOpen] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 1000);
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // alert or complete success step goes here
    }, 2000);
  };
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>New Device Assignment</h1>
        <p className={styles.subtitle}>Complete the form below to assign a mobile asset to a team member.</p>
      </header>

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          <div className={styles.panel}>
            <div className={styles.panelHeaderWithIcon}>
              <Smartphone size={20} className={styles.primaryIcon} />
              <h2 className={styles.panelTitle}>Phone Inventory Details</h2>
            </div>
            
            <div className={styles.formGroup}>
              <label>Phone Model</label>
              <select className={styles.select}>
                <option>Select device model...</option>
                <option>iPhone 15 Pro</option>
                <option>Samsung Galaxy S23</option>
              </select>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>IMEI Number</label>
                <input type="text" placeholder="Enter 15-digit IMEI" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>SIM Card ID (ICCID)</label>
                <input type="text" placeholder="Enter ICCID" className={styles.input} />
              </div>
            </div>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeaderWithIcon}>
              <div className={styles.userIconWrap}>
                <UserPlus size={16} />
              </div>
              <h2 className={styles.panelTitle}>User Assignment</h2>
            </div>
            
            <div className={styles.formGroup}>
              <label>Search User</label>
              <div className={styles.searchRow}>
                <div className={styles.searchWrapper}>
                  <Search size={18} className={styles.searchIcon} />
                  <input type="text" placeholder="Search by name, email or employee ID..." className={styles.searchInput} />
                </div>
                <button 
                  className={styles.secondaryBtn} 
                  onClick={handleSearch}
                  disabled={isSearching}
                >
                  {isSearching ? <Loader2 size={16} className={styles.spinIcon} /> : "Search"}
                </button>
              </div>
            </div>

            <div className={styles.userCardActive}>
              <div className={styles.avatar}>MT</div>
              <div className={styles.userInfo}>
                <h4>Marcus Thorne</h4>
                <p>Senior Project Manager • ID: #EM-4920</p>
              </div>
              <button className={styles.editBtn} onClick={() => setIsEditUserModalOpen(true)}>
                <Edit2 size={16}/>
              </button>
            </div>
          </div>
        </div>

        <div className={styles.sideCol}>
          <div className={styles.panel}>
            <h3 className={styles.panelTitle}>Agreement Checklist</h3>
            <div className={styles.checkboxList}>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" className={styles.checkbox} />
                <span>Employee has verified the device condition is 'New/Excellent'.</span>
              </label>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" className={styles.checkbox} />
                <span>User agrees to the Corporate Mobility Policy and Security terms.</span>
              </label>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" className={styles.checkbox} />
                <span>Device tracking is enabled for enterprise security purposes.</span>
              </label>
            </div>
          </div>

          <div className={styles.panel}>
            <h3 className={styles.panelTitle}>Confirm Delivery</h3>
            <div className={styles.signatureBox}>
              <span className={styles.sigLabel}>DIGITAL SIGNATURE</span>
              <div className={styles.sigPad}>
                <Edit2 size={24} className={styles.mutedIcon} />
                <p>Signature required on tablet</p>
              </div>
            </div>
            
            <button 
              className={`${styles.primaryBtnFull} ${isSubmitting ? styles.successStateSubmit : ''}`}
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? <Loader2 size={18} className={styles.spinIcon} /> : <CheckCircle2 size={18} />} 
              {isSubmitting ? "Processing..." : "Complete Assignment"}
            </button>
            <button className={styles.resetBtn}>Cancel & Reset</button>
          </div>

          <div className={styles.stockWidget}>
            <div className={styles.stockHeader}>
              <Truck size={18} />
              <span className={styles.stockBadge}>INVENTORY LIVE</span>
            </div>
            <p className={styles.stockTitle}>Stock remaining</p>
            <h2 className={styles.stockValue}>142 Units</h2>
            <div className={styles.stockBarWrap}>
              <div className={styles.stockBar} style={{width: "70%"}}></div>
            </div>
            <p className={styles.stockTime}>Last sync: 2 mins ago</p>
          </div>
        </div>
      </div>

      {/* Edit User Modal */}
      <Modal 
        isOpen={isEditUserModalOpen} 
        onClose={() => setIsEditUserModalOpen(false)} 
        title="Reassign Employee"
      >
        <form className={styles.modalForm} onSubmit={(e) => { e.preventDefault(); setIsEditUserModalOpen(false); }}>
          <div className={styles.inputGroupFull}>
            <label>Lookup Employee</label>
            <input type="text" placeholder="Enter name or ID..." className={styles.inputFull} autoFocus />
          </div>
          <div className={styles.inputGroupFull}>
            <label>Available Users</label>
            <select className={styles.selectFull}>
              <option>Marcus Thorne (Design Team)</option>
              <option>Sarah Jenkins (Product)</option>
            </select>
          </div>
          <div className={styles.modalActions}>
             <button type="button" className={styles.secondaryBtnFull} onClick={() => setIsEditUserModalOpen(false)}>Cancel</button>
             <button type="submit" className={styles.primaryBtnFullModal}>Change Assignment</button>
          </div>
        </form>
      </Modal>

    </div>
  );
}
