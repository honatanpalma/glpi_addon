"use client";

import { useState } from "react";
import { Search, MonitorSmartphone, Key, UserIcon, Mail, Phone, MapPin } from "lucide-react";
import styles from "./directory.module.css";

export default function DirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.length > 2) {
      setHasSearched(true);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>User Directory</h1>
        <p className={styles.subtitle}>Search employees to view their specific hardware and software allocations</p>
      </header>

      <div className={styles.searchCard}>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <Search className={styles.searchIcon} size={20} />
          <input 
            type="text" 
            placeholder="Search by name, email, or employee ID..." 
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value === "") setHasSearched(false);
            }}
          />
          <button type="submit" className={styles.searchBtn}>Find User</button>
        </form>
      </div>

      {hasSearched ? (
        <div className={styles.resultsArea}>
          <div className={styles.userHeaderCard}>
            <div className={styles.avatarLarge}>
              <img src="https://ui-avatars.com/api/?name=Alex+Rivera&background=3B82F6&color=fff&size=80" alt="Avatar"/>
            </div>
            <div className={styles.userInfo}>
              <h2>Alex Rivera</h2>
              <p className={styles.role}>Technical Lead • Engineering</p>
              <div className={styles.contactChips}>
                <span className={styles.chip}><Mail size={14}/> a.rivera@company.com</span>
                <span className={styles.chip}><Phone size={14}/> +1 (555) 019-2831</span>
                <span className={styles.chip}><MapPin size={14}/> Node HQ, Floor 4</span>
              </div>
            </div>
          </div>

          <div className={styles.grid}>
            <div className={styles.mainCol}>
              <div className={styles.panel}>
                <div className={styles.panelHeader}>
                  <h3 className={styles.panelTitle}>Assigned Hardware (4)</h3>
                </div>
                
                <div className={styles.assetGrid}>
                  <div className={styles.assetCard}>
                    <div className={styles.assetIcon}><MonitorSmartphone size={24}/></div>
                    <div className={styles.assetDetails}>
                      <h4>MacBook Pro 16" (M2 Max)</h4>
                      <p>ID: #ASSET-9921</p>
                    </div>
                    <span className={styles.statusActive}>Active</span>
                  </div>

                  <div className={styles.assetCard}>
                    <div className={styles.assetIcon}><MonitorDisplayLocal size={24}/></div>
                    <div className={styles.assetDetails}>
                      <h4>Dell UltraSharp 27" 4K</h4>
                      <p>ID: #ASSET-3112</p>
                    </div>
                    <span className={styles.statusActive}>Active</span>
                  </div>

                  <div className={styles.assetCard}>
                    <div className={styles.assetIcon}><KeyboardLocal size={24}/></div>
                    <div className={styles.assetDetails}>
                      <h4>Logitech MX Master 3S</h4>
                      <p>ID: #PER-1002</p>
                    </div>
                    <span className={styles.statusActive}>Active</span>
                  </div>

                  <div className={styles.assetCard}>
                    <div className={styles.assetIcon}><SmartphoneLocal size={24}/></div>
                    <div className={styles.assetDetails}>
                      <h4>iPhone 15 Pro</h4>
                      <p>ID: #MOB-8821</p>
                    </div>
                    <span className={styles.statusWarn}>Expiring Soon</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.sideCol}>
              <div className={styles.panel}>
                <div className={styles.panelHeader}>
                  <h3 className={styles.panelTitle}>Software & Licenses</h3>
                </div>
                
                <div className={styles.licenseList}>
                  <div className={styles.licenseItem}>
                    <div className={styles.licenseIcon}><Key size={16} className={styles.iconBlue}/></div>
                    <div className={styles.licenseInfo}>
                      <h4>Adobe Creative Cloud</h4>
                      <span>Assigned: Jan 2023</span>
                    </div>
                  </div>

                  <div className={styles.licenseItem}>
                    <div className={styles.licenseIcon}><Key size={16} className={styles.iconBlue}/></div>
                    <div className={styles.licenseInfo}>
                      <h4>JetBrains All Products Pack</h4>
                      <span>Assigned: Mar 2023</span>
                    </div>
                  </div>

                  <div className={styles.licenseItem}>
                    <div className={styles.licenseIcon}><Key size={16} className={styles.iconBlue}/></div>
                    <div className={styles.licenseInfo}>
                      <h4>Figma Enterprise</h4>
                      <span>Assigned: Aug 2023</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}><UserIcon size={48} /></div>
          <h3>Search for a user</h3>
          <p>Enter a name or email address above to view what hardware and software licenses have been deployed to them.</p>
        </div>
      )}
    </div>
  );
}

// Local stubs for unique hardware icons
function MonitorDisplayLocal(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>
}

function KeyboardLocal(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 8h.01"/><path d="M14 8h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M10 12h.01"/><path d="M14 12h.01"/><path d="M18 12h.01"/><path d="M6 12h.01"/><path d="M10 16h4"/><path d="M6 16h.01"/><path d="M18 16h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/></svg>
}

function SmartphoneLocal(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><line x1="12" x2="12.01" y1="18" y2="18"/></svg>
}
