"use client";

import { Search, Bell, HelpCircle } from "lucide-react";
import styles from "./Topbar.module.css";

export default function Topbar() {
  return (
    <header className={styles.topbar}>
      <div className={styles.searchContainer}>
        <Search className={styles.searchIcon} size={18} />
        <input 
          type="text" 
          placeholder="Global search assets, users, licenses..." 
          className={styles.searchInput}
        />
      </div>

      <div className={styles.actions}>
        <button className={styles.actionBtn} aria-label="Notifications">
          <Bell size={20} />
          <span className={styles.badge}></span>
        </button>
        <button className={styles.actionBtn} aria-label="Help">
          <HelpCircle size={20} />
        </button>
      </div>
    </header>
  );
}
