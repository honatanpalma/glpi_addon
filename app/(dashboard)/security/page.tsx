"use client";

import { useState, useEffect } from "react";
import { Users, Shield, Activity, AlertTriangle, Filter, Check, Plus, ArrowRight, Download, Loader2, CheckCircle2 } from "lucide-react";
import styles from "./security.module.css";
import { UserRole } from "@/lib/db";
import Modal from "@/components/Modal/Modal";

interface UserData {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  mfaEnabled: boolean;
}

const ROLES: { value: UserRole, label: string }[] = [
  { value: "admin", label: "Admin" },
  { value: "it_support", label: "Tech Support" },
  { value: "finance", label: "Accounting" },
  { value: "service_support", label: "User" },
];

function getInitials(name: string) {
  return name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
}

export default function SecurityPage() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingUser, setUpdatingUser] = useState<string | null>(null);

  // Button States
  const [isExporting, setIsExporting] = useState(false);
  const [isPaginationLoading, setIsPaginationLoading] = useState(false);
  
  // Modals
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isCreateRoleModalOpen, setIsCreateRoleModalOpen] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => setIsExporting(false), 2000);
  };

  const handlePagination = () => {
    setIsPaginationLoading(true);
    setTimeout(() => setIsPaginationLoading(false), 1000);
  };

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/users");
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (email: string, newRole: UserRole) => {
    setUpdatingUser(email);
    try {
      const res = await fetch("/api/users/update-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role: newRole })
      });
      
      if (res.ok) {
        setUsers(users.map(u => u.email === email ? { ...u, role: newRole } : u));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingUser(null);
    }
  };

  return (
    <div className={styles.container}>
      {/* Page Header matching global layout conventions */}
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>System Security</h1>
          <p className={styles.subtitle}>
            Manage individual identity scopes and platform access
          </p>
        </div>
        <div className={styles.headerActions}>
          <button 
            className={`${styles.secondaryBtn} ${isExporting ? styles.successStateSubmit : ''}`}
            onClick={handleExport}
            disabled={isExporting}
          >
            {isExporting ? <CheckCircle2 size={16} /> : <Download size={16} />}
            {isExporting ? "Exported CSV" : "Export User List"}
          </button>
          <button className={styles.primaryBtn} onClick={() => setIsAddUserModalOpen(true)}>
            <Plus size={16} /> Add New User
          </button>
        </div>
      </header>

      {/* Top Stats */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Total Users</span>
            <div className={styles.statIconWrapper} style={{ color: 'var(--color-primary)', backgroundColor: 'var(--color-primary-subtle)' }}>
              <Users size={18} />
            </div>
          </div>
          <div className={styles.statValue}>1,240</div>
          <div className={styles.statTrend} style={{ color: 'var(--color-success)' }}>
             ↗ +5% from last month
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Active Now</span>
            <div className={styles.statIconWrapper} style={{ color: 'var(--color-primary)', backgroundColor: 'var(--color-primary-subtle)' }}>
              <Activity size={18} />
            </div>
          </div>
          <div className={styles.statValue}>85</div>
          <div className={styles.statTrend} style={{ color: 'var(--color-success)' }}>
             ↗ +2% vs yesterday
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Admins</span>
            <div className={styles.statIconWrapper} style={{ color: 'var(--color-primary)', backgroundColor: 'var(--color-primary-subtle)' }}>
              <Shield size={18} />
            </div>
          </div>
          <div className={styles.statValue}>12</div>
          <div className={styles.statTrend} style={{ color: 'var(--color-neutral-400)' }}>
             — No change
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Security Alerts</span>
            <div className={styles.statIconWrapper} style={{ color: 'var(--color-danger)', backgroundColor: 'var(--color-danger-subtle)' }}>
              <AlertTriangle size={18} />
            </div>
          </div>
          <div className={styles.statValue}>3</div>
          <div className={styles.statTrend} style={{ color: 'var(--color-danger)' }}>
             ↘ -10% improvements
          </div>
        </div>
      </div>

      <div className={styles.mainContent}>
        {/* Left Column: Users Management */}
        <div className={styles.usersSection}>
          <div className={styles.sectionHeader}>
            <h2>Users Management</h2>
            <button className={styles.iconBtn}>
              <Filter size={18} />
            </button>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>USER NAME</th>
                  <th>EMAIL</th>
                  <th>ASSIGNED ROLE</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={4} className={styles.loadingState}>Loading users...</td>
                  </tr>
                ) : users.map(user => (
                  <tr key={user.id}>
                    <td>
                      <div className={styles.userCell}>
                        <div className={styles.avatar}>{getInitials(user.name)}</div>
                        <span className={styles.userName}>{user.name}</span>
                      </div>
                    </td>
                    <td className={styles.textSecondary}>{user.email}</td>
                    <td>
                       <select 
                        className={styles.roleBadgeSelect}
                        value={user.role}
                        onChange={(e) => handleRoleChange(user.email, e.target.value as UserRole)}
                        disabled={updatingUser === user.email || user.email === 'admin@glpi.local'}
                      >
                        {ROLES.map(role => (
                          <option key={role.value} value={role.value}>
                            {role.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <div className={styles.statusBadgeActive}>
                        <div className={styles.statusDot}></div> Active
                      </div>
                    </td>
                  </tr>
                ))}
                {/* Mock rows for visual padding from mockup */}
                {!isLoading && (
                  <>
                    <tr>
                      <td>
                        <div className={styles.userCell}>
                          <div className={styles.avatar}>MR</div>
                          <span className={styles.userName}>Mike Ross</span>
                        </div>
                      </td>
                      <td className={styles.textSecondary}>mike@company.com</td>
                      <td>
                         <span className={styles.staticRoleBadge}>Accounting</span>
                      </td>
                      <td>
                        <div className={styles.statusBadgeInactive}>
                          <div className={styles.statusDotInactive}></div> Inactive
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className={styles.userCell}>
                          <div className={styles.avatar}>RZ</div>
                          <span className={styles.userName}>Rachel Zane</span>
                        </div>
                      </td>
                      <td className={styles.textSecondary}>rachel@company.com</td>
                      <td>
                         <span className={styles.staticRoleBadge}>User</span>
                      </td>
                      <td>
                        <div className={styles.statusBadgeActive}>
                          <div className={styles.statusDot}></div> Active
                        </div>
                      </td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
          <div className={styles.pagination}>
            <span className={styles.paginationText}>Showing 1 to 4 of 1,240 users</span>
            <div className={styles.paginationControls}>
              <button className={styles.pageBtn} onClick={handlePagination} disabled={isPaginationLoading}>Prev</button>
              <button className={`${styles.pageBtn} ${styles.pageBtnActive}`}>
                {isPaginationLoading ? <Loader2 size={12} className={styles.spinIcon} /> : "1"}
              </button>
              <button className={styles.pageBtn} onClick={handlePagination} disabled={isPaginationLoading}>Next</button>
            </div>
          </div>
        </div>

        {/* Right Column: Roles & Permissions */}
        <div className={styles.rolesSection}>
          <div className={styles.sectionHeaderRoles}>
            <h2>Roles & Permissions</h2>
            <button className={styles.textLink}>Edit Roles</button>
          </div>

          <div className={styles.roleCard}>
            <div className={styles.roleCardHeader}>
              <div className={styles.roleCardTitle}>
                <Shield size={18} className={styles.roleIconPrimary} />
                <h3>Admin Role</h3>
              </div>
              <span className={styles.superUserBadge}>SUPER USER</span>
            </div>
            <ul className={styles.permissionsList}>
              <li><Check size={16} className={styles.checkIcon} /> Can Manage Assets</li>
              <li><Check size={16} className={styles.checkIcon} /> Can View Reports</li>
              <li><Check size={16} className={styles.checkIcon} /> Can Manage Licenses</li>
              <li><Check size={16} className={styles.checkIcon} /> Can Edit Security Settings</li>
            </ul>
          </div>

          <div className={styles.roleCardSecondary}>
            <div className={styles.roleCardHeader}>
              <div className={styles.roleCardTitle}>
                <Users size={18} className={styles.roleIconSecondary} />
                <h3>Tech Support</h3>
              </div>
            </div>
            <ul className={styles.permissionsList}>
              <li><Check size={16} className={styles.checkIcon} /> Can Manage Assets</li>
              <li><Check size={16} className={styles.checkIcon} /> Can View Reports</li>
              <li className={styles.permDisabled}><div className={styles.uncheckIcon} /> Can Manage Licenses</li>
            </ul>
          </div>

          <div className={styles.roleCardSecondary}>
            <div className={styles.roleCardHeader}>
              <div className={styles.roleCardTitle}>
                <Users size={18} className={styles.roleIconSecondary} />
                <h3>Standard User</h3>
              </div>
            </div>
            <ul className={styles.permissionsList}>
              <li className={styles.permDisabled}><div className={styles.uncheckIcon} /> Can Manage Assets</li>
              <li><Check size={16} className={styles.checkIcon} /> Can View Reports (Limited)</li>
            </ul>
          </div>

          <button className={styles.createRoleBtn} onClick={() => setIsCreateRoleModalOpen(true)}>
            <Plus size={16} /> Create Custom Role
          </button>
        </div>
      </div>

      <div className={styles.logsSection}>
        <div className={styles.sectionHeader}>
          <h2>Recent Security Logs</h2>
        </div>
        <div className={styles.logCard}>
          <div className={styles.logIconWrapperWarning}>
            <ArrowRight size={18} className={styles.logArrowWarning} />
          </div>
          <div className={styles.logContent}>
            <h4>Failed login attempt</h4>
            <p>IP 192.168.1.45 tried to access Admin account.</p>
          </div>
          <div className={styles.logTime}>2 mins ago</div>
        </div>
      </div>

      {/* Add New User Modal */}
      <Modal 
        isOpen={isAddUserModalOpen} 
        onClose={() => setIsAddUserModalOpen(false)} 
        title="Add New User"
      >
        <form className={styles.modalForm} onSubmit={(e) => { e.preventDefault(); setIsAddUserModalOpen(false); }}>
          <div className={styles.inputGroupFull}>
            <label>Full Name</label>
            <input type="text" placeholder="e.g. John Doe" className={styles.inputFull} autoFocus />
          </div>
          <div className={styles.inputGroupFull}>
            <label>Email Address</label>
            <input type="email" placeholder="john.doe@company.com" className={styles.inputFull} />
          </div>
          <div className={styles.inputGroupFull}>
            <label>Initial Role Assignment</label>
            <select className={styles.selectFull}>
              <option value="service_support">Standard User</option>
              <option value="it_support">Tech Support</option>
              <option value="finance">Accounting</option>
              <option value="admin">Administrator</option>
            </select>
          </div>
          <div className={styles.modalActions}>
             <button type="button" className={styles.secondaryBtnFull} onClick={() => setIsAddUserModalOpen(false)}>Cancel</button>
             <button type="submit" className={styles.primaryBtnFullModal}>Create User</button>
          </div>
        </form>
      </Modal>

      {/* Create Custom Role Modal */}
      <Modal 
        isOpen={isCreateRoleModalOpen} 
        onClose={() => setIsCreateRoleModalOpen(false)} 
        title="Create Custom Role"
      >
        <form className={styles.modalForm} onSubmit={(e) => { e.preventDefault(); setIsCreateRoleModalOpen(false); }}>
          <div className={styles.inputGroupFull}>
            <label>Role Name</label>
            <input type="text" placeholder="e.g. Auditor" className={styles.inputFull} autoFocus />
          </div>
          <div className={styles.inputGroupFull}>
            <label>Base Permissions Template</label>
            <select className={styles.selectFull}>
              <option value="service_support">Standard User (Read-Only)</option>
              <option value="it_support">Tech Support (Read/Write)</option>
            </select>
          </div>
          <div className={styles.modalActions}>
             <button type="button" className={styles.secondaryBtnFull} onClick={() => setIsCreateRoleModalOpen(false)}>Cancel</button>
             <button type="submit" className={styles.primaryBtnFullModal}>Define Role</button>
          </div>
        </form>
      </Modal>

    </div>
  );
}
