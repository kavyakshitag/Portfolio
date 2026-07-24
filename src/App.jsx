import React, { useState, useEffect, useRef } from 'react';
import './index.css';

// ==========================================
// PIXEL ART CUSTOM INLINE SVG ICONS
// ==========================================

const BookIcon = ({ size = 32 }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} style={{ imageRendering: 'pixelated' }}>
    <path d="M2 1h11v1h1v12h-1v1H2v-1H1V2h1V1z" fill="#000" />
    <path d="M3 2h9v11H3V2z" fill="#8f3922" />
    <path d="M4 3h7v9H4V3z" fill="#b04930" />
    <path d="M5 4h1v1H5V4zm0 2h1v1H5V6zm0 2h1v1H5V8zm0 2h1v1H5v-1zm4-6h1v1H9V4zm0 2h1v1H9V6zm0 2h1v1H9V8zm0 2h1v1H9v-1z" fill="#fcf6c5" />
    <path d="M2 12h10v1H2v-1z" fill="#e3db98" />
    <path d="M3 13h8v1H3v-1z" fill="#b0a76f" />
    <path d="M12 2h1v11h-1V2z" fill="#f7b731" />
  </svg>
);

const PickaxeIcon = ({ size = 32 }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} style={{ imageRendering: 'pixelated' }}>
    <path d="M14 0h2v2h-2V0zm-2 2h2v2h-2V2zm-1 1h1v1h-1V3z" fill="#000" />
    <path d="M12 1h2v1h-2V1zm-2 2h2v1h-2V3z" fill="#7f8c8d" />
    <path d="M11 2h1v1h-1V2z" fill="#bdc3c7" />
    {/* Wood handle */}
    <path d="M1 13h2v2H1v-2zm2-2h2v2H3v-2zm2-2h2v2H5V9zm2-2h2v2H7V7zm2-2h2v2H9V5zm2-2h2v2h-2V3z" fill="#8c6440" />
    <path d="M2 14h1v1H2v-1zm2-2h1v1H4v-1zm2-2h1v1H6V9zm2-2h1v1H8V7zm2-2h1v1H10V5zm2-2h1v1H12V3z" fill="#5c4028" />
    <path d="M0 14h2v2H0v-2zm1-1h1v1H1v-1z" fill="#2d1c0c" />
    {/* Head Outline */}
    <path d="M8 5 L12 1 L16 5 L13 8 L11 6 L8 5 Z" fill="#000" />
    <path d="M1 9 L5 5 L6 6 L2 10 Z" fill="#000" />
    {/* Tool Head */}
    <path d="M13 3h2v2h-2V3zm-2 2h2v1h-2V5zm-2 1h2v1h-2V6zm-1 0h1v1H9V6z" fill="#3498db" /> {/* Diamond highlights */}
    <path d="M14 2h1v1h-1V2zm-2 2h1v1h-1V4zm-2 2h1v1h-1V6z" fill="#ecf0f1" />
  </svg>
);

const SwordIcon = ({ size = 32 }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} style={{ imageRendering: 'pixelated' }}>
    <path d="M12 2h2v2h-2zm-1 1h2v2h-2zm-1 1h2v2h-2zm-1 1h2v2H9zm-1 1h2v2H8zm-1 1h2v2H7z" fill="#e0e0e0" />
    <path d="M13 2h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1H9zm-1 1h1v1H8zm-1 1h1v1H7z" fill="#ffffff" />
    <path d="M12 4h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1H8zm-1 1h1v1H7zm-1 1h1v1H6z" fill="#a0a0a0" />
    <path d="M5 8h2v2H5zm0 1h1v1H5z" fill="#c69e6d" />
    <path d="M7 10h1v1H7zm-3-3h1v1H4zm1 1h1v1H5z" fill="#5c4028" />
    <path d="M4 11h2v1H4zm5-5h1v2H9zm-1 1h1v1H8z" fill="#8c6440" />
    <path d="M6 9h2v1H6z" fill="#dfb687" />
    <path d="M5 10h1v1H5z" fill="#2d1c0c" />
    <path d="M3 11h2v2H3zm1 1h1v1H4z" fill="#8c6440" />
    <path d="M2 13h2v2H2zm1 1h1v1H3z" fill="#5c4028" />
    <path d="M1 14h2v2H1z" fill="#000" />
    <path d="M11 1h4v4h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v-2h1v-1h1v-1h1v-1h1v-1h1V2h-1V1zm-4 7h1v1H7zm-1 1h1v1H6z" fill="#000" />
  </svg>
);

const ItemFrameIcon = ({ size = 32 }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} style={{ imageRendering: 'pixelated' }}>
    <path d="M0 0h16v16H0V0z" fill="#000" />
    <path d="M1 1h14v14H1V1z" fill="#a67649" />
    <path d="M2 2h12v12H2V2z" fill="#c68e59" />
    <path d="M3 3h10v10H3V3z" fill="#5d3d28" />
    {/* Map inside */}
    <path d="M5 5h6v6H5V5z" fill="#e5dfd3" />
    <path d="M6 6h4v4H6V6z" fill="#3c8d40" />
    <path d="M7 7h1v1H7V7z" fill="#4d8cbf" />
    <path d="M8 8h1v1H8V8z" fill="#cf4a4a" />
  </svg>
);

const TrophyIcon = ({ size = 32 }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} style={{ imageRendering: 'pixelated' }}>
    <path d="M3 2h10v1H3V2zm0 1h1v3H3V3zm9 0h1v3h-1V3z" fill="#000" />
    <path d="M4 2h8v5H4V2z" fill="#fdb813" />
    <path d="M5 3h6v3H5V3z" fill="#ffea75" />
    {/* Handles */}
    <path d="M2 3h1v2H2V3zm11 0h1v2h-1V3zm-12 1h1v1H2V4zm12 0h1v1h-1V4z" fill="#d59c0f" />
    {/* Base */}
    <path d="M6 7h4v2H6V7zm-2 2h8v2H4V9zm-1 2h10v1H3v-1zm1 1h8v2H4v-2z" fill="#000" />
    <path d="M7 7h2v3H7V7zm-2 2h6v2H5V9zm-1 2h8v1H4v-1zm1 1h6v1H5v-1z" fill="#7f7f7f" />
    <path d="M5 12h6v1H5v-1z" fill="#b5b5b5" />
  </svg>
);

const SignpostIcon = ({ size = 32 }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} style={{ imageRendering: 'pixelated' }}>
    <path d="M1 1h14v8H1V1z" fill="#000" />
    <path d="M2 2h12v6H2V2z" fill="#dfb687" />
    <path d="M3 3h10v1H3V3zm0 2h8v1H3V5z" fill="#8c6440" />
    {/* Post */}
    <path d="M7 9h2v7H7V9z" fill="#000" />
    <path d="M8 9h1v6H8V9z" fill="#8c6440" />
  </svg>
);

