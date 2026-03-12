"use client";

import Link from "next/link";
import { LayoutDashboard, MonitorSmartphone, Key, ArrowRightLeft, Truck, UserMinus, FileText, Printer, Wrench, Settings, Users, LogOut, ShieldAlert, BookUser } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import styles from "./Sidebar.module.css";

export type UserRole = 'admin' | 'it_support' | 'finance' | 'service_support';

interface NavItem {
  name: string;
  href: string;
  icon: any;
  roles: UserRole[];
}

export const NavigationItems: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: ['admin', 'it_support', 'finance', 'service_support'] },
  { name: "Reports", href: "/reports", icon: FileText, roles: ['admin', 'finance'] },
  { name: "Licenses", href: "/licenses", icon: Key, roles: ['admin', 'it_support', 'finance'] },
  { name: "Transfers", href: "/transfers", icon: ArrowRightLeft, roles: ['admin', 'it_support', 'service_support'] },
  { name: "Delivery", href: "/delivery", icon: Truck, roles: ['admin', 'it_support', 'service_support'] },
  { name: "Assignment", href: "/assignment", icon: MonitorSmartphone, roles: ['admin', 'it_support'] },
  { name: "Dispatch", href: "/dispatch", icon: Truck, roles: ['admin', 'it_support', 'service_support'] },
  { name: "Offboarding", href: "/offboarding", icon: UserMinus, roles: ['admin', 'it_support'] },
  { name: "Financial Audit", href: "/audit", icon: FileText, roles: ['admin', 'finance'] },
  { name: "Printer Setup", href: "/printers/setup", icon: Printer, roles: ['admin', 'it_support'] },
  { name: "Printer Log", href: "/printers/maintenance", icon: Wrench, roles: ['admin', 'it_support', 'service_support'] },
  { name: "My Profile", href: "/profile", icon: Users, roles: ['admin', 'it_support', 'finance', 'service_support'] },
  { name: "Directory", href: "/directory", icon: BookUser, roles: ['admin', 'it_support', 'service_support', 'finance'] },
  { name: "Security", href: "/security", icon: ShieldAlert, roles: ['admin'] },
];

export default function Sidebar() {
  const router = useRouter();
  const [activePath, setActivePath] = useState("/dashboard");
  const [userRole, setUserRole] = useState<UserRole>('admin'); // Default fallback
  const [userName, setUserName] = useState("Alex Rivers");
  const [userRoleLabel, setUserRoleLabel] = useState("Dept. Head");

  // On mount, load user data from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem("glpi_user");
      if (storedUser) {
        try {
          const u = JSON.parse(storedUser);
          if (u.role) setUserRole(u.role as UserRole);
          if (u.name) setUserName(u.name);
          
          // Map role to friendly label
          const roleLabels: Record<string, string> = {
            'admin': 'System Admin',
            'it_support': 'IT Support',
            'finance': 'Finance',
            'service_support': 'Service Desk'
          };
          setUserRoleLabel(roleLabels[u.role] || "User");
        } catch (e) {
          console.error("Failed to parse user data");
        }
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("glpi_user");
    router.push("/login");
  };

  const visibleItems = NavigationItems.filter(item => item.roles.includes(userRole));

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.brandIcon}>
          {/* Faking a logo with CSS block */}
        </div>
        <div>
          <h2 className={styles.brandName}>GLPI Assets</h2>
          <p className={styles.brandSubtitle}>IT Department</p>
        </div>
      </div>

      <nav className={styles.nav}>
        <ul>
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePath === item.href;
            return (
              <li key={item.name}>
                <Link 
                  href={item.href} 
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ""}`}
                  onClick={() => setActivePath(item.href)}
                >
                  <Icon size={20} className={styles.navIcon} />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.userProfile}>
        <div className={styles.avatar}>
           <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=random`} alt="User Avatar" />
        </div>
        <div className={styles.userInfo}>
          <p className={styles.userName}>{userName}</p>
          <p className={styles.userRole}>{userRoleLabel}</p>
        </div>
        <button className={styles.logoutBtn} title="Log Out" onClick={handleLogout}>
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  );
}
