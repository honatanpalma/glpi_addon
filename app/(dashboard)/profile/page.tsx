"use client";

import { useTheme } from "@/components/ThemeProvider";
import { MapPin, Mail, Phone, CloudLightning, ShieldAlert, MonitorSmartphone, Key, Sun, Moon, Laptop } from "lucide-react";
import styles from "./profile.module.css";

export default function UserProfilePage() {
  const { theme, setTheme } = useTheme();
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>User Profile</h1>
        <p className={styles.subtitle}>Manage personal information and IT asset assignments</p>
      </header>

      <div className={styles.topCard}>
        <div className={styles.profileHeader}>
          <div className={styles.avatarLarge}>
            <img src="https://ui-avatars.com/api/?name=Alex+Rivera&background=3B82F6&color=fff&size=120" alt="Avatar"/>
            <button className={styles.editPhotoOverlay}>
              Change
            </button>
          </div>
          <div className={styles.profileInfo}>
            <h2>Alex Rivera</h2>
            <p className={styles.role}>Technical Lead • Engineering</p>
            <div className={styles.contactChips}>
              <span className={styles.chip}><Mail size={14}/> a.rivera@company.com</span>
              <span className={styles.chip}><Phone size={14}/> +1 (555) 019-2831</span>
              <span className={styles.chip}><MapPin size={14}/> Node HQ, Floor 4</span>
            </div>
          </div>
          <div className={styles.syncStatus}>
            <CloudLightning size={16} className={styles.iconBlue}/>
            <div>
              <strong>GLPI Sync Active</strong>
              <span>Last updated: 10m ago</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h3 className={styles.panelTitle}>Personal Details</h3>
            </div>
            
            <form className={styles.settingsForm}>
              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label>First Name</label>
                  <input type="text" defaultValue="Alex" className={styles.inputField} />
                </div>
                <div className={styles.inputGroup}>
                  <label>Last Name</label>
                  <input type="text" defaultValue="Rivera" className={styles.inputField} />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label>Email Address</label>
                <input type="email" defaultValue="a.rivera@company.com" className={styles.inputField} />
              </div>

              <div className={styles.inputGroup}>
                <label>Job Title</label>
                <input type="text" defaultValue="Technical Lead • Engineering" className={styles.inputField} />
              </div>

              <div className={styles.inputGroup}>
                <label>Office Location</label>
                <input type="text" defaultValue="Node HQ, Floor 4" className={styles.inputField} />
              </div>

              <div className={styles.formActions}>
                <button type="button" className={styles.primaryBtn}>Save Details</button>
              </div>
            </form>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h3 className={styles.panelTitle}>Security</h3>
            </div>
            
            <form className={styles.settingsForm}>
              <div className={styles.inputGroup}>
                <label>Current Password</label>
                <input type="password" placeholder="••••••••" className={styles.inputField} />
              </div>

              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label>New Password</label>
                  <input type="password" placeholder="New Password" className={styles.inputField} />
                </div>
                <div className={styles.inputGroup}>
                  <label>Confirm Password</label>
                  <input type="password" placeholder="Confirm Password" className={styles.inputField} />
                </div>
              </div>

              <div className={styles.formActions}>
                <button type="button" className={styles.secondaryBtn}>Change Password</button>
              </div>
            </form>
          </div>
        </div>

        <div className={styles.sideCol}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h3 className={styles.panelTitle}>Preferences</h3>
            </div>
            
            <div className={styles.prefGroup}>
              <label className={styles.prefLabel}>Appearance</label>
              <div className={styles.themeToggleGroup}>
                <button 
                  className={`${styles.themeBtn} ${theme === 'light' ? styles.themeBtnActive : ''}`}
                  onClick={() => setTheme('light')}
                >
                  <Sun size={16} /> Light
                </button>
                <button 
                  className={`${styles.themeBtn} ${theme === 'dark' ? styles.themeBtnActive : ''}`}
                  onClick={() => setTheme('dark')}
                >
                  <Moon size={16} /> Dark
                </button>
                <button 
                  className={`${styles.themeBtn} ${theme === 'system' ? styles.themeBtnActive : ''}`}
                  onClick={() => setTheme('system')}
                >
                  <Laptop size={16} /> System
                </button>
              </div>
            </div>
          </div>

          <div className={styles.alertBox}>
            <ShieldAlert size={20} className={styles.alertIcon} />
            <div className={styles.alertContent}>
              <h4>Security Notice</h4>
              <p>Device policy compliance was verified 3 days ago. No outstanding actions required.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Local stubs
function MonitorDisplayLocal(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>
}

function KeyboardLocal(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 8h.01"/><path d="M14 8h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M10 12h.01"/><path d="M14 12h.01"/><path d="M18 12h.01"/><path d="M6 12h.01"/><path d="M10 16h4"/><path d="M6 16h.01"/><path d="M18 16h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/></svg>
}

function SmartphoneLocal(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><line x1="12" x2="12.01" y1="18" y2="18"/></svg>
}
