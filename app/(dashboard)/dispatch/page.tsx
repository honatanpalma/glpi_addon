"use client";

import { ScanLine, Search, Package, Plus, Minus, Trash2, ShoppingCart } from "lucide-react";
import styles from "./dispatch.module.css";

export default function DispatchPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Accessory Dispatch</h1>
        <p className={styles.subtitle}>Streamline equipment handouts and peripheral replacements instantly.</p>
      </header>

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h2 className={styles.panelTitle}>1. Identify Recipient</h2>
            </div>
            
            <div className={styles.searchRow}>
              <div className={styles.searchWrapper}>
                <Search size={18} className={styles.searchIcon} />
                <input type="text" placeholder="Search by name or Employee ID..." className={styles.searchInput} />
              </div>
              <div className={styles.orText}>OR</div>
              <button className={styles.scanBtn}>
                <ScanLine size={18} /> Scan Badge
              </button>
            </div>

            <div className={styles.activeUser}>
              <div className={styles.avatar}>RJ</div>
              <div className={styles.userInfo}>
                <h4>Rachel Jones</h4>
                <p>Software Engineer • Product Dept</p>
              </div>
              <span className={styles.badgeSuccess}>Verified</span>
            </div>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h2 className={styles.panelTitle}>2. Scan or Select Items</h2>
            </div>

            <div className={styles.searchWrapper}>
              <Search size={18} className={styles.searchIcon} />
              <input type="text" placeholder="Scan barcode or search inventory (e.g. Mouse, Cable...)" className={styles.searchInput} />
            </div>

            <div className={styles.itemList}>
              <div className={styles.itemRow}>
                <div className={styles.itemIcon}><Package size={20}/></div>
                <div className={styles.itemDetails}>
                  <h4>Apple Magic Mouse</h4>
                  <p>Category: Peripheral • ID: #PER-1042</p>
                </div>
                <div className={styles.qtyControl}>
                  <button className={styles.qtyBtn}><Minus size={14}/></button>
                  <span>1</span>
                  <button className={styles.qtyBtn}><Plus size={14}/></button>
                </div>
                <button className={styles.deleteBtn}><Trash2 size={18}/></button>
              </div>

              <div className={styles.itemRow}>
                <div className={styles.itemIcon}><Package size={20}/></div>
                <div className={styles.itemDetails}>
                  <h4>USB-C Multiport Adapter</h4>
                  <p>Category: Cable/Adapter • ID: #PER-8831</p>
                </div>
                <div className={styles.qtyControl}>
                  <button className={styles.qtyBtn}><Minus size={14}/></button>
                  <span>2</span>
                  <button className={styles.qtyBtn}><Plus size={14}/></button>
                </div>
                <button className={styles.deleteBtn}><Trash2 size={18}/></button>
              </div>
            </div>
          </div>

        </div>

        <div className={styles.sideCol}>
          <div className={styles.checkoutPanel}>
            <div className={styles.checkoutHeader}>
              <ShoppingCart size={20} />
              <h3>Dispatch Summary</h3>
            </div>

            <div className={styles.checkoutBody}>
              <div className={styles.summaryItem}>
                <span>Recipient</span>
                <strong>Rachel Jones</strong>
              </div>
              <div className={styles.summaryItem}>
                <span>Items Count</span>
                <strong>3 total</strong>
              </div>
              <div className={styles.summaryItem}>
                <span>GLPI Status</span>
                <strong className={styles.textBlue}>Auto-Assign</strong>
              </div>
            </div>

            <button className={styles.confirmBtn}>
              COMPLETE DISPATCH <ScanLine size={18} />
            </button>
            <p className={styles.hintText}>Inventory counts will be instantly updated in GLPI.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