const PotionIcon = () => (
  <svg viewBox="0 0 16 16" width="32" height="32" style={{ imageRendering: 'pixelated' }}>
    <path d="M6 1h4v3H6V1zm-1 3h6v2H5V4zm-2 2h10v9H3V6z" fill="#000" />
    <path d="M7 2h2v2H7V2z" fill="#b5b5b5" />
    <path d="M6 4h4v1H6V4z" fill="#dfb687" />
    <path d="M4 6h8v8H4V6z" fill="#ff55ff" />
    <path d="M5 7h6v5H5V7z" fill="#ff22ff" />
    <path d="M5 7h2v1H5V7zm3 1h1v1H8V8z" fill="#ffffff" />
  </svg>
);

const EmeraldIcon = () => (
  <svg viewBox="0 0 16 16" width="32" height="32" style={{ imageRendering: 'pixelated' }}>
    <path d="M6 0h4v2h2v2h2v4h-2v2h-2v2H10v2H6v-2H4v-2H2V8H0V4h2V2h2V0h2z" fill="#000" />
    <path d="M6 2h4v2h2v4h-2v2H10v2H6v-2H4V8H2V4h2V2h2z" fill="#17dd62" />
    <path d="M6 2h2v10H6V2zm2 2h2v6H8V4zm2 2h2v2h-2V6z" fill="#55ff55" />
    <path d="M4 4h2v6H4V4zm-2 2h2v2H2V6z" fill="#0b9a3e" />
  </svg>
);

const DiamondIcon = () => (
  <svg viewBox="0 0 16 16" width="32" height="32" style={{ imageRendering: 'pixelated' }}>
    <path d="M6 1h4v2h2v2h2v2h-2v2h-2v2H10v2H6v-2H4v-2H2V7h2V5h2V3h2V1z" fill="#000" />
    <path d="M6 2h4v2h2v2h1v1h-1v2H10v2H6v-2H4V7H3V5h2V3h1V2z" fill="#3ca9b0" />
    <path d="M7 3h2v1H7V3zm3 2h1v1h-1V5zm-4 0h1v1H6V5zm1 2h2v2H7V7z" fill="#4dedf4" />
    <path d="M8 2h1v1H8V2zm2 2h1v1h-1V4zm-4 4h1v1H6V8zm1-5h1v1H7V3z" fill="#ffffff" />
  </svg>
);

const SpyglassIcon = () => (
  <svg viewBox="0 0 16 16" width="32" height="32" style={{ imageRendering: 'pixelated' }}>
    <path d="M12 0h4v4h-4V0zm-3 3h3v3H9V3zm-3 3h3v3H6V6zm-3 3h3v3H3V9zm-3 3h3v3H0v-3z" fill="#000" />
    <path d="M13 1h2v2h-2V1z" fill="#5c94fc" />
    <path d="M10 4h2v2h-2V4z" fill="#fdb813" />
    <path d="M7 7h2v2H7V7zm-3 3h2v2H4v-2zm-3 3h2v2H1v-2z" fill="#8c6440" />
    <path d="M8 8h1v1H8V8zm-3 3h1v1H5v-1z" fill="#dfb687" />
  </svg>
);

const CompassIcon = () => (
  <svg viewBox="0 0 16 16" width="32" height="32" style={{ imageRendering: 'pixelated' }}>
    <path d="M4 1h8v1h2v2h1v8h-1v2h-2v1H4v-1H2v-2H1V4h1V2h2V1z" fill="#000" />
    <path d="M4 2h8v12H4V2z" fill="#8b8b8b" />
    <path d="M2 4h12v8H2V4z" fill="#8b8b8b" />
    <path d="M3 3h10v10H3V3z" fill="#bdbdbd" />
    {/* Red needle */}
    <path d="M7 7h1v2H7V7zm-1-1h1v1H6V6z" fill="#ff2200" />
    {/* Shadow needle */}
    <path d="M8 7h2v1H8V7zm1 1h1v1H9V8z" fill="#555555" />
    <path d="M7 8h1v1H7V8z" fill="#ffffff" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 16 16" width="32" height="32" style={{ imageRendering: 'pixelated' }}>
    <path d="M5 1h6v1h2v2h1v6h-1v2h-2v1H5v-1H3v-2H2V4h1V2h2V1z" fill="#000" />
    <path d="M5 2h6v12H5V2zm-2 2h10v8H3V4z" fill="#fdb813" />
    <path d="M4 3h8v10H4V3z" fill="#ffea75" />
    <path d="M5 5h6v6H5V5z" fill="#ffffff" />
    <path d="M7 6h1v3H7V6z" fill="#5c94fc" />
    <path d="M8 8h2v1H8V8z" fill="#5c94fc" />
  </svg>
);

const CraftingTableIcon = () => (
  <svg viewBox="0 0 16 16" width="32" height="32" style={{ imageRendering: 'pixelated' }}>
    <path d="M0 0h16v16H0V0z" fill="#000" />
    <path d="M1 1h14v14H1V1z" fill="#8c6440" />
    {/* Grid detail */}
    <path d="M2 2h12v3H2V2z" fill="#dfb687" />
    <path d="M3 3h2v1H3V3zm4 0h2v1H7V3zm4 0h2v1h-2V3z" fill="#5c4028" />
    {/* Side details */}
    <path d="M2 6h3v4H2V6zm9 0h3v4h-3V6z" fill="#5c4028" />
    <path d="M6 7h4v2H6V7z" fill="#2d1c0c" />
  </svg>
);

