import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ShieldCheck,
  User,
  Lock,
  Smartphone,
  Mail,
  Flame,
  Heart,
  Send,
  ExternalLink,
  RefreshCw,
  Sliders,
  Users,
  UserPlus,
  Tag,
  PlusCircle,
  Eye,
  LogOut,
  CheckCircle2,
  Ban,
  Trash2,
  Edit3,
  KeyRound,
  ArrowRight,
  Sparkles,
  Clock,
  Store,
  Award,
  Link2,
  Layers,
  X,
  Check,
  Download,
  Cloud,
  Wifi,
  WifiOff,
} from 'lucide-react';
import {
  getFirebaseBaseUrl,
  setFirebaseBaseUrl,
  pushStateToFirebase,
  pullStateFromFirebase,
  mergeById,
} from './firebaseSync.js';

const SYNC_INTERVAL_SEC = 7;

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');

  :root {
    --bg: #030305;
    --cyan: #00f3ff;
    --pink: #ff00ff;
    --red: #ff4757;
    --green: #32ff7e;
    --gold: #ffd700;
    --blue: #0077ff;
    --neon-flow: linear-gradient(90deg, #ff00ff, #00f3ff, #ff00ff, #00f3ff, #ff00ff);
  }

  * {
    box-sizing: border-box;
    outline: none;
    -webkit-tap-highlight-color: transparent;
  }

  html, body {
    margin: 0;
    padding: 0;
    background-color: var(--bg);
    background-image:
      radial-gradient(ellipse 70% 45% at 15% -5%, rgba(0, 243, 255, 0.11), transparent 60%),
      radial-gradient(ellipse 65% 45% at 88% 8%, rgba(255, 0, 255, 0.09), transparent 60%);
    font-family: 'Share Tech Mono', monospace;
    color: #fff;
    overflow-x: hidden;
    min-height: 100vh;
  }

  .fixed-top-zone {
    position: sticky;
    top: 0;
    z-index: 10000;
    background: rgba(3, 3, 5, 0.92);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    padding: 8px 12px 10px 12px;
  }

  .header-info-container {
    position: relative;
    width: 100%;
    max-width: 1080px;
    margin: 0 auto 6px auto;
    min-height: 22px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .header-info-left {
    font-size: 9px;
    font-weight: 800;
    color: var(--cyan);
    text-transform: uppercase;
    white-space: nowrap;
  }

  .header-info-right {
    font-size: 9px;
    font-weight: 800;
    color: var(--gold);
    white-space: nowrap;
  }

  .cyber-toast {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 12px;
    border-radius: 999px;
    background: rgba(0, 243, 255, 0.16);
    border: 1px solid rgba(0, 243, 255, 0.75);
    color: #ffffff;
    font-size: 9px;
    font-weight: 900;
    text-transform: uppercase;
    white-space: nowrap;
    box-shadow: 0 0 16px rgba(0, 243, 255, 0.35);
  }

  .install-strip {
    max-width: 420px;
    margin: 8px auto 2px auto;
    padding: 8px 12px;
    border-radius: 14px;
    background: rgba(0, 243, 255, 0.14);
    border: 1px solid rgba(0, 243, 255, 0.65);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 10px;
    font-weight: 800;
    color: #ffffff;
  }

  .header-box {
    width: 100%;
    max-width: 310px;
    background: linear-gradient(155deg, #182032 0%, #0b0e17 60%, #06080e 100%);
    border: 1.5px solid rgba(255, 255, 255, 0.14);
    border-radius: 18px;
    padding: 11px 18px;
    text-align: center;
    position: relative;
    margin: 4px auto 10px auto;
    box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.22), 0 10px 26px rgba(0, 0, 0, 0.85);
  }

  .header-box::after {
    content: '';
    position: absolute;
    inset: -2px;
    background: var(--neon-flow);
    background-size: 300% 300%;
    border-radius: 20px;
    z-index: -1;
    animation: flow 3.5s linear infinite;
  }

  @keyframes flow {
    0% { background-position: 0% 50%; }
    100% { background-position: 200% 50%; }
  }

  .brand-name {
    font-size: 21px;
    font-weight: 900;
    color: #fff;
    letter-spacing: 3px;
    text-transform: uppercase;
    text-shadow: 0 0 12px rgba(0, 243, 255, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .nv-bar {
    width: 100%;
    max-width: 660px;
    background: linear-gradient(180deg, rgba(16, 20, 32, 0.95), rgba(7, 10, 16, 0.98));
    border-radius: 999px;
    border: 1.5px solid rgba(255, 255, 255, 0.13);
    padding: 5px 7px;
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0 auto;
    overflow-x: auto;
    box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.12), 0 8px 22px rgba(0, 0, 0, 0.75);
  }

  .nv-btn {
    flex: 1 0 auto;
    min-width: 74px;
    height: 36px;
    padding: 0 11px;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    font-size: 10px;
    font-weight: 900;
    letter-spacing: 0.04em;
    white-space: nowrap;
    cursor: pointer;
    color: #cbd5e1;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.015));
    border: 1px solid rgba(0, 243, 255, 0.34);
    box-shadow: 0 0 10px rgba(0, 243, 255, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.14);
    position: relative;
    transition: all 0.2s ease;
    user-select: none;
  }

  .nv-btn.active {
    background: linear-gradient(135deg, rgba(0, 243, 255, 0.24), rgba(0, 119, 255, 0.26));
    border: 1.5px solid var(--cyan);
    color: var(--cyan);
    box-shadow: 0 0 18px rgba(0, 243, 255, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.3);
  }

  .nv-btn.active-hot {
    background: linear-gradient(135deg, rgba(255, 71, 87, 0.26), rgba(255, 0, 128, 0.2)) !important;
    border: 1.5px solid var(--red) !important;
    color: #ff7b89 !important;
  }

  .nv-btn.active-fav {
    background: linear-gradient(135deg, rgba(255, 0, 255, 0.24), rgba(255, 215, 0, 0.14)) !important;
    border: 1.5px solid var(--pink) !important;
    color: #ff85ff !important;
  }

  @keyframes logoutNeonBlink {
    0%, 100% {
      border-color: #ff4757;
      box-shadow: 0 0 10px rgba(255, 71, 87, 0.65), 0 0 20px rgba(255, 71, 87, 0.35);
      color: #ff8590;
    }
    50% {
      border-color: #ff0044;
      box-shadow: 0 0 18px rgba(255, 71, 87, 1), 0 0 30px rgba(255, 0, 68, 0.65);
      color: #ffffff;
    }
  }

  .nv-logout-circle {
    flex: 0 0 38px !important;
    width: 38px !important;
    min-width: 38px !important;
    height: 38px !important;
    padding: 0 !important;
    border-radius: 50% !important;
    border: 1.5px solid var(--red) !important;
    background: radial-gradient(circle at 30% 30%, rgba(255, 71, 87, 0.32), rgba(25, 6, 12, 0.96)) !important;
    color: #ff8590 !important;
    animation: logoutNeonBlink 1.3s ease-in-out infinite;
  }

  .badge {
    position: absolute;
    top: -5px;
    right: 3px;
    background: var(--red);
    color: #fff;
    font-size: 8px;
    padding: 2px 6px;
    border-radius: 10px;
    font-weight: 900;
  }

  .cards-grid {
    width: 100%;
    max-width: 1180px;
    margin: 12px auto 0 auto;
    padding: 0 14px 44px 14px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(305px, 1fr));
    gap: 18px;
    align-items: stretch;
  }

  .list-grid {
    width: 100%;
    max-width: 1100px;
    margin: 10px auto 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(305px, 1fr));
    gap: 16px;
    align-items: stretch;
  }

  .centered-stack {
    width: 100%;
    max-width: 1120px;
    margin: 0 auto;
    padding: 12px 14px 44px 14px;
  }

  .deal-card {
    width: 100%;
    background: linear-gradient(165deg, #f3f5f8 0%, #e5e9f0 58%, #d8dee8 100%);
    color: #111827;
    border-radius: 30px;
    padding: 60px 18px 16px 18px;
    border: 1.5px solid rgba(17, 24, 39, 0.16);
    position: relative;
    box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.9), 0 14px 28px rgba(0, 0, 0, 0.55);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .sync-blink-hot {
    animation: fav-style-red 2s ease-in-out infinite !important;
  }

  .sync-blink-normal {
    animation: fav-style-cyan 2s ease-in-out infinite !important;
  }

  @keyframes fav-style-red {
    0%, 100% { border-color: rgba(255, 71, 87, 0.45); box-shadow: 0 0 10px rgba(255, 71, 87, 0.25); }
    50% { border-color: var(--red); box-shadow: 0 0 22px rgba(255, 71, 87, 0.55); }
  }

  @keyframes fav-style-cyan {
    0%, 100% { border-color: rgba(0, 180, 216, 0.45); box-shadow: 0 0 10px rgba(0, 180, 216, 0.22); }
    50% { border-color: #00b4d8; box-shadow: 0 0 22px rgba(0, 180, 216, 0.48); }
  }

  .title-plate {
    background: #ffffff;
    border: 1px solid rgba(15, 23, 42, 0.16);
    padding: 11px 13px;
    border-radius: 14px;
    font-size: 11px;
    font-weight: 800;
    text-align: center;
    color: #0f172a;
    line-height: 1.45;
  }

  .ring {
    width: 38px;
    height: 38px;
    border: 1.5px solid rgba(15, 23, 42, 0.22);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 14px;
    background: linear-gradient(145deg, #ffffff, #dde3ec);
    cursor: pointer;
    z-index: 10;
  }

  .card-timer-box {
    width: 100%;
    max-width: 165px;
    height: 24px;
    background: #ffffff;
    border: 1px solid rgba(2, 132, 199, 0.45);
    border-radius: 999px;
    margin: 8px auto 12px auto;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    font-size: 9px;
    font-weight: 900;
    color: #0369a1;
  }

  .price-row {
    display: flex;
    justify-content: center;
    align-items: baseline;
    gap: 12px;
    margin: 14px 0;
  }

  .mrp-cross {
    color: #64748b;
    text-decoration: line-through;
    text-decoration-color: var(--red);
    font-size: 15px;
    font-weight: 700;
  }

  .deal-price {
    color: #0284c7;
    font-size: 23px;
    font-weight: 900;
  }

  .info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-bottom: 10px;
  }

  .info-cell {
    background: #ffffff;
    border: 1px solid rgba(15, 23, 42, 0.14);
    padding: 8px 9px;
    border-radius: 10px;
    font-size: 9px;
    font-weight: 800;
    text-align: center;
    color: #1e293b;
  }

  .click-btn {
    width: 100%;
    padding: 12px 16px;
    border-radius: 22px;
    border: 1.5px solid #0f172a;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #0f172a 100%);
    color: #ffffff;
    font-weight: 900;
    font-size: 13px;
    letter-spacing: 0.06em;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    text-transform: uppercase;
  }

  .stats-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 4px 4px 4px;
    font-size: 10px;
  }

  .stat-item {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-weight: 800;
    padding: 4px 10px;
    border-radius: 999px;
    background: #ffffff;
    border: 1px solid rgba(15, 23, 42, 0.14);
  }

  .timestamp-row {
    font-size: 8px;
    font-weight: 700;
    color: #475569;
    text-align: center;
    margin-top: 8px;
    border-top: 1px solid rgba(15, 23, 42, 0.12);
    padding-top: 6px;
  }

  .neon-wrap {
    position: relative;
    padding: 1.5px;
    border-radius: 26px;
    margin: 0 auto;
    width: 100%;
    max-width: 420px;
    background: var(--neon-flow);
    background-size: 300% 300%;
    animation: flow 4.5s linear infinite;
    box-shadow: 0 12px 26px rgba(0, 0, 0, 0.55);
    display: flex;
  }

  .at-card {
    width: 100%;
    background: linear-gradient(160deg, #f4f6f9 0%, #e7ebf2 65%, #d9e0ea 100%);
    color: #111827;
    border-radius: 24.5px;
    padding: 18px;
    border: 1px solid rgba(15, 23, 42, 0.14);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .input-group {
    position: relative;
    margin-bottom: 9px;
    width: 100%;
  }

  .input-icon {
    position: absolute;
    left: 13px;
    top: 50%;
    transform: translateY(-50%);
    color: #475569;
    pointer-events: none;
  }

  .at-input, .at-select {
    width: 100%;
    background: #ffffff;
    border: 1.5px solid rgba(15, 23, 42, 0.2);
    padding: 10px 12px;
    color: #0f172a;
    border-radius: 13px;
    text-align: center;
    font-size: 11px;
    font-weight: 700;
  }

  .at-input.with-icon {
    padding-left: 36px;
    padding-right: 36px;
  }

  .ctrl-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
    padding: 8px 4px;
    border-bottom: 1px solid rgba(15, 23, 42, 0.12);
  }

  .ctrl-label {
    font-size: 11px;
    font-weight: 800;
    color: #0f172a;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .card-action-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    margin-top: 12px;
    width: 100%;
  }

  .action-btn {
    min-height: 36px;
    border-radius: 12px;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    border: 1.5px solid;
    background: #ffffff;
    cursor: pointer;
    padding: 7px 9px;
    font-size: 9px;
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
  }

  .btn-cyan { border-color: #0284c7; color: #0369a1; }
  .btn-red { border-color: #dc2626; color: #b91c1c; }
  .btn-green { border-color: #059669; color: #047857; }
  .btn-gold { border-color: #b45309; color: #92400e; }
  .btn-white { border-color: #334155; color: #0f172a; }
  .btn-blue { border-color: #2563eb; color: #1d4ed8; }

  .tgl-bg {
    width: 48px;
    height: 24px;
    background: #cbd5e1;
    border-radius: 999px;
    border: 1.5px solid rgba(15, 23, 42, 0.25);
    position: relative;
    cursor: pointer;
    flex-shrink: 0;
  }

  .tgl-ball {
    position: absolute;
    top: 3px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    transition: all 0.25s ease;
  }

  .stepper-box {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    background: #ffffff;
    border: 1.5px solid rgba(2, 132, 199, 0.45);
    border-radius: 13px;
    padding: 3px 6px;
    flex: 1;
  }

  .step-btn {
    width: 28px;
    height: 28px;
    border-radius: 9px;
    border: 1px solid rgba(15, 23, 42, 0.22);
    background: #f1f5f9;
    color: #0f172a;
    font-size: 14px;
    font-weight: 900;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .step-input {
    width: 100%;
    min-width: 40px;
    background: transparent;
    border: none;
    color: #0f172a;
    text-align: center;
    font-size: 12px;
    font-weight: 900;
    padding: 3px;
  }

  .status-pill {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 8px;
    font-weight: 800;
    text-transform: uppercase;
  }

  .assigned-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-top: 10px;
    padding-top: 8px;
    border-top: 1px solid rgba(15, 23, 42, 0.14);
  }

  .assigned-chip {
    display: inline-flex;
    align-items: center;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 9px;
    font-weight: 700;
    background: #ffffff;
    border: 1px solid rgba(2, 132, 199, 0.4);
    color: #0f172a;
  }

  .empty-state-box {
    max-width: 440px;
    margin: 22px auto;
    padding: 22px 18px;
    border-radius: 22px;
    text-align: center;
    background: #e9edf3;
    border: 1px dashed rgba(15, 23, 42, 0.3);
    color: #334155;
    font-size: 11px;
    font-weight: 800;
  }

  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 20000;
    background: rgba(2, 4, 8, 0.82);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }
`;

function safeLoad(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSave(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors
  }
}

export default function App() {
  const [view, setView] = useState('AUTH');
  const [authMode, setAuthMode] = useState('Login');
  const [role, setRole] = useState('USER');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('SYSTEM ONLINE');
  const [curr, setCurr] = useState(null);
  const [toast, setToast] = useState('');
  const [countdown, setCountdown] = useState(SYNC_INTERVAL_SEC);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [cloudConnected, setCloudConnected] = useState(false);
  const [lastLogin, setLastLogin] = useState('');
  const [forgotStep, setForgotStep] = useState(0);
  const [newPass, setNewPass] = useState({ p1: '', p2: '' });
  const [resetTargetId, setResetTargetId] = useState(null);
  const [btnToggle, setBtnToggle] = useState(true);

  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallStrip, setShowInstallStrip] = useState(false);

  const [firebaseUrl, setFirebaseUrl] = useState(() => getFirebaseBaseUrl());

  const [saTab, setSaTab] = useState('HOME');
  const [saUaRole, setSaUaRole] = useState('USER');
  const [adTab, setAdTab] = useState('PUBLISH');
  const [uTab, setUTab] = useState('Home');
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({
    title: '',
    mrp: '',
    price: '',
    store: 'Amazon',
    brand: '',
    url: '',
    isHot: false,
    id: null,
    isSuperAdminDeal: false,
  });

  const [users, setUsers] = useState(() => safeLoad('DC_DB_U', []));
  const [deals, setDeals] = useState(() => safeLoad('DC_DB_D', []));
  const [favs, setFavs] = useState(() => safeLoad('DC_DB_F', {}));
  const [sys, setSys] = useState(() =>
    safeLoad('DC_DB_S', { master: true, uSign: true, aSign: true })
  );

  const latestStateRef = useRef({ users, deals, favs, sys });
  latestStateRef.current = { users, deals, favs, sys };

  const mobileRef = useRef(null);
  const passRef = useRef(null);
  const emailRef = useRef(null);
  const nameRef = useRef(null);

  const triggerToast = (m) => {
    setToast(m);
    setTimeout(() => {
      setToast((prev) => (prev === m ? '' : prev));
    }, 2500);
  };

  // Push latest state immediately to Firebase Realtime Database
  const pushToFirebase = useCallback(
    async (nextState) => {
      safeSave('DC_DB_U', nextState.users);
      safeSave('DC_DB_D', nextState.deals);
      safeSave('DC_DB_F', nextState.favs);
      safeSave('DC_DB_S', nextState.sys);

      const res = await pushStateToFirebase(nextState, firebaseUrl);
      if (res.ok) {
        setCloudConnected(true);
      } else if (res.reason === 'NO_FIREBASE_URL') {
        setCloudConnected(false);
      }
      return res;
    },
    [firebaseUrl]
  );

  // Pull & merge latest state from Firebase Realtime Database across all devices
  const pullFromFirebase = useCallback(async () => {
    if (!firebaseUrl) {
      setCloudConnected(false);
      return;
    }
    setIsRefreshing(true);
    try {
      const remote = await pullStateFromFirebase(firebaseUrl);
      if (!remote) return;
      setCloudConnected(true);

      const current = latestStateRef.current;
      const mergedUsers = mergeById(current.users, remote.users);
      const mergedDeals = mergeById(current.deals, remote.deals);
      const mergedFavs = { ...current.favs, ...remote.favs };
      const mergedSys = remote.sys || current.sys;

      setUsers(mergedUsers);
      setDeals(mergedDeals);
      setFavs(mergedFavs);
      setSys(mergedSys);

      safeSave('DC_DB_U', mergedUsers);
      safeSave('DC_DB_D', mergedDeals);
      safeSave('DC_DB_F', mergedFavs);
      safeSave('DC_DB_S', mergedSys);
    } finally {
      setTimeout(() => setIsRefreshing(false), 550);
    }
  }, [firebaseUrl]);

  const commitUsers = (nextUsers) => {
    const stamped = nextUsers.map((u) => ({ ...u, updatedAt: u.updatedAt || Date.now() }));
    setUsers(stamped);
    pushToFirebase({ ...latestStateRef.current, users: stamped });
  };

  const commitDeals = (nextDeals) => {
    const stamped = nextDeals.map((d) => ({ ...d, updatedAt: d.updatedAt || Date.now() }));
    setDeals(stamped);
    pushToFirebase({ ...latestStateRef.current, deals: stamped });
  };

  const commitFavs = (nextFavs) => {
    setFavs(nextFavs);
    pushToFirebase({ ...latestStateRef.current, favs: nextFavs });
  };

  const commitSys = (nextSys) => {
    setSys(nextSys);
    pushToFirebase({ ...latestStateRef.current, sys: nextSys });
  };

  // Auto Install Prompt listener
  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallStrip(true);
    };
    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setShowInstallStrip(false);
      triggerToast('DEALCARDS INSTALLED!');
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      triggerToast('TAP BROWSER MENU -> INSTALL APP');
      return;
    }
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setShowInstallStrip(false);
  };

  useEffect(() => {
    const itv = setInterval(() => setBtnToggle((p) => !p), 2000);
    return () => clearInterval(itv);
  }, []);

  // Auto-pull every 7s (6-8s window) + instant pull on visibilitychange / online / focus
  useEffect(() => {
    pullFromFirebase();

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          pullFromFirebase();
          return SYNC_INTERVAL_SEC;
        }
        return prev - 1;
      });
    }, 1000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        pullFromFirebase();
        setCountdown(SYNC_INTERVAL_SEC);
      }
    };

    const handleOnline = () => {
      pullFromFirebase();
      pushToFirebase(latestStateRef.current);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('online', handleOnline);

    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('online', handleOnline);
    };
  }, [pullFromFirebase, pushToFirebase]);

  const resetAuth = () => {
    setMobile('');
    setPassword('');
    setName('');
    setEmail('');
    setStatus('SYSTEM ONLINE');
    setForgotStep(0);
    setNewPass({ p1: '', p2: '' });
  };

  const handleAuth = async () => {
    const now = new Date().toLocaleString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    if (authMode === 'Signup') {
      const canSignup =
        sys.master &&
        ((role === 'USER' && sys.uSign) || (role === 'ADMIN' && sys.aSign));
      if (!canSignup) {
        setStatus('CONSTRAINTS: SIGNUP DISABLED');
        return;
      }

      const isMobileTaken = users.find((u) => u.mobile === mobile);
      const isEmailTaken = users.find((u) => u.email === email && email);
      const isSuperAdminNum = mobile === '7376167737';

      if (isMobileTaken || isSuperAdminNum) {
        setStatus('CONSTRAINTS: MOBILE ALREADY EXISTS');
        return;
      }
      if (isEmailTaken) {
        setStatus('CONSTRAINTS: EMAIL ALREADY EXISTS');
        return;
      }
      if (!name || name.length < 3) {
        setStatus('CONSTRAINTS: NAME TOO SHORT');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus('CONSTRAINTS: INVALID EMAIL');
        return;
      }
      if (mobile.length !== 10) {
        setStatus('CONSTRAINTS: INVALID MOBILE');
        return;
      }
      if (password.length < 4) {
        setStatus('CONSTRAINTS: PASS TOO SHORT');
        return;
      }

      commitUsers([
        ...users,
        {
          name: name.trim(),
          email: email.trim(),
          mobile,
          password,
          role,
          isBlocked: false,
          isApproved: false,
          isActive: false,
          id: Date.now(),
          updatedAt: Date.now(),
          assignedTo: null,
          isLocked: false,
        },
      ]);
      setAuthMode('Login');
      setStatus('SUCCESS: PENDING APPROVAL');
      resetAuth();
    } else {
      if (mobile === '7376167737' && password === '@Admin00') {
        setLastLogin(now);
        setCurr({ name: 'OVERLORD', role: 'SUPERADMIN', mobile: '7376167737' });
        setView('SA');
        triggerToast('WELCOME OVERLORD');
        resetAuth();
        return;
      }
      const u = users.find(
        (x) => x.mobile === mobile && x.password === password
      );
      if (u) {
        if (u.isBlocked) {
          setStatus('CONSTRAINTS: ACCOUNT BLOCKED');
        } else if (!u.isApproved) {
          setStatus('CONSTRAINTS: PENDING APPROVAL');
        } else {
          setLastLogin(now);
          setView(u.role);
          setCurr(u);
          triggerToast(`WELCOME ${u.name || 'ADMIN'}`);
          resetAuth();
        }
      } else {
        setStatus('CONSTRAINTS: INVALID CREDENTIALS');
      }
    }
  };

  const handleApproveAccount = (accountId) => {
    commitUsers(
      users.map((x) =>
        x.id === accountId
          ? { ...x, isApproved: true, isActive: true, isBlocked: false, updatedAt: Date.now() }
          : x
      )
    );
    triggerToast('APPROVED & SYNCED');
  };

  const handleToggleBlockAccount = (accountId) => {
    const target = users.find((x) => x.id === accountId);
    const nextBlocked = !target?.isBlocked;
    commitUsers(
      users.map((x) =>
        x.id === accountId
          ? { ...x, isBlocked: nextBlocked, isActive: !nextBlocked, updatedAt: Date.now() }
          : x
      )
    );
    triggerToast(nextBlocked ? 'BLOCKED' : 'UNBLOCKED');
  };

  const handleDeleteAccount = (accountId) => {
    commitUsers(
      users
        .filter((x) => x.id !== accountId)
        .map((x) =>
          x.assignedTo === accountId
            ? { ...x, assignedTo: null, updatedAt: Date.now() }
            : x
        )
    );
    triggerToast('DELETED');
  };

  const handleSaveEditedAccount = () => {
    if (!editingUser) return;
    if (!editingUser.name || editingUser.name.trim().length < 3) {
      triggerToast('NAME TOO SHORT');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editingUser.email || '')) {
      triggerToast('INVALID EMAIL');
      return;
    }
    if (!/^\d{10}$/.test(editingUser.mobile)) {
      triggerToast('INVALID 10-DIGIT MOBILE');
      return;
    }
    commitUsers(
      users.map((x) =>
        x.id === editingUser.id
          ? {
              ...x,
              name: editingUser.name.trim(),
              email: editingUser.email.trim(),
              mobile: editingUser.mobile.trim(),
              password: editingUser.password || x.password,
              updatedAt: Date.now(),
            }
          : x
      )
    );
    setEditingUser(null);
    triggerToast('UPDATED & SYNCED');
  };

  const normalizeDealUrl = (rawUrl) => {
    if (!rawUrl || typeof rawUrl !== 'string') return '';
    const trimmed = rawUrl.trim();
    if (!trimmed) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  };

  const handleOpenDeal = (deal) => {
    const targetUrl = normalizeDealUrl(deal?.url);
    if (!targetUrl) {
      triggerToast('INVALID DEAL URL');
      return;
    }

    const actorKey = curr?.id || curr?.mobile || 'USER';
    const currentClickLog = deal.clickLog || [];
    if (!currentClickLog.includes(actorKey)) {
      commitDeals(
        deals.map((d) =>
          d.id === deal.id
            ? { ...d, clickLog: [...currentClickLog, actorKey], updatedAt: Date.now() }
            : d
        )
      );
    }

    try {
      const opened = window.open(targetUrl, '_blank', 'noopener,noreferrer');
      if (opened) {
        opened.opener = null;
      } else {
        const a = document.createElement('a');
        a.href = targetUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
    } catch {
      triggerToast('FAILED TO OPEN URL');
    }
  };

  const getTimeAgo = (timestamp) => {
    const diff = Math.floor((Date.now() - (Number(timestamp) || Date.now())) / 60000);
    if (diff < 60) return `${Math.max(0, diff)} MINUTES AGO`;
    const dt = new Date(Number(timestamp) || Date.now());
    return `${dt.toLocaleDateString('en-GB')} : ${dt.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })}`;
  };

  const DealCard = ({ deal, isAdmin, isSA }) => {
    const mrpNum = Number(deal.mrp) || 0;
    const priceNum = Number(deal.price) || 0;
    const off = mrpNum > 0 ? Math.round(((mrpNum - priceNum) / mrpNum) * 100) : 0;
    const isFav = (favs[curr?.id] || []).includes(deal.id);
    const clickCount = (deal.clickLog || []).length;
    const favCount = deals.find((d) => d.id === deal.id)?.favLog?.length || 0;
    const blinkClass = deal.isHot ? 'sync-blink-hot' : 'sync-blink-normal';

    const isBlockedBySA = Boolean(deal.blockedBySA);
    const isEditedBySA = Boolean(deal.editedBySA);
    const isSADeal = Boolean(deal.isSuperAdminDeal);

    const adminCanManageDeal =
      isAdmin && !isBlockedBySA && !isEditedBySA && !isSADeal;
    const saCanManageDeal = isSA;

    return (
      <div
        className={`deal-card ${blinkClass}`}
        style={{ opacity: deal.isBlocked ? 0.58 : 1 }}
      >
        {!isAdmin && !isSA && (
          <>
            <div
              className="ring"
              style={{ left: '15px' }}
              onClick={() => {
                if (!curr?.id) return;
                const userFavs = favs[curr.id] || [];
                if (isFav) {
                  commitFavs({
                    ...favs,
                    [curr.id]: userFavs.filter((id) => id !== deal.id),
                  });
                  commitDeals(
                    deals.map((d) =>
                      d.id === deal.id
                        ? {
                            ...d,
                            favLog: (d.favLog || []).filter(
                              (uid) => uid !== curr.id
                            ),
                            updatedAt: Date.now(),
                          }
                        : d
                    )
                  );
                } else {
                  commitFavs({ ...favs, [curr.id]: [...userFavs, deal.id] });
                  commitDeals(
                    deals.map((d) =>
                      d.id === deal.id
                        ? {
                            ...d,
                            favLog: [...(d.favLog || []), curr.id],
                            updatedAt: Date.now(),
                          }
                        : d
                    )
                  );
                  triggerToast('ADDED TO FAV');
                }
              }}
            >
              <Heart
                size={17}
                fill={isFav ? '#ff00ff' : 'transparent'}
                color={isFav ? '#ff00ff' : '#475569'}
              />
            </div>

            <div
              className="ring"
              style={{ right: '15px' }}
              onClick={() => {
                const shareUrl = normalizeDealUrl(deal.url) || '';
                window.open(
                  `https://wa.me/?text=${encodeURIComponent(
                    `Check deal: ${deal.title} ${shareUrl}`
                  )}`,
                  '_blank',
                  'noopener,noreferrer'
                );
              }}
            >
              <Send size={16} color="#0284c7" />
            </div>
          </>
        )}

        <div>
          <div className="title-plate">
            {deal.isHot && (
              <Flame
                size={13}
                color="#ff4757"
                fill="#ff4757"
                style={{
                  display: 'inline',
                  verticalAlign: 'text-bottom',
                  marginRight: '4px',
                }}
              />
            )}
            {(deal.title || '').toUpperCase()}
          </div>

          <div className="price-row">
            <span className="mrp-cross">₹{mrpNum}</span>
            <span
              className="deal-price"
              style={{ color: deal.isHot ? '#dc2626' : '#0284c7' }}
            >
              ₹{priceNum}
            </span>
          </div>

          <div className="info-grid">
            <div className="info-cell">SAVE ₹{Math.max(0, mrpNum - priceNum)}</div>
            <div
              className="info-cell"
              style={{ color: deal.isHot ? '#dc2626' : '#0284c7' }}
            >
              {off}% OFF
            </div>
            <div className="info-cell">BRAND: {deal.brand}</div>
            <div className="info-cell" style={{ color: '#92400e' }}>
              {(deal.store || '').toUpperCase()}
            </div>
          </div>

          <div className="card-timer-box">
            <RefreshCw size={10} />
            {isRefreshing ? 'FIREBASE SYNCING...' : `AUTO-SYNC: ${countdown}s`}
          </div>
        </div>

        <div>
          <button
            type="button"
            className="click-btn"
            onClick={() => handleOpenDeal(deal)}
          >
            <span>{btnToggle ? 'CLICK HERE' : 'GRAB ME'}</span>
            <ExternalLink size={14} strokeWidth={2.5} />
          </button>

          <div className="stats-row">
            <div className="stat-item" style={{ color: '#db2777' }}>
              <Heart size={12} fill="#db2777" /> | {favCount}
            </div>
            <div className="stat-item" style={{ color: '#0284c7' }}>
              <Link2 size={12} /> | {clickCount}
            </div>
          </div>

          <div className="timestamp-row">
            {deal.adminName || 'ADMIN'} | {getTimeAgo(deal.id)}
            {deal.isBlocked ? ' | BLOCKED' : ''}
            {isEditedBySA ? ' | EDITED BY SA' : ''}
          </div>

          {saCanManageDeal && (
            <div className="card-action-row">
              <button
                type="button"
                className="action-btn btn-gold"
                style={{ flex: 1 }}
                onClick={() => {
                  setForm({ ...deal, isSuperAdminDeal: Boolean(deal.isSuperAdminDeal) });
                  setSaTab('DLINK');
                }}
              >
                <Edit3 size={11} /> EDIT
              </button>
              <button
                type="button"
                className="action-btn"
                style={{
                  flex: 1,
                  borderColor: deal.isBlocked ? '#059669' : '#dc2626',
                  color: deal.isBlocked ? '#047857' : '#b91c1c',
                }}
                onClick={() => {
                  const nextBlocked = !deal.isBlocked;
                  commitDeals(
                    deals.map((d) =>
                      d.id === deal.id
                        ? {
                            ...d,
                            isBlocked: nextBlocked,
                            blockedBySA: nextBlocked,
                            updatedAt: Date.now(),
                          }
                        : d
                    )
                  );
                  triggerToast(nextBlocked ? 'DEAL BLOCKED BY SA' : 'DEAL UNBLOCKED BY SA');
                }}
              >
                {deal.isBlocked ? 'UNBLOCK' : 'BLOCK'}
              </button>
              <button
                type="button"
                className="action-btn btn-red"
                style={{ flex: 1 }}
                onClick={() => {
                  commitDeals(deals.filter((d) => d.id !== deal.id));
                  triggerToast('DEAL DELETED');
                }}
              >
                <Trash2 size={11} /> DEL
              </button>
            </div>
          )}

          {adminCanManageDeal && (
            <div className="card-action-row">
              <button
                type="button"
                className="action-btn btn-gold"
                style={{ flex: 1 }}
                onClick={() => {
                  setForm(deal);
                  setAdTab('PUBLISH');
                }}
              >
                <Edit3 size={11} /> EDIT
              </button>
              <button
                type="button"
                className="action-btn"
                style={{
                  flex: 1,
                  borderColor: deal.isBlocked ? '#059669' : '#dc2626',
                  color: deal.isBlocked ? '#047857' : '#b91c1c',
                }}
                onClick={() =>
                  commitDeals(
                    deals.map((d) =>
                      d.id === deal.id
                        ? { ...d, isBlocked: !d.isBlocked, updatedAt: Date.now() }
                        : d
                    )
                  )
                }
              >
                {deal.isBlocked ? 'UNB' : 'BLOCK'}
              </button>
              <button
                type="button"
                className="action-btn btn-red"
                style={{ flex: 1 }}
                onClick={() =>
                  commitDeals(deals.filter((d) => d.id !== deal.id))
                }
              >
                <Trash2 size={11} /> DEL
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const AccountRowCard = ({ u, showApproveBtn = true }) => (
    <div className="neon-wrap">
      <div className="at-card">
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '6px',
              marginBottom: '4px',
            }}
          >
            <div
              style={{
                color: '#0369a1',
                fontWeight: 'bold',
                fontSize: '12px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {u.name || 'ADMIN'}
            </div>

            {!u.isApproved ? (
              <span
                className="status-pill"
                style={{
                  background: '#fef3c7',
                  border: '1px solid #d97706',
                  color: '#92400e',
                }}
              >
                NON-ACTIVE / PENDING
              </span>
            ) : u.isBlocked ? (
              <span
                className="status-pill"
                style={{
                  background: '#fee2e2',
                  border: '1px solid #dc2626',
                  color: '#b91c1c',
                }}
              >
                BLOCKED
              </span>
            ) : (
              <span
                className="status-pill"
                style={{
                  background: '#d1fae5',
                  border: '1px solid #059669',
                  color: '#047857',
                }}
              >
                APPROVED & ACTIVE
              </span>
            )}
          </div>

          <div style={{ fontSize: '10px', fontWeight: 700, color: '#334155' }}>
            {u.mobile} {u.email ? `| ${u.email}` : ''}
          </div>
        </div>

        <div className="card-action-row">
          {showApproveBtn && !u.isApproved ? (
            <button
              type="button"
              className="action-btn btn-blue"
              style={{ flex: 1.2 }}
              onClick={() => handleApproveAccount(u.id)}
            >
              <Check size={11} /> APPROVE
            </button>
          ) : (
            <button
              type="button"
              className="action-btn"
              style={{
                flex: 1.2,
                borderColor: u.isBlocked ? '#059669' : '#dc2626',
                color: u.isBlocked ? '#047857' : '#b91c1c',
              }}
              onClick={() => handleToggleBlockAccount(u.id)}
            >
              {u.isBlocked ? (
                <>
                  <CheckCircle2 size={11} /> UNBLOCK
                </>
              ) : (
                <>
                  <Ban size={11} /> BLOCK
                </>
              )}
            </button>
          )}

          <button
            type="button"
            className="action-btn btn-gold"
            style={{ flex: 0.9 }}
            onClick={() =>
              setEditingUser({
                id: u.id,
                name: u.name || '',
                email: u.email || '',
                mobile: u.mobile || '',
                password: u.password || '',
              })
            }
          >
            <Edit3 size={11} /> EDIT
          </button>

          <button
            type="button"
            className="action-btn btn-white"
            style={{ flex: 0.85 }}
            onClick={() => handleDeleteAccount(u.id)}
          >
            <Trash2 size={11} /> DEL
          </button>
        </div>
      </div>
    </div>
  );

  const stores = [
    'Amazon',
    'Flipkart',
    'Myntra',
    'Meesho',
    'Shopsy',
    'Snapdeal',
    'Blinkit',
    'BigBasket',
    'Jio mart',
    'Zepto',
    'Samsung',
    'Xiaomi',
  ];

  const unassignedUsers = users
    .filter(
      (u) =>
        u.role === 'USER' &&
        u.isApproved &&
        u.isActive !== false &&
        !u.isBlocked &&
        !u.assignedTo
    )
    .sort((a, b) => a.id - b.id);

  const approvedAdmins = users.filter(
    (u) => u.role === 'ADMIN' && u.isApproved && !u.isBlocked
  );

  const currentAdminAccount = users.find((u) => u.id === curr?.id) || curr;
  const isAssignedToAnyAdmin = Boolean(currentAdminAccount?.assignedTo);

  const visibleDealsForUser = deals.filter((d) => {
    if (d.isBlocked) return false;
    if (d.isSuperAdminDeal && !isAssignedToAnyAdmin) return false;
    if (uTab === 'Home') return true;
    if (uTab === 'Hot Deals') return d.isHot;
    if (uTab === 'Fav') return (favs[curr?.id] || []).includes(d.id);
    return true;
  });

  const pendingApprovalsCount = users.filter((u) => !u.isApproved).length;

  return (
    <div>
      <style>{globalStyles}</style>

      {editingUser && (
        <div className="modal-backdrop" onClick={() => setEditingUser(null)}>
          <div
            className="neon-wrap"
            style={{ maxWidth: '390px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="at-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 900,
                    color: '#92400e',
                  }}
                >
                  EDIT ACCOUNT
                </span>
                <button
                  type="button"
                  className="action-btn btn-white"
                  style={{ minHeight: '28px', padding: '4px 8px' }}
                  onClick={() => setEditingUser(null)}
                >
                  <X size={12} />
                </button>
              </div>

              <input
                className="at-input"
                style={{ marginBottom: '8px' }}
                placeholder="NAME"
                value={editingUser.name}
                onChange={(e) =>
                  setEditingUser({
                    ...editingUser,
                    name: e.target.value.replace(/[^A-Za-z ]/g, ''),
                  })
                }
              />
              <input
                className="at-input"
                style={{ marginBottom: '8px' }}
                placeholder="EMAIL ID"
                value={editingUser.email}
                onChange={(e) =>
                  setEditingUser({ ...editingUser, email: e.target.value })
                }
              />
              <input
                className="at-input"
                style={{ marginBottom: '8px' }}
                placeholder="MOBILE"
                maxLength={10}
                value={editingUser.mobile}
                onChange={(e) =>
                  setEditingUser({
                    ...editingUser,
                    mobile: e.target.value.replace(/\D/g, ''),
                  })
                }
              />
              <input
                className="at-input"
                style={{ marginBottom: '10px' }}
                placeholder="PASSWORD"
                value={editingUser.password}
                onChange={(e) =>
                  setEditingUser({ ...editingUser, password: e.target.value })
                }
              />

              <div className="card-action-row" style={{ marginTop: 0 }}>
                <button
                  type="button"
                  className="action-btn btn-green"
                  style={{ flex: 1, height: '38px' }}
                  onClick={handleSaveEditedAccount}
                >
                  SAVE
                </button>
                <button
                  type="button"
                  className="action-btn btn-red"
                  style={{ flex: 1, height: '38px' }}
                  onClick={() => setEditingUser(null)}
                >
                  CANCEL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="fixed-top-zone">
        <div className="header-info-container">
          <div className="header-info-left">
            {cloudConnected ? (
              <Wifi
                size={11}
                color="#32ff7e"
                style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '4px' }}
              />
            ) : (
              <WifiOff
                size={11}
                color="#ff4757"
                style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '4px' }}
              />
            )}
            {curr
              ? `${curr.name || 'ADMIN'} (${curr.role})`
              : cloudConnected
              ? 'FIREBASE LIVE SYNC ON'
              : 'SET FIREBASE URL IN SA'}
          </div>
          {toast && (
            <div className="cyber-toast">
              <Sparkles size={11} />
              {toast}
            </div>
          )}
          <div className="header-info-right">
            <Clock
              size={11}
              style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '4px' }}
            />
            {curr ? lastLogin : `SYNC ${countdown}s`}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="header-box">
            <div className="brand-name">
              <Layers size={18} color="#00f3ff" />
              Deal Cards
            </div>
          </div>
        </div>

        {showInstallStrip && (
          <div className="install-strip">
            <span>INSTALL VIRALADDAPRO APP</span>
            <button
              type="button"
              className="action-btn btn-cyan"
              onClick={handleInstallClick}
            >
              <Download size={11} /> INSTALL
            </button>
          </div>
        )}

        {view === 'SA' && (
          <div className="nv-bar">
            {[
              { id: 'HOME', icon: Sliders },
              { id: 'UA', icon: Users, badge: pendingApprovalsCount },
              { id: 'ASSIGN', icon: UserPlus },
              { id: 'DLINK', icon: PlusCircle },
              { id: 'DEALS', icon: Tag },
            ].map(({ id, icon: Icon, badge }) => (
              <div
                key={id}
                className={`nv-btn ${saTab === id ? 'active' : ''}`}
                onClick={() => {
                  if (id === 'DLINK') {
                    setForm({
                      title: '',
                      mrp: '',
                      price: '',
                      store: 'Amazon',
                      brand: '',
                      url: '',
                      isHot: false,
                      id: null,
                      isSuperAdminDeal: true,
                    });
                  }
                  setSaTab(id);
                }}
              >
                <Icon size={12} />
                {id}
                {badge > 0 && <span className="badge">{badge}</span>}
              </div>
            ))}
            <div
              className="nv-btn nv-logout-circle"
              title="LOGOUT"
              onClick={() => {
                setView('AUTH');
                setCurr(null);
              }}
            >
              <LogOut size={14} />
            </div>
          </div>
        )}

        {view === 'ADMIN' && (
          <div className="nv-bar">
            {[
              { id: 'PUBLISH', icon: PlusCircle },
              { id: 'USER', icon: Users },
              { id: 'VIEW', icon: Eye },
            ].map(({ id, icon: Icon }) => (
              <div
                key={id}
                className={`nv-btn ${adTab === id ? 'active' : ''}`}
                onClick={() => setAdTab(id)}
              >
                <Icon size={12} />
                {id}
              </div>
            ))}
            <div
              className="nv-btn nv-logout-circle"
              title="LOGOUT"
              onClick={() => {
                setView('AUTH');
                setCurr(null);
              }}
            >
              <LogOut size={14} />
            </div>
          </div>
        )}

        {view === 'USER' && (
          <div className="nv-bar">
            {['Home', 'Hot Deals', 'Fav'].map((t) => (
              <div
                key={t}
                className={`nv-btn ${
                  uTab === t
                    ? t === 'Hot Deals'
                      ? 'active active-hot'
                      : t === 'Fav'
                      ? 'active active-fav'
                      : 'active'
                    : ''
                }`}
                onClick={() => setUTab(t)}
              >
                {t === 'Hot Deals' && <Flame size={12} />}
                {t === 'Fav' && <Heart size={12} />}
                {t === 'Home' && <Tag size={12} />}
                {t}
                {t === 'Fav' && (favs[curr?.id] || []).length > 0 && (
                  <span className="badge">
                    {(favs[curr?.id] || []).length}
                  </span>
                )}
              </div>
            ))}
            <div
              className="nv-btn nv-logout-circle"
              title="LOGOUT"
              onClick={() => {
                setView('AUTH');
                setCurr(null);
              }}
            >
              <LogOut size={14} />
            </div>
          </div>
        )}
      </div>

      {view === 'AUTH' && (
        <div style={{ padding: '14px' }}>
          <div className="neon-wrap">
            <div className="at-card">
              {forgotStep === 0 ? (
                <>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      gap: '10px',
                      alignItems: 'center',
                      marginBottom: '15px',
                      fontSize: '10px',
                      fontWeight: 800,
                    }}
                  >
                    <span
                      style={{
                        color: authMode === 'Login' ? '#0284c7' : '#64748b',
                        cursor: 'pointer',
                      }}
                      onClick={() => {
                        setAuthMode('Login');
                        resetAuth();
                      }}
                    >
                      LOGIN
                    </span>
                    <div
                      className="tgl-bg"
                      onClick={() => {
                        setAuthMode(authMode === 'Login' ? 'Signup' : 'Login');
                        resetAuth();
                      }}
                    >
                      <div
                        className="tgl-ball"
                        style={{
                          left: authMode === 'Login' ? '3px' : '27px',
                          background: '#0284c7',
                        }}
                      ></div>
                    </div>
                    <span
                      style={{
                        color: authMode === 'Signup' ? '#0284c7' : '#64748b',
                        cursor: 'pointer',
                      }}
                      onClick={() => {
                        setAuthMode('Signup');
                        resetAuth();
                      }}
                    >
                      SIGNUP
                    </span>
                  </div>

                  {authMode === 'Signup' && (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '10px',
                        alignItems: 'center',
                        marginBottom: '15px',
                        fontSize: '10px',
                        fontWeight: 800,
                      }}
                    >
                      <span
                        style={{
                          color: role === 'USER' ? '#db2777' : '#64748b',
                          cursor: 'pointer',
                        }}
                        onClick={() => {
                          setRole('USER');
                          resetAuth();
                        }}
                      >
                        USER
                      </span>
                      <div
                        className="tgl-bg"
                        onClick={() => {
                          setRole(role === 'USER' ? 'ADMIN' : 'USER');
                          resetAuth();
                        }}
                      >
                        <div
                          className="tgl-ball"
                          style={{
                            left: role === 'USER' ? '3px' : '27px',
                            background:
                              role === 'USER' ? '#db2777' : '#2563eb',
                          }}
                        ></div>
                      </div>
                      <span
                        style={{
                          color: role === 'ADMIN' ? '#2563eb' : '#64748b',
                          cursor: 'pointer',
                        }}
                        onClick={() => {
                          setRole('ADMIN');
                          resetAuth();
                        }}
                      >
                        ADMIN
                      </span>
                    </div>
                  )}

                  {authMode === 'Signup' && (
                    <>
                      <div className="input-group">
                        <User size={14} className="input-icon" />
                        <input
                          ref={nameRef}
                          className="at-input with-icon"
                          placeholder="NAME"
                          value={name}
                          onChange={(e) => {
                            const v = e.target.value.replace(/[^A-Za-z ]/g, '');
                            setName(v);
                            if (v.length >= 15 && emailRef.current) {
                              emailRef.current.focus();
                            }
                          }}
                          maxLength={15}
                        />
                      </div>
                      <div className="input-group">
                        <Mail size={14} className="input-icon" />
                        <input
                          ref={emailRef}
                          className="at-input with-icon"
                          placeholder="EMAIL ID"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    </>
                  )}

                  <div className="input-group">
                    <Smartphone size={14} className="input-icon" />
                    <input
                      ref={mobileRef}
                      className="at-input with-icon"
                      placeholder="MOBILE"
                      value={mobile}
                      maxLength={10}
                      onChange={(e) => {
                        const v = e.target.value.replace(/\D/g, '');
                        setMobile(v);
                        if (v.length === 10 && passRef.current) {
                          passRef.current.focus();
                        }
                      }}
                    />
                  </div>

                  <div className="input-group">
                    <Lock size={14} className="input-icon" />
                    <input
                      ref={passRef}
                      className="at-input with-icon"
                      type="password"
                      placeholder="PASSWORD"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>

                  <div
                    style={{
                      color: '#92400e',
                      fontSize: '9px',
                      fontWeight: 800,
                      textAlign: 'center',
                      marginBottom: '10px',
                    }}
                  >
                    {status}
                  </div>

                  <button
                    type="button"
                    className="action-btn btn-cyan"
                    style={{
                      width: '100%',
                      height: '42px',
                      borderRadius: '22px',
                      fontSize: '11px',
                    }}
                    onClick={handleAuth}
                  >
                    <span>{authMode.toUpperCase()}</span>
                    <ArrowRight size={14} />
                  </button>

                  {authMode === 'Login' && (
                    <div
                      style={{
                        textAlign: 'center',
                        marginTop: '14px',
                        fontSize: '10px',
                        fontWeight: 800,
                        color: '#db2777',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '5px',
                      }}
                      onClick={() => setForgotStep(1)}
                    >
                      <KeyRound size={12} />
                      FORGOT PASSWORD?
                    </div>
                  )}
                </>
              ) : forgotStep === 1 ? (
                <div style={{ textAlign: 'center' }}>
                  <input
                    className="at-input"
                    style={{ marginBottom: '8px' }}
                    placeholder="EMAIL ID"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <input
                    className="at-input"
                    style={{ marginBottom: '8px' }}
                    placeholder="MOBILE"
                    value={mobile}
                    maxLength={10}
                    onChange={(e) =>
                      setMobile(e.target.value.replace(/\D/g, ''))
                    }
                  />
                  <div
                    style={{
                      color: '#92400e',
                      fontSize: '9px',
                      fontWeight: 800,
                      margin: '5px 0 10px 0',
                    }}
                  >
                    {status}
                  </div>
                  <div className="card-action-row" style={{ marginTop: 0 }}>
                    <button
                      type="button"
                      className="action-btn btn-green"
                      style={{ flex: 1, height: '38px' }}
                      onClick={() => {
                        const u = users.find(
                          (x) => x.mobile === mobile && x.email === email
                        );
                        if (u) {
                          setResetTargetId(u.id);
                          setForgotStep(2);
                          setStatus('SET NEW PASS');
                        } else {
                          setStatus('CONSTRAINTS: DATA MISMATCH');
                        }
                      }}
                    >
                      VERIFY
                    </button>
                    <button
                      type="button"
                      className="action-btn btn-red"
                      style={{ flex: 1, height: '38px' }}
                      onClick={resetAuth}
                    >
                      CANCEL
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <input
                    className="at-input"
                    style={{ marginBottom: '8px' }}
                    type="password"
                    placeholder="NEW PASSWORD"
                    value={newPass.p1}
                    onChange={(e) =>
                      setNewPass({ ...newPass, p1: e.target.value })
                    }
                  />
                  <input
                    className="at-input"
                    style={{ marginBottom: '10px' }}
                    type="password"
                    placeholder="CONFIRM"
                    value={newPass.p2}
                    onChange={(e) =>
                      setNewPass({ ...newPass, p2: e.target.value })
                    }
                  />
                  <button
                    type="button"
                    className="action-btn btn-cyan"
                    style={{ width: '100%', height: '38px' }}
                    onClick={() => {
                      if (newPass.p1 !== newPass.p2) {
                        setStatus('CONSTRAINTS: MISMATCH');
                        return;
                      }
                      commitUsers(
                        users.map((u) =>
                          u.id === resetTargetId
                            ? { ...u, password: newPass.p1, updatedAt: Date.now() }
                            : u
                        )
                      );
                      triggerToast('PASSWORD UPDATED!');
                      setAuthMode('Login');
                      resetAuth();
                    }}
                  >
                    SUBMIT
                  </button>
                </div>
              )}
            </div>
          </div>

          <div
            style={{
              textAlign: 'center',
              marginTop: '22px',
              paddingBottom: '12px',
              fontSize: '10px',
              fontWeight: 800,
              lineHeight: 1.6,
              color: '#94a3b8',
              letterSpacing: '0.04em',
            }}
          >
            <div>© 2026 DealCards. All rights reserved.</div>
            <div style={{ color: '#00f3ff', marginTop: '2px' }}>
              Powered by: ViralAddaPro
            </div>
          </div>
        </div>
      )}

      {view === 'SA' && (
        <div className="centered-stack">
          {saTab === 'HOME' && (
            <div className="neon-wrap">
              <div className="at-card">
                <div className="ctrl-row">
                  <span className="ctrl-label">
                    <ShieldCheck size={14} color="#059669" />
                    SYSTEM SIGNUP POWER
                  </span>
                  <div
                    className="tgl-bg"
                    onClick={() => commitSys({ ...sys, master: !sys.master })}
                  >
                    <div
                      className="tgl-ball"
                      style={{
                        left: sys.master ? '27px' : '3px',
                        background: sys.master ? '#059669' : '#dc2626',
                      }}
                    ></div>
                  </div>
                </div>
                <div className="ctrl-row">
                  <span className="ctrl-label">
                    <User size={14} color="#0284c7" />
                    USER SIGNUP
                  </span>
                  <div
                    className="tgl-bg"
                    onClick={() =>
                      sys.master && commitSys({ ...sys, uSign: !sys.uSign })
                    }
                    style={{ opacity: sys.master ? 1 : 0.5 }}
                  >
                    <div
                      className="tgl-ball"
                      style={{
                        left: sys.uSign ? '27px' : '3px',
                        background: sys.uSign ? '#0284c7' : '#64748b',
                      }}
                    ></div>
                  </div>
                </div>
                <div className="ctrl-row">
                  <span className="ctrl-label">
                    <Users size={14} color="#0284c7" />
                    ADMIN SIGNUP
                  </span>
                  <div
                    className="tgl-bg"
                    onClick={() =>
                      sys.master && commitSys({ ...sys, aSign: !sys.aSign })
                    }
                    style={{ opacity: sys.master ? 1 : 0.5 }}
                  >
                    <div
                      className="tgl-ball"
                      style={{
                        left: sys.aSign ? '27px' : '3px',
                        background: sys.aSign ? '#0284c7' : '#64748b',
                      }}
                    ></div>
                  </div>
                </div>

                <div style={{ marginTop: '6px' }}>
                  <div
                    style={{
                      fontSize: '9px',
                      fontWeight: 900,
                      color: cloudConnected ? '#047857' : '#b91c1c',
                      marginBottom: '5px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <Cloud size={12} /> FIREBASE REALTIME DATABASE URL (
                    {cloudConnected ? 'CONNECTED' : 'NOT SET'})
                  </div>
                  <input
                    className="at-input"
                    style={{ fontSize: '9px', marginBottom: '6px' }}
                    placeholder="https://your-project-default-rtdb.firebaseio.com"
                    value={firebaseUrl}
                    onChange={(e) => {
                      const val = setFirebaseBaseUrl(e.target.value);
                      setFirebaseUrl(val);
                    }}
                  />
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      className="action-btn btn-green"
                      style={{ flex: 1 }}
                      onClick={async () => {
                        const res = await pushToFirebase(latestStateRef.current);
                        if (res.ok) {
                          triggerToast('FIREBASE CONNECTED & PUSHED!');
                        } else {
                          triggerToast('CHECK FIREBASE URL / RULES');
                        }
                      }}
                    >
                      SAVE & PUSH
                    </button>
                    <button
                      type="button"
                      className="action-btn btn-cyan"
                      style={{ flex: 1 }}
                      onClick={() => {
                        pullFromFirebase();
                        triggerToast('FIREBASE PULLED NOW');
                      }}
                    >
                      PULL NOW
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {saTab === 'UA' && (
            <div>
              <div className="neon-wrap" style={{ marginBottom: '14px' }}>
                <div className="at-card" style={{ padding: '12px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      gap: '15px',
                      alignItems: 'center',
                      fontSize: '10px',
                      fontWeight: 900,
                    }}
                  >
                    <span
                      style={{
                        color: saUaRole === 'USER' ? '#db2777' : '#64748b',
                        cursor: 'pointer',
                      }}
                      onClick={() => setSaUaRole('USER')}
                    >
                      USERS
                    </span>
                    <div
                      className="tgl-bg"
                      onClick={() =>
                        setSaUaRole(saUaRole === 'USER' ? 'ADMIN' : 'USER')
                      }
                    >
                      <div
                        className="tgl-ball"
                        style={{
                          left: saUaRole === 'USER' ? '3px' : '27px',
                          background:
                            saUaRole === 'USER' ? '#db2777' : '#2563eb',
                        }}
                      ></div>
                    </div>
                    <span
                      style={{
                        color: saUaRole === 'ADMIN' ? '#2563eb' : '#64748b',
                        cursor: 'pointer',
                      }}
                      onClick={() => setSaUaRole('ADMIN')}
                    >
                      ADMINS
                    </span>
                  </div>
                </div>
              </div>

              {users.filter((u) => u.role === saUaRole).length === 0 ? (
                <div className="empty-state-box">NO {saUaRole} ACCOUNTS</div>
              ) : (
                <div className="list-grid">
                  {users
                    .filter((u) => u.role === saUaRole)
                    .map((u) => (
                      <AccountRowCard key={u.id} u={u} showApproveBtn={true} />
                    ))}
                </div>
              )}
            </div>
          )}

          {saTab === 'ASSIGN' && (
            <div>
              <div className="neon-wrap" style={{ marginBottom: '14px' }}>
                <div className="at-card" style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: 900,
                      color: '#0369a1',
                    }}
                  >
                    AVAILABLE APPROVED & ACTIVE USERS: {unassignedUsers.length}
                  </div>
                  <select
                    className="at-select"
                    style={{
                      fontSize: '9px',
                      marginTop: '10px',
                      marginBottom: 0,
                      color:
                        unassignedUsers.length > 0 ? '#0369a1' : '#b91c1c',
                    }}
                  >
                    <option>
                      {unassignedUsers.length > 0
                        ? `-- APPROVED & ACTIVE USERS FOR ASSIGN (${unassignedUsers.length}) --`
                        : '-- NO APPROVED & ACTIVE USERS AVAILABLE --'}
                    </option>
                    {unassignedUsers.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} | {u.mobile} (APPROVED & ACTIVE)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {approvedAdmins.length === 0 ? (
                <div className="empty-state-box">
                  NO APPROVED ADMINS AVAILABLE
                </div>
              ) : (
                <div className="list-grid">
                  {approvedAdmins.map((adm) => {
                    const assignedList = users.filter(
                      (u) => u.role === 'USER' && u.assignedTo === adm.id
                    );
                    const currentAssignedCount = assignedList.length;
                    const maxAllowed = unassignedUsers.length + currentAssignedCount;
                    const rawCount = adm.tempValue ?? currentAssignedCount;
                    const clampedCount = Math.min(
                      maxAllowed,
                      Math.max(0, Number.isNaN(Number(rawCount)) ? 0 : Number(rawCount))
                    );

                    const setDraftCount = (nextNum) => {
                      let parsed = parseInt(nextNum, 10);
                      if (Number.isNaN(parsed) || parsed < 0) parsed = 0;
                      if (parsed > maxAllowed) {
                        parsed = maxAllowed;
                        triggerToast('MAX AVAILABLE REACHED');
                      }
                      commitUsers(
                        users.map((x) =>
                          x.id === adm.id ? { ...x, tempValue: parsed } : x
                        )
                      );
                    };

                    return (
                      <div key={adm.id} className="neon-wrap">
                        <div className="at-card">
                          <div>
                            <div
                              style={{
                                fontSize: '11px',
                                fontWeight: 900,
                                marginBottom: '10px',
                                textAlign: 'center',
                                padding: '8px 10px',
                                borderRadius: '12px',
                                background: '#ffffff',
                                border: '1.5px solid #0284c7',
                                color: '#0f172a',
                              }}
                            >
                              <div style={{ color: '#92400e', fontSize: '12px' }}>
                                {adm.name || 'ADMIN'}
                              </div>
                              <div style={{ color: '#0369a1', marginTop: '2px' }}>
                                MOBILE: {adm.mobile}
                              </div>
                              <div style={{ fontSize: '9px', marginTop: '4px', color: '#334155' }}>
                                ALLOTTED: <strong>{currentAssignedCount}</strong> | MAX:{' '}
                                <strong>{maxAllowed}</strong>
                              </div>
                            </div>

                            <div
                              style={{
                                display: 'flex',
                                gap: '6px',
                                alignItems: 'center',
                              }}
                            >
                              <div className="stepper-box">
                                <button
                                  type="button"
                                  className="step-btn"
                                  disabled={clampedCount <= 0}
                                  onClick={() => setDraftCount(clampedCount - 1)}
                                >
                                  -
                                </button>
                                <input
                                  type="number"
                                  min={0}
                                  max={maxAllowed}
                                  className="step-input"
                                  value={clampedCount}
                                  onChange={(e) => setDraftCount(e.target.value)}
                                />
                                <button
                                  type="button"
                                  className="step-btn"
                                  disabled={clampedCount >= maxAllowed}
                                  onClick={() => setDraftCount(clampedCount + 1)}
                                >
                                  +
                                </button>
                              </div>

                              <button
                                type="button"
                                className="action-btn btn-green"
                                style={{ height: '38px', padding: '0 12px' }}
                                onClick={() => {
                                  const targetCount = Math.min(
                                    maxAllowed,
                                    Math.max(0, clampedCount)
                                  );
                                  let updatedUsers = users.map((u) => ({ ...u }));

                                  if (targetCount > currentAssignedCount) {
                                    const diff = targetCount - currentAssignedCount;
                                    const toAssign = updatedUsers
                                      .filter(
                                        (u) =>
                                          u.role === 'USER' &&
                                          u.isApproved &&
                                          u.isActive !== false &&
                                          !u.isBlocked &&
                                          !u.assignedTo
                                      )
                                      .sort((a, b) => a.id - b.id)
                                      .slice(0, diff);

                                    toAssign.forEach((ua) => {
                                      const idx = updatedUsers.findIndex(
                                        (x) => x.id === ua.id
                                      );
                                      if (idx !== -1) {
                                        updatedUsers[idx].assignedTo = adm.id;
                                        updatedUsers[idx].updatedAt = Date.now();
                                      }
                                    });
                                  } else if (targetCount < currentAssignedCount) {
                                    const diff = currentAssignedCount - targetCount;
                                    const currentlyHeld = updatedUsers
                                      .filter(
                                        (u) =>
                                          u.role === 'USER' && u.assignedTo === adm.id
                                      )
                                      .sort((a, b) => b.id - a.id)
                                      .slice(0, diff);

                                    currentlyHeld.forEach((tr) => {
                                      const idx = updatedUsers.findIndex(
                                        (x) => x.id === tr.id
                                      );
                                      if (idx !== -1) {
                                        updatedUsers[idx].assignedTo = null;
                                        updatedUsers[idx].updatedAt = Date.now();
                                      }
                                    });
                                  }

                                  updatedUsers = updatedUsers.map((u) =>
                                    u.id === adm.id
                                      ? { ...u, tempValue: undefined, updatedAt: Date.now() }
                                      : u
                                  );

                                  commitUsers(updatedUsers);
                                  triggerToast('SYNCHRONIZED & PUSHED!');
                                }}
                              >
                                SYNCHRONIZE
                              </button>
                            </div>
                          </div>

                          {assignedList.length > 0 && (
                            <div className="assigned-chips">
                              {assignedList.map((au) => (
                                <span key={au.id} className="assigned-chip">
                                  {au.name} ({au.mobile})
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {saTab === 'DLINK' && (
            <div className="neon-wrap">
              <div className="at-card">
                <div
                  style={{
                    fontSize: '10px',
                    fontWeight: 900,
                    color: '#0369a1',
                    textAlign: 'center',
                    marginBottom: '10px',
                  }}
                >
                  DLINK — SUPER ADMIN DEAL FOR ASSIGNED USERS
                </div>

                <div className="input-group">
                  <Tag size={14} className="input-icon" />
                  <input
                    className="at-input with-icon"
                    placeholder="TITLE"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                  />
                </div>

                <div style={{ display: 'flex', gap: '6px' }}>
                  <input
                    className="at-input"
                    placeholder="MRP"
                    value={form.mrp}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        mrp: e.target.value.replace(/\D/g, ''),
                      })
                    }
                  />
                  <input
                    className="at-input"
                    placeholder="PRICE"
                    value={form.price}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        price: e.target.value.replace(/\D/g, ''),
                      })
                    }
                  />
                </div>

                <div className="input-group">
                  <Store size={14} className="input-icon" />
                  <select
                    className="at-input with-icon"
                    value={form.store}
                    onChange={(e) =>
                      setForm({ ...form, store: e.target.value })
                    }
                  >
                    {stores.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="input-group">
                  <Award size={14} className="input-icon" />
                  <input
                    list="sa-brand-list"
                    className="at-input with-icon"
                    placeholder="BRAND"
                    value={form.brand}
                    onChange={(e) =>
                      setForm({ ...form, brand: e.target.value })
                    }
                  />
                </div>
                <datalist id="sa-brand-list">
                  {[
                    ...new Set(
                      deals
                        .map((d) => d.brand)
                        .filter(Boolean)
                    ),
                  ].map((b) => (
                    <option key={b} value={b} />
                  ))}
                </datalist>

                <div className="input-group">
                  <Link2 size={14} className="input-icon" />
                  <input
                    className="at-input with-icon"
                    placeholder="URL"
                    value={form.url}
                    onChange={(e) => setForm({ ...form, url: e.target.value })}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    margin: '10px 4px 12px 4px',
                    fontWeight: 800,
                  }}
                >
                  <span
                    style={{
                      fontSize: '9px',
                      color: !form.isHot ? '#0369a1' : '#64748b',
                    }}
                  >
                    REGULAR
                  </span>
                  <div
                    className="tgl-bg"
                    onClick={() => setForm({ ...form, isHot: !form.isHot })}
                  >
                    <div
                      className="tgl-ball"
                      style={{
                        left: !form.isHot ? '3px' : '27px',
                        background: !form.isHot ? '#059669' : '#dc2626',
                      }}
                    ></div>
                  </div>
                  <span
                    style={{
                      fontSize: '9px',
                      color: form.isHot ? '#dc2626' : '#64748b',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                    }}
                  >
                    HOT <Flame size={12} color="#ff4757" fill="#ff4757" />
                  </span>
                </div>

                <button
                  type="button"
                  className="action-btn btn-cyan"
                  style={{
                    width: '100%',
                    height: '42px',
                    borderRadius: '22px',
                    fontSize: '11px',
                  }}
                  onClick={() => {
                    const existingDeal = form.id
                      ? deals.find((d) => d.id === form.id)
                      : null;
                    const isAdminOwnedDeal =
                      Boolean(existingDeal) && !existingDeal.isSuperAdminDeal;

                    const nd = {
                      ...form,
                      id: form.id || Date.now(),
                      updatedAt: Date.now(),
                      author: existingDeal?.author || curr?.mobile || '7376167737',
                      adminName: existingDeal?.adminName || 'SUPERADMIN (DLINK)',
                      date: existingDeal?.date || new Date().toLocaleDateString(),
                      favLog: existingDeal?.favLog || [],
                      clickLog: existingDeal?.clickLog || [],
                      isSuperAdminDeal: existingDeal
                        ? Boolean(existingDeal.isSuperAdminDeal)
                        : true,
                      editedBySA: isAdminOwnedDeal ? true : Boolean(existingDeal?.editedBySA),
                    };

                    commitDeals(
                      form.id
                        ? deals.map((d) => (d.id === form.id ? nd : d))
                        : [nd, ...deals]
                    );
                    setForm({
                      title: '',
                      mrp: '',
                      price: '',
                      store: 'Amazon',
                      brand: '',
                      url: '',
                      isHot: false,
                      id: null,
                      isSuperAdminDeal: true,
                    });
                    triggerToast(form.id ? 'DEAL UPDATED & SYNCED!' : 'DLINK PUBLISHED LIVE!');
                    setSaTab('DEALS');
                  }}
                >
                  {form.id ? 'UPDATE DLINK' : 'PUBLISH DLINK'}
                </button>
              </div>
            </div>
          )}

          {saTab === 'DEALS' &&
            (deals.length === 0 ? (
              <div className="empty-state-box">NO DEALS FOUND</div>
            ) : (
              <div className="cards-grid">
                {deals.map((d) => (
                  <DealCard key={d.id} deal={d} isSA={true} />
                ))}
              </div>
            ))}
        </div>
      )}

      {view === 'ADMIN' && (
        <div className="centered-stack">
          {adTab === 'PUBLISH' && (
            <div className="neon-wrap">
              <div className="at-card">
                <div className="input-group">
                  <Tag size={14} className="input-icon" />
                  <input
                    className="at-input with-icon"
                    placeholder="TITLE"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                  />
                </div>

                <div style={{ display: 'flex', gap: '6px' }}>
                  <input
                    className="at-input"
                    placeholder="MRP"
                    value={form.mrp}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        mrp: e.target.value.replace(/\D/g, ''),
                      })
                    }
                  />
                  <input
                    className="at-input"
                    placeholder="PRICE"
                    value={form.price}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        price: e.target.value.replace(/\D/g, ''),
                      })
                    }
                  />
                </div>

                <div className="input-group">
                  <Store size={14} className="input-icon" />
                  <select
                    className="at-input with-icon"
                    value={form.store}
                    onChange={(e) =>
                      setForm({ ...form, store: e.target.value })
                    }
                  >
                    {stores.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="input-group">
                  <Award size={14} className="input-icon" />
                  <input
                    list="brand-list"
                    className="at-input with-icon"
                    placeholder="BRAND"
                    value={form.brand}
                    onChange={(e) =>
                      setForm({ ...form, brand: e.target.value })
                    }
                  />
                </div>
                <datalist id="brand-list">
                  {[
                    ...new Set(
                      deals
                        .filter((d) => d.author === curr?.mobile)
                        .map((d) => d.brand)
                        .filter(Boolean)
                    ),
                  ].map((b) => (
                    <option key={b} value={b} />
                  ))}
                </datalist>

                <div className="input-group">
                  <Link2 size={14} className="input-icon" />
                  <input
                    className="at-input with-icon"
                    placeholder="URL"
                    value={form.url}
                    onChange={(e) => setForm({ ...form, url: e.target.value })}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    margin: '10px 4px 12px 4px',
                    fontWeight: 800,
                  }}
                >
                  <span
                    style={{
                      fontSize: '9px',
                      color: !form.isHot ? '#0369a1' : '#64748b',
                    }}
                  >
                    REGULAR
                  </span>
                  <div
                    className="tgl-bg"
                    onClick={() => setForm({ ...form, isHot: !form.isHot })}
                  >
                    <div
                      className="tgl-ball"
                      style={{
                        left: !form.isHot ? '3px' : '27px',
                        background: !form.isHot ? '#059669' : '#dc2626',
                      }}
                    ></div>
                  </div>
                  <span
                    style={{
                      fontSize: '9px',
                      color: form.isHot ? '#dc2626' : '#64748b',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                    }}
                  >
                    HOT <Flame size={12} color="#ff4757" fill="#ff4757" />
                  </span>
                </div>

                <button
                  type="button"
                  className="action-btn btn-cyan"
                  style={{
                    width: '100%',
                    height: '42px',
                    borderRadius: '22px',
                    fontSize: '11px',
                  }}
                  onClick={() => {
                    const nd = {
                      ...form,
                      id: form.id || Date.now(),
                      updatedAt: Date.now(),
                      author: curr?.mobile,
                      adminName: curr?.name || 'ADMIN',
                      date: new Date().toLocaleDateString(),
                      favLog: form.favLog || [],
                      clickLog: form.clickLog || [],
                      isSuperAdminDeal: false,
                      blockedBySA: false,
                      editedBySA: false,
                    };
                    commitDeals(
                      form.id
                        ? deals.map((d) => (d.id === form.id ? nd : d))
                        : [nd, ...deals]
                    );
                    setForm({
                      title: '',
                      mrp: '',
                      price: '',
                      store: 'Amazon',
                      brand: '',
                      url: '',
                      isHot: false,
                      id: null,
                      isSuperAdminDeal: false,
                    });
                    triggerToast('DEAL PUBLISHED LIVE!');
                    setAdTab('VIEW');
                  }}
                >
                  {form.id ? 'UPDATE' : 'PUBLISH'}
                </button>
              </div>
            </div>
          )}

          {adTab === 'USER' &&
            (users.filter(
              (u) => u.role === 'USER' && u.assignedTo === curr?.id
            ).length === 0 ? (
              <div className="empty-state-box">NO ASSIGNED USERS</div>
            ) : (
              <div className="list-grid">
                {users
                  .filter((u) => u.role === 'USER' && u.assignedTo === curr?.id)
                  .map((u) => (
                    <AccountRowCard
                      key={u.id}
                      u={u}
                      showApproveBtn={false}
                    />
                  ))}
              </div>
            ))}

          {adTab === 'VIEW' &&
            (deals.filter(
              (d) => d.author === curr?.mobile && !d.isSuperAdminDeal
            ).length === 0 ? (
              <div className="empty-state-box">NO PUBLISHED DEALS</div>
            ) : (
              <div className="cards-grid">
                {deals
                  .filter(
                    (d) => d.author === curr?.mobile && !d.isSuperAdminDeal
                  )
                  .map((d) => (
                    <DealCard key={d.id} deal={d} isAdmin={true} />
                  ))}
              </div>
            ))}
        </div>
      )}

      {view === 'USER' &&
        (visibleDealsForUser.length === 0 ? (
          <div className="empty-state-box">NO DEALS AVAILABLE</div>
        ) : (
          <div className="cards-grid">
            {visibleDealsForUser.map((d) => (
              <DealCard key={d.id} deal={d} />
            ))}
          </div>
        ))}
    </div>
  );
}
