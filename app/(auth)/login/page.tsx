"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, Eye, EyeOff, LayoutDashboard } from "lucide-react";
import styles from "./login.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");
    
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      if (data.requireMfa) {
        // Store email temporarily so Secure Access knows who is logging in
        localStorage.setItem("mfa_email", data.email);
        router.push("/secure-access");
      } else {
        router.push("/dashboard");
      }
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.logo}>
          <LayoutDashboard size={20} className={styles.logoIcon} />
        </div>
        <span className={styles.appName}>IT Asset Manager</span>
      </div>

      <div className={styles.imageContainer}>
        {/* Using a placeholder server room image similar to design */}
        <img 
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800" 
          alt="Server Room" 
          className={styles.heroImage} 
        />
      </div>

      <div className={styles.titles}>
        <h1 className={styles.title}>Welcome Back</h1>
        <p className={styles.subtitle}>Sign in to manage your corporate inventory</p>
      </div>

      <form className={styles.form} onSubmit={handleSignIn}>
        <div className={styles.inputGroup}>
          <label className={styles.label}>Email Address</label>
          <div className={styles.inputWrapper}>
            <Mail className={styles.inputIcon} size={18} />
            <input 
              type="email" 
              placeholder="name@company.com" 
              className={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <div className={styles.inputGroup}>
          <div className={styles.labelRow}>
            <label className={styles.label}>Password</label>
            <a href="#" className={styles.forgotLink}>Forgot password?</a>
          </div>
          <div className={styles.inputWrapper}>
            <Lock className={styles.inputIcon} size={18} />
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="••••••••" 
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button 
              type="button" 
              className={styles.eyeBtn}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className={styles.remember}>
          <input type="checkbox" id="remember" className={styles.checkbox} />
          <label htmlFor="remember" className={styles.rememberText}>Remember me for 30 days</label>
        </div>

        <button type="submit" className={styles.submitBtn}>
          Sign In
          <span className={styles.btnArrow}>→</span>
        </button>
      </form>

      <div className={styles.footer}>
        <p>New to the platform? <a href="#" className={styles.registerLink}>Request access</a></p>
      </div>

      <div className={styles.metaLinks}>
        <a href="#">Help Support</a>
        <span>•</span>
        <a href="#">English (US)</a>
        <span>•</span>
        <a href="#">Privacy policy</a>
      </div>
    </div>
  );
}