const ChestIcon = ({ open = false }) => (
  <svg viewBox="0 0 16 16" className="chest-svg" style={{ imageRendering: 'pixelated' }}>
    {/* Black outline */}
    <path d="M1 1h14v14H1V1z" fill="#000" />
    {/* Base body */}
    <path d="M2 6h12v8H2V6z" fill="#8c5d3a" />
    <path d="M2 7h12v1H2V7zm0 2h12v1H2V9zm0 2h12v1H2v-1z" fill="#6d4324" />
    {/* Bezel details */}
    <path d="M2 6h1v8H2V6zm11 0h1v8h-1V6z" fill="#573318" />
    {/* Lid - open shifts lid up */}
    {open ? (
      <g transform="translate(0, -3) rotate(-15 8 5)">
        <path d="M1 1h14v5H1V1z" fill="#000" />
        <path d="M2 2h12v3H2V2z" fill="#a06c48" />
        <path d="M2 3h12v1H2V3z" fill="#c68e59" />
        <path d="M2 2h1v3H2V2zm11 0h1v3h-1V2z" fill="#6d4324" />
        {/* Latch */}
        <path d="M7 4h2v3H7V4z" fill="#000" />
        <path d="M7 5h2v1H7V5z" fill="#cccccc" />
      </g>
    ) : (
      <g>
        <path d="M1 1h14v5H1V1z" fill="#000" />
        <path d="M2 2h12v3H2V2z" fill="#a06c48" />
        <path d="M2 3h12v1H2V3z" fill="#c68e59" />
        <path d="M2 2h1v3H2V2zm11 0h1v3h-1V2z" fill="#6d4324" />
        {/* Latch */}
        <path d="M7 4h2v3H7V4z" fill="#000" />
        <path d="M7 5h2v2H7V5z" fill="#cccccc" />
        <path d="M7 5h1v1H7V5z" fill="#ffffff" />
      </g>
    )}
  </svg>
);

// Helper component to render icons by name
const SkillIcon = ({ name }) => {
  switch (name) {
    case 'Python': return <PotionIcon />;
    case 'Java': return <SwordIcon size={32} />;
    case 'C': return <CompassIcon />;
    case 'HTML & CSS': return <EmeraldIcon />;
    case 'JavaScript': return <SpyglassIcon />;
    case 'SQL': return <ClockIcon />;
    case 'Pandas': return <BookIcon size={32} />;
    case 'NumPy': return <DiamondIcon />;
    case 'Scikit-learn': return <CraftingTableIcon />;
    case 'Git': return <CompassIcon />;
    case 'GitHub': return <SpyglassIcon />;
    case 'Power BI': return <ClockIcon />;
    case 'VS Code': return <SpyglassIcon />;
    case 'Excel': return <EmeraldIcon />;
    case 'MySQL': return <CraftingTableIcon />;
    default: return <DiamondIcon />;
  }
};

// ==========================================
// AMBIENT XP PARTICLES COMPONENT
// ==========================================

const XpParticles = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Spawn 1 particle every 800ms
    const interval = setInterval(() => {
      const id = Math.random();
      const p = {
        id,
        left: Math.random() * 95, // screen percentage
        size: Math.random() * 8 + 6,
        delay: Math.random() * 2,
        duration: Math.random() * 10 + 10, // 10s to 20s
      };
      setParticles((prev) => [...prev.slice(-25), p]);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="particles-container">
      {particles.map((p) => (
        <div
          key={p.id}
          className="xp-particle"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

// ==========================================
// STATIC DATA DEFINITIONS
// ==========================================

// Skills List mapping
const skillsList = [
  { name: 'Python', cat: 'Machine Learning', rank: 'Expert', desc: 'Core language for ML engineering, scripting & backend development.' },
  { name: 'Java', cat: 'Software Dev', rank: 'Advanced', desc: 'Strong foundation in OOP, structured algorithms & applications.' },
  { name: 'C', cat: 'System Prog', rank: 'Intermediate', desc: 'Low-level execution, memory allocation & basic computations.' },
  { name: 'HTML & CSS', cat: 'Frontend Web', rank: 'Advanced', desc: 'Building responsive layouts & styling pixel layouts.' },
  { name: 'JavaScript', cat: 'Frontend Web', rank: 'Advanced', desc: 'Adding dynamic logic & React components interactions.' },
  { name: 'SQL', cat: 'Databases', rank: 'Expert', desc: 'Relational databases querying, triggers, & schemas design.' },
  { name: 'Pandas', cat: 'Data Analytics', rank: 'Expert', desc: 'Data structures processing, cleaning, aggregations & parsing.' },
  { name: 'NumPy', cat: 'Computation', rank: 'Expert', desc: 'Scientific matrix manipulations, vectors, & math routines.' },
  { name: 'Scikit-learn', cat: 'Machine Learning', rank: 'Expert', desc: 'Supervised/Unsupervised models training, evaluation & metrics.' },
  { name: 'Git', cat: 'Version Control', rank: 'Advanced', desc: 'Code commits tracking, branches merging & version logs.' },
  { name: 'GitHub', cat: 'Collaboration', rank: 'Advanced', desc: 'Remote repositories sync, pull requests reviews & issue tracking.' },
  { name: 'Power BI', cat: 'Visualizations', rank: 'Expert', desc: 'Interactive dashboards creation, business reports & analytics.' },
  { name: 'VS Code', cat: 'Tools & IDEs', rank: 'Advanced', desc: 'Developer workspace configuration, debugging & extensions workflow.' },
  { name: 'Excel', cat: 'Tools & Productivity', rank: 'Advanced', desc: 'Data manipulation formulas, pivot charts & analysis sheets.' },
  { name: 'MySQL', cat: 'Databases', rank: 'Expert', desc: 'Structured database scripting, relational modeling, & optimization.' },
];

// Photos Gallery data
const photoGallery = [
  { id: 'photo1', title: 'Neural Model', src: '/gallery_ai.png', desc: 'Training neural networks and tuning predictive ML models.' },
  { id: 'photo2', title: 'VeriVoyage UI', src: '/gallery_code.png', desc: 'Developing clean interfaces for web security platforms.' },
  { id: 'photo3', title: 'Python Foundation', src: '/gallery_achieve.png', desc: 'Infosys Springboard Python Foundation Certification.' },
  { id: 'photo4', title: 'Vishnu Institute', src: '/gallery_college.png', desc: 'Vishnu Institute of Technology - AI & Data Science B.Tech Hub.' },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

function App() {
  // Navigation states
  const [activeSection, setActiveSection] = useState('about');
  
  // Active skill in inventory stats inspector
  const [activeSkill, setActiveSkill] = useState(skillsList[0]);
  
  // XP & Game levels
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  
  // Lightbox for gallery
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  
  // Custom click crack animation particles
  const [clickParticles, setClickParticles] = useState([]);
  
  // Chest opening toggles
  const [chestOpen, setChestOpen] = useState({ verivoyage: false, netpulse: false });
  
  // Chat log mock
  const [chatLog, setChatLog] = useState([
    { time: '17:50:00', sender: 'System', text: 'Grandisila Kavyakshita joined the server.', type: 'sys' },
    { time: '17:50:02', sender: 'Kavyakshita', text: 'Hello! I am an Aspiring AI Engineer. Scroll to unlock achievements and explore my portfolio!', type: 'player' },
  ]);
  const [chatInput, setChatInput] = useState('');
  
  // Achievement Toast Notification state
  const [toast, setToast] = useState({ show: false, title: '', desc: '' });
  const [unlockedAchievements, setUnlockedAchievements] = useState(new Set());
  
  const observerRefs = {
    about: useRef(null),
    skills: useRef(null),
    gallery: useRef(null),
    projects: useRef(null),
    experience: useRef(null),
    contact: useRef(null),
  };

  // Add a small chime sound optionally using synthesised web audio to mimic retro coin pick
  const playXpSound = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5
      osc.frequency.exponentialRampToValueAtTime(1760, audioCtx.currentTime + 0.15); // A6
      
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.2);
    } catch (e) {
      // Audio context blocked or not supported
    }
  };

  const playLevelUpSound = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'square';
      osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
      osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.2); // G5
      osc.frequency.setValueAtTime(1046.50, audioCtx.currentTime + 0.3); // C6
      
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.5);
    } catch (e) {}
  };

  // Handle XP increments
  const addXp = (amount) => {
    playXpSound();
    setXp((prevXp) => {
      const nextXp = prevXp + amount;
      const needed = level * 100;
      if (nextXp >= needed) {
        setLevel((prevLvl) => {
          const nextLvl = prevLvl + 1;
          triggerToast('Level Up!', `Reached Level ${nextLvl}!`);
          setTimeout(playLevelUpSound, 150);
          return nextLvl;
        });
        return nextXp - needed;
      }
      return nextXp;
    });
  };

  // Trigger achievement toast
  const triggerToast = (title, desc) => {
    setToast({ show: true, title, desc });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 4000);
  };

  // Intersection Observer for scroll tracking
  useEffect(() => {
    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          setActiveSection(id);

          // Trigger achievement unlocks
          if (!unlockedAchievements.has(id)) {
            setUnlockedAchievements((prev) => {
              const updated = new Set(prev);
              updated.add(id);
              return updated;
            });

            // Map achievements titles
            let achTitle = '';
            let achDesc = '';
            switch (id) {
              case 'about':
                achTitle = 'Taking Inventory';
                achDesc = 'Examined Kavyakshita\'s character sheet.';
                break;
              case 'skills':
                achTitle = 'Master Craftsman';
                achDesc = 'Inspected the tools of intelligence.';
                break;
              case 'gallery':
                achTitle = 'Item Framer';
                achDesc = 'Discovered precious gallery frames.';
                break;
              case 'projects':
                achTitle = 'Treasure Hunter';
                achDesc = 'Discovered 2 project chests in the wilderness.';
                break;
              case 'experience':
                achTitle = 'Advancement Unlocked';
                achDesc = 'Traveled the path of achievements.';
                break;
              case 'contact':
                achTitle = 'Establish Connection';
                achDesc = 'Reached the server contact command prompt.';
                break;
              default:
                break;
            }

            if (achTitle) {
              triggerToast(achTitle, achDesc);
              addXp(40);
            }
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      root: null,
      threshold: 0.4,
    });

    Object.values(observerRefs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      observer.disconnect();
    };
  }, [unlockedAchievements, level]);

  // Click block cracking splatter effect
  const handleBgClick = (e) => {
    // Generate 6 small blocky dirt shards
    const idBase = Math.random();
    const shards = Array.from({ length: 6 }).map((_, idx) => {
      const angle = (idx / 6) * Math.PI * 2 + Math.random() * 0.5;
      const speed = Math.random() * 40 + 20;
      const dx = `${Math.cos(angle) * speed}px`;
      const dy = `${Math.sin(angle) * speed}px`;
      return {
        id: `${idBase}-${idx}`,
        x: e.pageX,
        y: e.pageY,
        dx,
        dy,
      };
    });

    setClickParticles((prev) => [...prev.slice(-30), ...shards]);
    setTimeout(() => {
      setClickParticles((prev) => prev.filter((p) => !shards.find((s) => s.id === p.id)));
    }, 400);

    // Give 2 XP just for clicking blocks!
    addXp(2);
  };

  // Nav Hotbar Slots config
  const navSlots = [
    { id: 'about', label: 'About', icon: <BookIcon size={24} /> },
    { id: 'skills', label: 'Skills', icon: <PickaxeIcon size={24} /> },
    { id: 'gallery', label: 'Gallery', icon: <ItemFrameIcon size={24} /> },
    { id: 'projects', label: 'Projects', icon: <SwordIcon size={24} /> },
    { id: 'experience', label: 'Timeline', icon: <TrophyIcon size={24} /> },
    { id: 'contact', label: 'Contact', icon: <SignpostIcon size={24} /> },
  ];



  // Contact chat send message
  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const userMsg = { time, sender: 'Guest', text: chatInput, type: 'guest' };
    const sysReply = {
      time,
      sender: 'Kavyakshita',
      text: 'Message received! Transmitting redstone signal. I will get in touch with you at kavyakshitag@gmail.com shortly.',
      type: 'player',
    };

    setChatLog((prev) => [...prev, userMsg]);
    setChatInput('');
    addXp(30);

    setTimeout(() => {
      setChatLog((prev) => [...prev, sysReply]);
      // Trigger a direct mail client fallback
      window.location.href = `mailto:kavyakshitag@gmail.com?subject=Contact from Minecraft Portfolio&body=${encodeURIComponent(chatInput)}`;
    }, 1000);
  };

  return (
    <div onClick={handleBgClick} style={{ position: 'relative', overflow: 'hidden' }}>
      
      {/* 1. Ambient XP Particles layer */}
      <XpParticles />

      {/* Spatially splattered dirt particles on clicks */}
      {clickParticles.map((p) => (
        <div
          key={p.id}
          className="break-particle"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            '--dx': p.dx,
            '--dy': p.dy,
          }}
        />
      ))}

      {/* 2. Achievement Scroll popup */}
      <div className={`achievement-toast ${toast.show ? 'show' : ''}`}>
        <div className="achievement-icon">
          <EmeraldIcon />
        </div>
        <div className="achievement-text">
          <div className="achievement-toast-header">Advancement Made!</div>
          <div className="achievement-toast-title">{toast.title}</div>
          <div className="advancement-toast-desc">{toast.desc}</div>
        </div>
      </div>

      {/* 3. Sticky Inventory Hotbar Nav */}
      <header style={{ position: 'fixed', top: '15px', left: '50%', transform: 'translateX(-50%)', zIndex: 1000 }}>
        <div className="hotbar-container">
          {navSlots.map((slot, index) => (
            <a
              key={slot.id}
              href={`#${slot.id}`}
              className={`hotbar-slot ${activeSection === slot.id ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                addXp(10);
              }}
            >
              {slot.icon}
              <div className="hotbar-tooltip">
                Slot {index + 1}: {slot.label}
              </div>
            </a>
          ))}
        </div>
        
        {/* Interactive XP bar at bottom of the hotbar */}
        <div style={{ marginTop: '8px', padding: '0 4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ flex: 1, height: '8px', border: '2px solid #000', backgroundColor: '#333', position: 'relative' }}>
            <div
              style={{
                height: '100%',
                backgroundColor: 'var(--color-xp-orb)',
                width: `${xp}%`,
                transition: 'width 0.3s ease',
              }}
            />
          </div>
          <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '12px', color: 'var(--color-text-green)', textShadow: '2px 2px #000' }}>
            LVL {level}
          </span>
        </div>
      </header>

      {/* 4. HERO SECTION - Minecraft Title Screen */}
      <section className="bg-sky-world" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '100px 20px 20px 20px' }}>
        
        {/* Pixel clouds floating across */}
        <div style={{ position: 'absolute', top: '15%', width: '100%', pointerEvents: 'none', height: '100px', overflow: 'hidden' }}>
          <marquee scrollamount="2" behavior="scroll" direction="right">
            <svg viewBox="0 0 32 16" width="128" height="64" style={{ opacity: 0.7, imageRendering: 'pixelated' }}>
              <path d="M4 8h24v4H4V8zm4-4h16v8H8V4zm4-2h8v12h-8V2z" fill="#fff" />
            </svg>
          </marquee>
        </div>

        {/* Title Logo (Double Text-Shadow for 3D Blocky effect) */}
        <div style={{ position: 'relative', margin: '20px 0' }}>
          <h1
            style={{
              fontSize: 'min(7vw, 4.5rem)',
              color: '#d6d6d6',
              textShadow: '0 4px 0 #8b8b8b, 0 8px 0 #5c5c5c, 0 12px 0 #3a3a3a, 6px 12px 10px rgba(0,0,0,0.8)',
              letterSpacing: '3px',
              lineHeight: 1.1,
            }}
          >
            GRANDISILA<br />KAVYAKSHITA
          </h1>

          {/* Angled flashing Splash Text */}
          <div
            style={{
              position: 'absolute',
              right: '-20px',
              bottom: '-30px',
              transform: 'rotate(-15deg)',
              color: 'var(--color-text-yellow)',
              fontFamily: 'var(--font-pixel)',
              fontSize: 'min(3vw, 1.25rem)',
              textShadow: '2px 2px 0px #000000',
              animation: 'splashPulse 0.5s infinite alternate',
              pointerEvents: 'none',
              zIndex: 5,
            }}
          >
            100% Machine Learning!
          </div>
        </div>

        <h2 style={{ fontSize: '1.5rem', margin: '40px 0 20px 0', textShadow: '2px 2px 0px #000' }}>
          Aspiring AI Engineer & ML Enthusiast
        </h2>
        
        <p style={{ maxWidth: '650px', marginBottom: '40px', fontSize: '1.25rem', color: '#eaeaea', textShadow: '2px 2px 0px #000' }}>
          Building intelligent algorithms, regression frameworks, and deep learning analytics to construct the digital blocks of tomorrow.
        </p>

        {/* Play/Press Start button */}
        <a
          href="#about"
          className="mc-btn mc-btn-diamond"
          style={{ fontSize: '18px', padding: '16px 36px' }}
          onClick={(e) => {
            e.stopPropagation();
            addXp(15);
          }}
        >
          Press Start Game
        </a>

        {/* CSS Keyframe definition for splash text pulsing */}
        <style>{`
          @keyframes splashPulse {
            0% { transform: rotate(-15deg) scale(0.95); }
            100% { transform: rotate(-15deg) scale(1.1); }
          }
        `}</style>
      </section>

      {/* 5. ABOUT ME SECTION - Book & Quill */}
      <section id="about" ref={observerRefs.about} className="bg-dirt layout-section">
        <div className="layout-container">
          <h2 className="layout-section-title">Character Sheet</h2>

          {/* Profile Picture (1/3 size of about section) */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
            <div style={{
              width: '260px',
              border: '8px solid #372517',
              outline: '4px solid #000',
              backgroundColor: '#5d3d28',
              padding: '8px',
              boxShadow: '0 8px 20px rgba(0,0,0,0.6)',
              position: 'relative',
              transition: 'transform 0.2s ease',
            }}
            onMouseEnter={() => addXp(5)}
            >
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                border: '4px solid #a67649', pointerEvents: 'none'
              }} />
              <img 
                src="/profile.jpg" 
                alt="Grandisila Kavyakshita" 
                style={{ 
                  width: '100%', 
                  display: 'block', 
                  border: '4px solid #000',
                }} 
              />
            </div>
          </div>
          
          <div className="book-container">
            <div className="book-ribbon" />
            <div className="book-page-split">
              {/* Left Page */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 className="book-title">Character Bio</h3>
                  <div className="book-text">
                    I am an Aspiring AI Engineer and Machine Learning enthusiast with a strong foundation in programming, data analytics, and machine learning models.
                    <br /><br />
                    Currently pursuing a B.Tech in Artificial Intelligence & Data Science.
                  </div>
                </div>
                <div className="book-page-number">page 1</div>
              </div>

              {/* Right Page */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 className="book-title">Stats & Attributes</h3>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)', fontSize: '22px' }}>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                        <td style={{ fontWeight: 'bold', padding: '6px 0' }}>Class:</td>
                        <td style={{ textAlign: 'right', color: '#2d6a4f' }}>AI Architect</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                        <td style={{ fontWeight: 'bold', padding: '6px 0' }}>Base:</td>
                        <td style={{ textAlign: 'right' }}>Andhra Pradesh, IN</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                        <td style={{ fontWeight: 'bold', padding: '6px 0' }}>Academic GPA:</td>
                        <td style={{ textAlign: 'right', color: '#b27a00' }}>9.08 CGPA</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                        <td style={{ fontWeight: 'bold', padding: '6px 0' }}>Level:</td>
                        <td style={{ textAlign: 'right' }}>Vanguard Intern</td>
                      </tr>
                    </tbody>
                  </table>
                  <div style={{ marginTop: '20px', fontSize: '20px', fontStyle: 'italic', color: '#666' }}>
                    "Constantly updating parameters, pruning useless nodes, and expanding intelligence matrices."
                  </div>
                </div>
                <div className="book-page-number">page 2</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SKILLS SECTION - Inventory Chest */}
      <section id="skills" ref={observerRefs.skills} className="bg-stone layout-section">
        <div className="layout-container">
          <h2 className="layout-section-title">Equipment Inventory</h2>
          
          <div className="mc-panel" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '18px', color: '#373737', textShadow: 'none', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PickaxeIcon size={24} /> Survival Inventory & Stats
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
              
              {/* Left Column: Grid */}
              <div>
                <div className="inventory-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)', width: '100%' }}>
                  {skillsList.map((skill, index) => (
                    <div
                      key={index}
                      className="inventory-slot"
                      onMouseEnter={() => {
                        setActiveSkill(skill);
                        addXp(2);
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveSkill(skill);
                        addXp(10);
                      }}
                      style={{
                        cursor: 'pointer',
                        outline: activeSkill.name === skill.name ? '4px solid #ffffff' : 'none',
                        zIndex: activeSkill.name === skill.name ? 5 : 1
                      }}
                    >
                      <SkillIcon name={skill.name} />
                    </div>
                  ))}
                  
                  {/* Fill remaining inventory slots to round to 5x4 grid = 20 slots, we have 15 skills, so 5 empty slots */}
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <div key={`empty-${idx}`} className="inventory-slot" style={{ opacity: 0.4 }}>
                      <div style={{ width: '32px', height: '32px' }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Stats Inspector (Keeps detailed stats side-by-side with no overlaps) */}
              <div className="mc-slot-inset" style={{ display: 'flex', flexDirection: 'column', gap: '15px', minHeight: '220px', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #000', flexShrink: 0 }}>
                    <SkillIcon name={activeSkill.name} />
                  </div>
                  <div>
                    <h4 style={{ margin: 0, color: 'var(--color-diamond)', fontFamily: 'var(--font-pixel)', fontSize: '15px', textShadow: 'none' }}>
                      {activeSkill.name}
                    </h4>
                    <div style={{ fontSize: '18px', color: 'var(--color-text-yellow)' }}>
                      Category: {activeSkill.cat}
                    </div>
                  </div>
                </div>

                <div style={{ borderTop: '2px dashed #555', paddingTop: '10px' }}>
                  <div style={{ fontSize: '20px', color: '#eaeaea', marginBottom: '8px', lineHeight: '1.4' }}>
                    {activeSkill.desc}
                  </div>
                  <div style={{ fontSize: '18px', color: 'var(--color-text-green)', fontWeight: 'bold' }}>
                    Skill Rank: {activeSkill.rank}
                  </div>
                </div>
              </div>
              
            </div>

            {/* Hotbar summary beneath */}
            <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#8b8b8b', border: '4px solid #373737', borderTopColor: '#555', borderLeftColor: '#55', display: 'flex', gap: '10px', alignItems: 'center' }}>
              <div style={{ width: '16px', height: '16px', backgroundColor: 'var(--color-emerald)', border: '2px solid #000' }} />
              <div style={{ fontSize: '18px', color: '#111', fontFamily: 'var(--font-body)', fontWeight: 'bold' }}>
                Tip: Hover over items in slots to view detailed attributes and attributes tooltip log.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. PHOTO GALLERY SECTION - Item Frames */}
      <section id="gallery" ref={observerRefs.gallery} className="bg-dirt layout-section">
        <div className="layout-container">
          <h2 className="layout-section-title">Precious Artifacts</h2>
          <p style={{ textAlign: 'center', marginBottom: '40px', color: 'var(--color-text-yellow)', textShadow: '2px 2px 0px #000' }}>
            Photos and milestones housed in enchanted item frames
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', justifyItems: 'center' }}>
            {photoGallery.map((photo) => (
              <div
                key={photo.id}
                className="item-frame item-frame-glow"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPhoto(photo);
                  addXp(15);
                }}
              >
                <img src={photo.src} alt={photo.title} className="item-frame-image" />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: 'rgba(0,0,0,0.85)',
                    padding: '2px 8px',
                    fontFamily: 'var(--font-pixel)',
                    fontSize: '10px',
                    color: '#fff',
                    whiteSpace: 'nowrap',
                    border: '1.5px solid #000',
                  }}
                >
                  {photo.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PROJECTS SECTION - Chest Cards */}
      <section id="projects" ref={observerRefs.projects} className="bg-stone layout-section">
        <div className="layout-container">
          <h2 className="layout-section-title">Discovered Vaults</h2>
          <p style={{ textAlign: 'center', marginBottom: '40px', color: 'var(--color-text-gray)', textShadow: '2px 2px #000' }}>
            Hover or click chests to unlock project information scrolls
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
            {/* Project Chest 1 */}
            <div
              className="chest-card"
              onMouseEnter={() => setChestOpen((prev) => ({ ...prev, verivoyage: true }))}
              onMouseLeave={() => setChestOpen((prev) => ({ ...prev, verivoyage: false }))}
              onClick={(e) => {
                e.stopPropagation();
                addXp(20);
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
                <ChestIcon open={chestOpen.verivoyage} />
                <div>
                  <h3 style={{ margin: 0, color: 'var(--color-text-dark)', textShadow: 'none' }}>VeriVoyage</h3>
                  <div style={{ fontSize: '18px', color: '#6d4c41', fontFamily: 'var(--font-pixel)', fontSize: '10px' }}>
                    Trusted Platform
                  </div>
                </div>
              </div>

              {/* Opened chest scroll detail */}
              <div className="mc-slot-inset">
                <h4 style={{ color: 'var(--color-gold)', fontSize: '16px', marginBottom: '8px' }}>
                  Anti-Scam Travel Portal
                </h4>
                <p style={{ fontSize: '20px', color: '#eaeaea', marginBottom: '16px' }}>
                  Built a web platform helping students avoid fraudulent education consultancy agencies. Integrated Kaggle datasets for comparing travel parameters, expense ratios, and academic placements.
                </p>
                <div style={{ fontSize: '18px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ color: 'var(--color-diamond)' }}>Tech:</span>
                  {['React.js', 'Node.js', 'Python', 'Pandas', 'NumPy', 'Power BI'].map((tech) => (
                    <span key={tech} style={{ padding: '2px 6px', backgroundColor: '#333', border: '1px solid #555' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Chest 2 */}
            <div
              className="chest-card"
              onMouseEnter={() => setChestOpen((prev) => ({ ...prev, netpulse: true }))}
              onMouseLeave={() => setChestOpen((prev) => ({ ...prev, netpulse: false }))}
              onClick={(e) => {
                e.stopPropagation();
                addXp(20);
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
                <ChestIcon open={chestOpen.netpulse} />
                <div>
                  <h3 style={{ margin: 0, color: 'var(--color-text-dark)', textShadow: 'none' }}>NetPulse AI</h3>
                  <div style={{ fontSize: '18px', color: '#6d4c41', fontFamily: 'var(--font-pixel)', fontSize: '10px' }}>
                    Network Forecaster
                  </div>
                </div>
              </div>

              {/* Opened chest scroll detail */}
              <div className="mc-slot-inset">
                <h4 style={{ color: 'var(--color-gold)', fontSize: '16px', marginBottom: '8px' }}>
                  Congestion Prediction Platform
                </h4>
                <p style={{ fontSize: '20px', color: '#eaeaea', marginBottom: '16px' }}>
                  Built a machine learning platform to predict network bandwidth congestion and packet latency spikes. Executed data preprocessing and exploratory feature engineering. Integrated Scikit-learn algorithms with Flask dashboard.
                </p>
                <div style={{ fontSize: '18px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ color: 'var(--color-diamond)' }}>Tech:</span>
                  {['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Flask', 'HTML/CSS/JS'].map((tech) => (
                    <span key={tech} style={{ padding: '2px 6px', backgroundColor: '#333', border: '1px solid #555' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. EXPERIENCE SECTION - Advancement Achievement Tree */}
      <section id="experience" ref={observerRefs.experience} className="bg-dirt layout-section">
        <div className="layout-container">
          <h2 className="layout-section-title">Advancement Progress</h2>
          <p style={{ textAlign: 'center', marginBottom: '40px', color: 'var(--color-text-yellow)', textShadow: '2px 2px #000' }}>
            Achievements logged on the path of progression
          </p>

          <div className="advancement-tree">
            {/* Visual Connecting lines */}
            <div className="advancement-line" style={{ top: '92px', left: '100px', width: '200px', height: '4px' }} />
            <div className="advancement-line" style={{ top: '92px', left: '340px', width: '200px', height: '4px' }} />
            <div className="advancement-line" style={{ top: '92px', left: '580px', width: '200px', height: '4px' }} />
            <div className="advancement-line" style={{ top: '92px', left: '820px', width: '200px', height: '4px' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 10 }}>
              
              {/* Achievement 1: SSC */}
              <div className="advancement-node advancement-node-square completed" onMouseEnter={() => addXp(5)}>
                <BookIcon size={24} />
                <div className="advancement-tooltip">
                  <div className="mc-tooltip-title">Advancement: Taking Inventory</div>
                  <div style={{ color: 'var(--color-text-light)', fontSize: '18px' }}>
                    Sri Vivekananda Vidya Peetam
                  </div>
                  <div style={{ color: 'var(--color-text-gray)', fontSize: '16px' }}>
                    Completed SSC (10th) | Grade: 96.33% (2022)
                  </div>
                  <div style={{ color: 'var(--color-text-green)', fontSize: '14px', marginTop: '4px' }}>
                    Type: Normal Milestone
                  </div>
                </div>
              </div>

              {/* Achievement 2: Intermediate */}
              <div className="advancement-node advancement-node-square completed" onMouseEnter={() => addXp(5)}>
                <SignpostIcon size={24} />
                <div className="advancement-tooltip">
                  <div className="mc-tooltip-title">Advancement: Getting Wood</div>
                  <div style={{ color: 'var(--color-text-light)', fontSize: '18px' }}>
                    Narayana Junior College
                  </div>
                  <div style={{ color: 'var(--color-text-gray)', fontSize: '16px' }}>
                    Completed Intermediate (12th) | Grade: 93.2% (2024)
                  </div>
                  <div style={{ color: 'var(--color-text-green)', fontSize: '14px', marginTop: '4px' }}>
                    Type: Normal Milestone
                  </div>
                </div>
              </div>

              {/* Achievement 3: B.Tech */}
              <div className="advancement-node advancement-node-diamond completed" onMouseEnter={() => addXp(5)}>
                <CraftingTableIcon />
                <div className="advancement-tooltip">
                  <div className="mc-tooltip-title" style={{ color: 'var(--color-diamond)' }}>
                    Challenge: Upgrade Gear
                  </div>
                  <div style={{ color: 'var(--color-text-light)', fontSize: '18px' }}>
                    Vishnu Institute of Tech
                  </div>
                  <div style={{ color: 'var(--color-text-gray)', fontSize: '16px' }}>
                    B.Tech AI & Data Science (2024-2028) | CGPA: 9.08
                  </div>
                  <div style={{ color: 'var(--color-diamond)', fontSize: '14px', marginTop: '4px' }}>
                    Type: Challenge Milestone
                  </div>
                </div>
              </div>

              {/* Achievement 4: Infosys Springboard */}
              <div className="advancement-node advancement-node-target completed" onMouseEnter={() => addXp(5)}>
                <EmeraldIcon />
                <div className="advancement-tooltip">
                  <div className="mc-tooltip-title" style={{ color: 'var(--color-gold)' }}>
                    Goal: Python Certified
                  </div>
                  <div style={{ color: 'var(--color-text-light)', fontSize: '18px' }}>
                    Infosys Springboard
                  </div>
                  <div style={{ color: 'var(--color-text-gray)', fontSize: '16px' }}>
                    Python Foundation Certificate (Mar 2025)
                  </div>
                  <div style={{ color: 'var(--color-gold)', fontSize: '14px', marginTop: '4px' }}>
                    Type: Goal Achievement
                  </div>
                </div>
              </div>

              {/* Achievement 5: Kaggle */}
              <div className="advancement-node advancement-node-target completed" onMouseEnter={() => addXp(5)}>
                <DiamondIcon />
                <div className="advancement-tooltip">
                  <div className="mc-tooltip-title" style={{ color: 'var(--color-gold)' }}>
                    Goal: ML Competency
                  </div>
                  <div style={{ color: 'var(--color-text-light)', fontSize: '18px' }}>
                    Kaggle Certification
                  </div>
                  <div style={{ color: 'var(--color-text-gray)', fontSize: '16px' }}>
                    Python Certificate from Kaggle
                  </div>
                  <div style={{ color: 'var(--color-gold)', fontSize: '14px', marginTop: '4px' }}>
                    Type: Goal Achievement
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 10. CONTACT SECTION - Chat Console Box */}
      <section id="contact" ref={observerRefs.contact} className="bg-stone layout-section">
        <div className="layout-container" style={{ maxWidth: '750px' }}>
          <h2 className="layout-section-title">Chat Terminal</h2>
          
          <div className="mc-panel">
            {/* Header info */}
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#555', fontFamily: 'var(--font-pixel)', fontSize: '12px', borderBottom: '2px solid #999', paddingBottom: '10px', marginBottom: '15px' }}>
              <span>Server: Grandisila Kavyakshita</span>
              <span>Online players: 2/100</span>
            </div>

            {/* Chat Messages Panel */}
            <div style={{ minHeight: '220px', maxHeight: '350px', overflowY: 'auto', backgroundColor: 'rgba(0,0,0,0.85)', padding: '15px', border: '4px solid #000', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {chatLog.map((log, index) => (
                <div key={index} style={{ fontSize: '20px', fontFamily: 'var(--font-body)' }}>
                  <span style={{ color: 'var(--color-text-gray)', marginRight: '6px' }}>[{log.time}]</span>
                  {log.type === 'sys' ? (
                    <span style={{ color: 'var(--color-text-yellow)' }}>{log.text}</span>
                  ) : log.type === 'player' ? (
                    <span>
                      <span style={{ color: 'var(--color-text-green)', fontWeight: 'bold' }}>&lt;{log.sender}&gt; </span>
                      <span style={{ color: '#fff' }}>{log.text}</span>
                    </span>
                  ) : (
                    <span>
                      <span style={{ color: 'var(--color-text-aqua)', fontWeight: 'bold' }}>&lt;{log.sender}&gt; </span>
                      <span style={{ color: '#fff' }}>{log.text}</span>
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Chat Input form */}
            <form onSubmit={handleChatSubmit} style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type messages command /msg or email body..."
                style={{
                  flex: 1,
                  backgroundColor: '#333',
                  border: '4px solid #000',
                  color: '#fff',
                  padding: '12px 16px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '22px',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                className="mc-btn mc-btn-redstone"
                onClick={(e) => e.stopPropagation()}
              >
                Send
              </button>
            </form>

            {/* Extra direct links */}
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '15px' }}>
              <a
                href="mailto:kavyakshitag@gmail.com"
                className="mc-btn mc-btn-diamond"
                style={{ flex: 1, minWidth: '260px', fontSize: '12px' }}
                onClick={(e) => e.stopPropagation()}
              >
                Email: kavyakshitag@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/kavyakshita-grandisila-893529369"
                target="_blank"
                rel="noreferrer"
                className="mc-btn mc-btn-diamond"
                style={{ flex: 1, minWidth: '260px', fontSize: '12px' }}
                onClick={(e) => e.stopPropagation()}
              >
                LinkedIn: kavyakshita-grandisila-893529369
              </a>
            </div>
            
            <div style={{ textAlign: 'center', marginTop: '15px', color: '#5a5a5a', fontFamily: 'var(--font-pixel)', fontSize: '10px' }}>
              Location Coordinate: Markapur, Andhra Pradesh, IN
            </div>

          </div>
        </div>
      </section>

      {/* 11. FOOTER - Silhouette signing off */}
      <footer className="bg-dirt" style={{ borderTop: '8px solid #000', padding: '60px 20px', textAlign: 'center', position: 'relative' }}>
        
        {/* SVG Kavyakshita Character waving */}
        <div style={{ margin: '0 auto 20px auto', width: '64px', height: '128px' }}>
          <svg viewBox="0 0 8 16" width="64" height="128" style={{ imageRendering: 'pixelated' }}>
            {/* Long Black Hair (Back Layer) */}
            <rect x="1.5" y="3.5" width="5" height="5.5" fill="#0c0c0c" />
            
            {/* Head (Skin) */}
            <rect x="2" y="0.5" width="4" height="4" fill="#e5ad82" />
            
            {/* Hair Front/Sides overlay */}
            <rect x="2" y="0.5" width="4" height="1" fill="#000000" />
            <rect x="2" y="1.5" width="1" height="2" fill="#000000" />
            <rect x="5" y="1.5" width="1" height="2" fill="#000000" />
            
            {/* Eyes (Dark Brown) */}
            <rect x="3" y="2" width="1" height="1" fill="#4a2e1b" />
            <rect x="4.5" y="2" width="1" height="1" fill="#4a2e1b" />
            
            {/* Mouth (Soft pink) */}
            <rect x="3.5" y="3.2" width="1" height="0.5" fill="#e07b7b" />
            
            {/* Body (Black Dress) */}
            <rect x="2" y="4.5" width="4" height="6.5" fill="#181818" />
            {/* Necklace detailing */}
            <rect x="3.5" y="5" width="1" height="1" fill="#fdb813" />
            
            {/* Legs (Skin tone) */}
            <rect x="2.2" y="11" width="1.3" height="3.5" fill="#e5ad82" />
            <rect x="4.5" y="11" width="1.3" height="3.5" fill="#e5ad82" />
            
            {/* Shoes */}
            <rect x="2.2" y="14.5" width="1.3" height="1.5" fill="#111111" />
            <rect x="4.5" y="14.5" width="1.3" height="1.5" fill="#111111" />
            
            {/* Left Arm waving */}
            <g>
              <rect x="0.5" y="4.5" width="1.5" height="6" fill="#e5ad82" />
              <rect x="0.5" y="4.5" width="1.5" height="2" fill="#181818" />
            </g>
            
            {/* Right Arm waving animated */}
            <g style={{ animation: 'waveArm 1.5s ease-in-out infinite alternate', transformOrigin: '5.5px 5px' }}>
              <rect x="6" y="4.5" width="1.5" height="6" fill="#e5ad82" />
              <rect x="6" y="4.5" width="1.5" height="2" fill="#181818" />
            </g>
          </svg>
        </div>

        <p style={{ fontFamily: 'var(--font-pixel)', fontSize: '11px', color: 'var(--color-text-yellow)', textShadow: '2px 2px 0px #000', marginBottom: '10px' }}>
          Crafted by Grandisila Kavyakshita
        </p>


        {/* CSS waving animation */}
        <style>{`
          @keyframes waveArm {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(-130deg); }
          }
        `}</style>
      </footer>

      {/* 12. LIGHTBOX DIALOG OVERLAY */}
      {selectedPhoto && (
        <div className="mc-lightbox" onClick={() => setSelectedPhoto(null)}>
          <div className="mc-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="mc-lightbox-close" onClick={() => setSelectedPhoto(null)}>X</div>
            <h3 style={{ color: 'var(--color-text-dark)', textShadow: 'none', marginBottom: '15px' }}>
              {selectedPhoto.title}
            </h3>
            <img src={selectedPhoto.src} alt={selectedPhoto.title} className="mc-lightbox-image" />
            <div className="mc-slot-inset">
              <p style={{ fontSize: '22px', color: '#fff', margin: 0 }}>
                {selectedPhoto.desc}
              </p>
            </div>
            <div style={{ marginTop: '20px', textAlign: 'right' }}>
              <button
                className="mc-btn mc-btn-diamond"
                onClick={() => setSelectedPhoto(null)}
              >
                Close Frame
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
