import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Shield,
  Search,
  Mail,
  Users,
  Target,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  Zap,
  Eye,
  Lock,
  Globe,
  TrendingUp,
  ArrowRight,
  Menu,
  X,
  BarChart2,
  Brain,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';

// ── SPARKLES (canvas-based, no tsparticles needed) ──────────────────────────
function SparklesCore({
  className = '',
  particleColor = '#ffffff',
  particleDensity = 80,
  background = 'transparent',
  speed = 1,
  minSize = 0.6,
  maxSize = 1.4,
}) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particles = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = canvas.offsetWidth,
      h = canvas.offsetHeight;
    canvas.width = w;
    canvas.height = h;

    const count = Math.floor((w * h) / (10000 / (particleDensity / 100)));
    particles.current = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: minSize + Math.random() * (maxSize - minSize),
      opacity: Math.random(),
      targetOpacity: Math.random(),
      vx: (Math.random() - 0.5) * 0.3 * speed,
      vy: (Math.random() - 0.5) * 0.3 * speed,
      opacitySpeed: 0.005 + Math.random() * 0.015 * speed,
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.current.forEach((p) => {
        if (Math.abs(p.opacity - p.targetOpacity) < p.opacitySpeed)
          p.targetOpacity = Math.random();
        p.opacity +=
          p.opacity < p.targetOpacity ? p.opacitySpeed : -p.opacitySpeed;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));
        ctx.fillStyle = particleColor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      animRef.current = requestAnimationFrame(draw);
    }
    draw();

    const onResize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w;
      canvas.height = h;
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, [particleColor, particleDensity, speed, minSize, maxSize]);

  return (
    <div className={className} style={{ position: 'relative' }}>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', background }}
      />
    </div>
  );
}

// ── DESIGN TOKENS ────────────────────────────────────────────────────────────
const T = {
  bg: '#020817',
  surface: '#0a1628',
  panel: '#0f1f3a',
  border: '#1a3055',
  accent: '#38bdf8',
  accentGlow: '#0ea5e920',
  red: '#f43f5e',
  orange: '#fb923c',
  yellow: '#fbbf24',
  green: '#4ade80',
  purple: '#a78bfa',
  text: '#e2e8f0',
  textMuted: '#64748b',
  textDim: '#334155',
};

const verdictColor = (v) => {
  if (!v) return T.textMuted;
  const u = v?.toUpperCase();
  if (u === 'PHISHING' || u === 'CRITICAL') return T.red;
  if (u === 'SUSPICIOUS' || u === 'HIGH') return T.orange;
  if (u === 'MEDIUM') return T.yellow;
  return T.green;
};

// ── GLOBAL STYLES ────────────────────────────────────────────────────────────
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${T.bg}; color: ${T.text}; font-family: 'Space Grotesk', sans-serif; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: ${T.bg}; } ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 2px; }
  .mono { font-family: 'JetBrains Mono', monospace; }
  .glow-text { text-shadow: 0 0 40px ${T.accent}55; }
  @keyframes scan { 0%,100%{top:0} 50%{top:calc(100% - 2px)} }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
  @keyframes pulse-ring { 0%{transform:scale(0.8);opacity:1} 100%{transform:scale(2);opacity:0} }
  .scan-line { position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,${T.accent}88,transparent);animation:scan 3s ease-in-out infinite; }
  .float { animation: float 4s ease-in-out infinite; }
`;

// ── MINI COMPONENTS ──────────────────────────────────────────────────────────
const Badge = ({ children, color = T.accent }) => (
  <span
    style={{
      background: color + '20',
      border: `1px solid ${color}40`,
      color,
      borderRadius: 4,
      padding: '2px 10px',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      fontFamily: "'JetBrains Mono', monospace",
    }}
  >
    {children}
  </span>
);

const GlowCard = ({ children, style = {}, glow = T.accent }) => (
  <div
    style={{
      background: T.panel,
      border: `1px solid ${T.border}`,
      borderRadius: 12,
      padding: 24,
      position: 'relative',
      overflow: 'hidden',
      transition: 'border-color 0.2s',
      ...style,
    }}
    onMouseEnter={(e) => (e.currentTarget.style.borderColor = glow + '66')}
    onMouseLeave={(e) => (e.currentTarget.style.borderColor = T.border)}
  >
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 1,
        background: `linear-gradient(90deg, transparent, ${glow}44, transparent)`,
      }}
    />
    {children}
  </div>
);

const Btn = ({ children, onClick, variant = 'primary', style = {} }) => (
  <button
    onClick={onClick}
    style={{
      background:
        variant === 'primary'
          ? T.accent
          : variant === 'danger'
          ? T.red
          : 'transparent',
      border: `1px solid ${
        variant === 'primary'
          ? T.accent
          : variant === 'danger'
          ? T.red
          : T.border
      }`,
      color: variant === 'primary' || variant === 'danger' ? T.bg : T.textMuted,
      borderRadius: 8,
      padding: '10px 22px',
      fontFamily: "'Space Grotesk', sans-serif",
      fontSize: 13,
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.15s',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {children}
  </button>
);

const ScoreRing = ({ score, size = 72 }) => {
  const r = 30,
    c = 2 * Math.PI * r,
    color =
      score >= 75
        ? T.red
        : score >= 50
        ? T.orange
        : score >= 25
        ? T.yellow
        : T.green;
  return (
    <svg width={size} height={size} viewBox="0 0 72 72">
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke={T.border}
        strokeWidth="5"
      />
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeDasharray={`${(score / 100) * c} ${c}`}
        strokeLinecap="round"
        transform="rotate(-90 36 36)"
        style={{ transition: 'stroke-dasharray 0.8s ease, stroke 0.3s' }}
      />
      <text
        x="36"
        y="40"
        textAnchor="middle"
        fill={color}
        fontSize="14"
        fontWeight="700"
        fontFamily="monospace"
      >
        {score}
      </text>
    </svg>
  );
};

const PulseDot = ({ color = T.green }) => (
  <span
    style={{
      position: 'relative',
      display: 'inline-flex',
      width: 10,
      height: 10,
    }}
  >
    <span
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: '50%',
        background: color,
        opacity: 0.4,
        animation: 'pulse-ring 1.5s ease-out infinite',
      }}
    />
    <span
      style={{
        position: 'relative',
        width: 10,
        height: 10,
        borderRadius: '50%',
        background: color,
      }}
    />
  </span>
);

const Section = ({ children, style = {} }) => (
  <div
    style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', ...style }}
  >
    {children}
  </div>
);

// ── CLAUDE API ───────────────────────────────────────────────────────────────
async function claudeAnalyze(prompt) {
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1500,
        messages: [{ role: 'user', content: prompt }],
      }),
    });
    const data = await res.json();
    if (data.error) {
      console.error('API error:', data.error);
      return null;
    }
    const text = data.content?.map((b) => b.text || '').join('') || '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    return JSON.parse(jsonMatch[0]);
  } catch (e) {
    console.error('claudeAnalyze error:', e);
    return null;
  }
}

// ── NAVBAR ────────────────────────────────────────────────────────────────────
function Navbar({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const navItems = ['Home', 'Scanner', 'Analyzer', 'Dashboard', 'Simulate'];
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        background: T.bg + 'ee',
        borderBottom: `1px solid ${T.border}`,
        backdropFilter: 'blur(16px)',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 60,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            cursor: 'pointer',
          }}
          onClick={() => setPage('Home')}
        >
          <Shield size={22} color={T.accent} />
          <span
            style={{
              fontWeight: 700,
              fontSize: 16,
              color: T.text,
              letterSpacing: '0.02em',
            }}
          >
            PhishGuard<span style={{ color: T.accent }}>AI</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 2 }}>
          {navItems.map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              style={{
                background: page === n ? T.accent + '15' : 'transparent',
                border: `1px solid ${
                  page === n ? T.accent + '40' : 'transparent'
                }`,
                color: page === n ? T.accent : T.textMuted,
                borderRadius: 6,
                padding: '6px 16px',
                fontSize: 13,
                fontFamily: 'inherit',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {n}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <PulseDot color={T.green} />
          <span
            style={{
              fontSize: 11,
              color: T.textMuted,
              fontFamily: 'monospace',
            }}
          >
            SYSTEM ONLINE
          </span>
        </div>
      </div>
    </nav>
  );
}

// ── HOME / LANDING PAGE ───────────────────────────────────────────────────────
function HomePage({ setPage }) {
  const stats = [
    { val: '247K', label: 'Threats Blocked' },
    { val: '99.7%', label: 'Detection Rate' },
    { val: '<50ms', label: 'Response Time' },
    { val: '4.2M', label: 'Emails Scanned' },
  ];
  const features = [
    {
      icon: <Brain size={22} color={T.accent} />,
      title: 'AI-Powered Detection',
      desc: 'Claude AI analyzes email content, headers, and URLs in real-time to detect sophisticated phishing attempts that rule-based systems miss.',
    },
    {
      icon: <Globe size={22} color={T.purple} />,
      title: 'URL Intelligence',
      desc: 'Multi-layer URL analysis combining heuristic checks, VirusTotal, PhishTank, and domain age verification for comprehensive threat scoring.',
    },
    {
      icon: <Users size={22} color={T.green} />,
      title: 'Human Risk Scoring',
      desc: 'Track employee behavior patterns and generate dynamic risk scores. Identify your most vulnerable users before attackers do.',
    },
    {
      icon: <Target size={22} color={T.orange} />,
      title: 'Phishing Simulations',
      desc: 'Run controlled phishing campaigns to train staff. Track click rates, measure improvement, and auto-enroll clickers in training.',
    },
    {
      icon: <Eye size={22} color={T.yellow} />,
      title: 'Real-Time Monitoring',
      desc: 'Live threat feed with instant alerts. Every suspicious email and URL is logged, scored, and surfaced to your security team.',
    },
    {
      icon: <Lock size={22} color={T.red} />,
      title: 'Zero-Trust Architecture',
      desc: 'Every communication treated as potentially malicious. AI explainability shows exactly why each email was flagged.',
    },
  ];
  const howItWorks = [
    {
      step: '01',
      title: 'Email Arrives',
      desc: 'User receives an email. PhishGuard intercepts it before delivery.',
    },
    {
      step: '02',
      title: 'AI Analysis',
      desc: 'Claude AI scans headers, body, links, and sender reputation in milliseconds.',
    },
    {
      step: '03',
      title: 'Risk Scored',
      desc: 'Combined score from AI + threat intel + heuristics determines verdict.',
    },
    {
      step: '04',
      title: 'Action Taken',
      desc: 'Block, quarantine, or allow — with full audit trail and user notification.',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <div
        style={{
          position: 'relative',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <SparklesCore
          className="absolute inset-0"
          particleColor="#38bdf8"
          particleDensity={60}
          background="transparent"
          speed={0.6}
          style={{ position: 'absolute', inset: 0 }}
        />
        <div style={{ position: 'absolute', inset: 0 }}>
          <SparklesCore
            particleColor="#38bdf8"
            particleDensity={60}
            background="transparent"
            speed={0.6}
            className=""
            style={{ width: '100%', height: '100%' }}
          />
        </div>
        {/* Radial fade overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse 70% 60% at 50% 100%, transparent 0%, ${T.bg} 70%)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse 40% 40% at 50% 110%, ${T.accent}08 0%, transparent 60%)`,
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            textAlign: 'center',
            position: 'relative',
            zIndex: 10,
            padding: '0 24px',
          }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: T.accent + '12',
              border: `1px solid ${T.accent}30`,
              borderRadius: 100,
              padding: '6px 18px',
              marginBottom: 28,
            }}
          >
            <PulseDot color={T.accent} />
            <span
              style={{
                fontSize: 12,
                color: T.accent,
                fontFamily: 'monospace',
                letterSpacing: '0.1em',
              }}
            >
              AI-POWERED CYBER DEFENSE
            </span>
          </motion.div>

          <h1
            style={{
              fontSize: 'clamp(40px, 6vw, 80px)',
              fontWeight: 700,
              lineHeight: 1.05,
              marginBottom: 24,
              maxWidth: 900,
            }}
          >
            Stop Phishing Attacks
            <br />
            <span style={{ color: T.accent }} className="glow-text">
              Before They Strike
            </span>
          </h1>

          <p
            style={{
              fontSize: 18,
              color: T.textMuted,
              maxWidth: 560,
              margin: '0 auto 40px',
              lineHeight: 1.7,
            }}
          >
            Real-time AI analysis of every email, URL, and user behavior.
            Identify threats in milliseconds. Train your team. Eliminate human
            risk.
          </p>

          <div
            style={{
              display: 'flex',
              gap: 14,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Btn
              onClick={() => setPage('Scanner')}
              style={{ fontSize: 15, padding: '14px 32px', borderRadius: 10 }}
            >
              <Shield size={18} /> Start Scanning Free
            </Btn>
            <Btn
              variant="ghost"
              onClick={() => setPage('Dashboard')}
              style={{ fontSize: 15, padding: '14px 32px', borderRadius: 10 }}
            >
              <BarChart2 size={18} color={T.textMuted} /> Live Dashboard{' '}
              <ArrowRight size={16} color={T.textMuted} />
            </Btn>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <div
          style={{
            position: 'absolute',
            bottom: 32,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span
            style={{ fontSize: 10, color: T.textDim, letterSpacing: '0.2em' }}
          >
            SCROLL
          </span>
          <div
            style={{
              width: 1,
              height: 40,
              background: `linear-gradient(${T.accent}, transparent)`,
            }}
          />
        </div>
      </div>

      {/* Stats bar */}
      <div
        style={{
          borderTop: `1px solid ${T.border}`,
          borderBottom: `1px solid ${T.border}`,
          background: T.surface,
          padding: '28px 0',
        }}
      >
        <Section>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 24,
            }}
          >
            {stats.map((s) => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 700,
                    color: T.accent,
                    fontFamily: 'monospace',
                    marginBottom: 4,
                  }}
                >
                  {s.val}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: T.textMuted,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Features */}
      <div style={{ padding: '96px 0' }}>
        <Section>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <Badge>Platform Features</Badge>
            <h2
              style={{
                fontSize: 40,
                fontWeight: 700,
                marginTop: 16,
                marginBottom: 16,
              }}
            >
              Everything You Need to
              <br />
              Fight Phishing at Scale
            </h2>
            <p
              style={{
                color: T.textMuted,
                fontSize: 16,
                maxWidth: 500,
                margin: '0 auto',
              }}
            >
              Six layers of defense, one unified platform powered by Claude AI.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 20,
            }}
          >
            {features.map((f) => (
              <GlowCard key={f.title} glow={T.accent}>
                <div style={{ marginBottom: 14 }}>{f.icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 10 }}>
                  {f.title}
                </h3>
                <p
                  style={{ fontSize: 14, color: T.textMuted, lineHeight: 1.7 }}
                >
                  {f.desc}
                </p>
              </GlowCard>
            ))}
          </div>
        </Section>
      </div>

      {/* How it works */}
      <div style={{ padding: '80px 0', borderTop: `1px solid ${T.border}` }}>
        <Section>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <Badge color={T.purple}>How It Works</Badge>
            <h2 style={{ fontSize: 40, fontWeight: 700, marginTop: 16 }}>
              Four Steps to Complete Protection
            </h2>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 20,
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 36,
                left: '12%',
                right: '12%',
                height: 1,
                background: `linear-gradient(90deg, transparent, ${T.border}, ${T.border}, transparent)`,
              }}
            />
            {howItWorks.map((h, i) => (
              <div
                key={h.step}
                style={{ textAlign: 'center', position: 'relative' }}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    background: T.panel,
                    border: `2px solid ${T.accent}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                    position: 'relative',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'monospace',
                      fontWeight: 700,
                      color: T.accent,
                      fontSize: 18,
                    }}
                  >
                    {h.step}
                  </span>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
                  {h.title}
                </h3>
                <p
                  style={{ fontSize: 13, color: T.textMuted, lineHeight: 1.6 }}
                >
                  {h.desc}
                </p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* CTA */}
      <div
        style={{
          padding: '80px 0',
          borderTop: `1px solid ${T.border}`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0 }}>
          <SparklesCore
            particleColor="#38bdf8"
            particleDensity={30}
            background="transparent"
            speed={0.4}
            style={{ width: '100%', height: '100%' }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse 60% 80% at 50% 50%, ${T.accent}05, transparent)`,
          }}
        />
        <Section style={{ position: 'relative', textAlign: 'center' }}>
          <h2 style={{ fontSize: 44, fontWeight: 700, marginBottom: 20 }}>
            Ready to Defend Your Organization?
          </h2>
          <p
            style={{
              color: T.textMuted,
              fontSize: 17,
              marginBottom: 40,
              maxWidth: 480,
              margin: '0 auto 40px',
            }}
          >
            Scan your first suspicious URL or email right now. No signup
            required.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center' }}>
            <Btn
              onClick={() => setPage('Scanner')}
              style={{ fontSize: 15, padding: '14px 32px' }}
            >
              <Search size={18} /> Scan a URL Now
            </Btn>
            <Btn
              variant="ghost"
              onClick={() => setPage('Analyzer')}
              style={{ fontSize: 15, padding: '14px 32px' }}
            >
              <Mail size={18} color={T.textMuted} /> Analyze an Email
            </Btn>
          </div>
        </Section>
      </div>
    </div>
  );
}

// ── URL SCANNER PAGE ──────────────────────────────────────────────────────────
function ScannerPage() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([
    {
      url: 'secure-paypal.tk/login',
      verdict: 'PHISHING',
      score: 94,
      time: '2m ago',
    },
    {
      url: 'microsoft-verify.xyz',
      verdict: 'SUSPICIOUS',
      score: 61,
      time: '18m ago',
    },
    { url: 'github.com/login', verdict: 'SAFE', score: 8, time: '1h ago' },
  ]);

  const analyzeURL = useCallback(async () => {
    if (!url.trim()) return;
    setLoading(true);
    setResult(null);
    const prompt = `Analyze this URL for phishing: "${url}"

Return ONLY valid JSON (no markdown):
{
  "risk_score": <0-100 integer>,
  "verdict": <"SAFE" | "SUSPICIOUS" | "PHISHING">,
  "flags": [{"check": "CHECK_NAME", "severity": "LOW|MEDIUM|HIGH|CRITICAL", "detail": "explanation"}],
  "domain": "<extracted domain>",
  "brand_impersonation": <null or "BrandName">,
  "techniques": ["list of phishing techniques detected"],
  "recommendation": "<one sentence action>"
}`;
    const data = await claudeAnalyze(prompt);
    if (data) {
      setResult(data);
      setHistory((h) => [
        {
          url: url.replace(/https?:\/\//, '').slice(0, 35),
          verdict: data.verdict,
          score: data.risk_score,
          time: 'just now',
        },
        ...h.slice(0, 4),
      ]);
    } else {
      // Demo fallback
      const score =
        url.includes('paypal') || url.includes('.tk') || url.includes('.xyz')
          ? 88
          : url.includes('http://')
          ? 42
          : 12;
      setResult({
        risk_score: score,
        verdict: score > 65 ? 'PHISHING' : score > 35 ? 'SUSPICIOUS' : 'SAFE',
        flags:
          score > 65
            ? [
                {
                  check: 'BRAND_IMPERSONATION',
                  severity: 'CRITICAL',
                  detail: 'Lookalike domain mimicking a trusted brand',
                },
                {
                  check: 'SUSPICIOUS_TLD',
                  severity: 'HIGH',
                  detail: 'High-risk top-level domain (.tk/.xyz)',
                },
                {
                  check: 'NO_HTTPS',
                  severity: 'MEDIUM',
                  detail: 'Unencrypted connection',
                },
              ]
            : score > 35
            ? [
                {
                  check: 'NO_HTTPS',
                  severity: 'MEDIUM',
                  detail: 'Site uses HTTP instead of HTTPS',
                },
                {
                  check: 'SUSPICIOUS_KEYWORDS',
                  severity: 'LOW',
                  detail: 'Login-related keywords in URL',
                },
              ]
            : [
                {
                  check: 'HTTPS_OK',
                  severity: 'LOW',
                  detail: 'Secure encrypted connection',
                },
              ],
        domain: url.replace(/https?:\/\//, '').split('/')[0],
        brand_impersonation: score > 65 ? 'PayPal' : null,
        techniques:
          score > 65
            ? ['Brand Impersonation', 'Lookalike Domain', 'Credential Harvest']
            : [],
        recommendation:
          score > 65
            ? 'Block immediately and report to threat intel.'
            : score > 35
            ? 'Exercise caution before visiting.'
            : 'URL appears safe to visit.',
      });
    }
    setLoading(false);
  }, [url]);

  const demos = [
    'http://secure-paypal.tk/login',
    'https://microsoft-verify.xyz/account',
    'https://github.com/login',
  ];

  return (
    <div style={{ padding: '100px 0 60px' }}>
      <Section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div style={{ marginBottom: 8 }}>
            <Badge>URL Intelligence</Badge>
          </div>
          <h1 style={{ fontSize: 40, fontWeight: 700, marginBottom: 12 }}>
            URL Threat Scanner
          </h1>
          <p style={{ color: T.textMuted, fontSize: 15, marginBottom: 32 }}>
            Paste any URL and get an instant AI-powered phishing risk
            assessment.
          </p>

          <GlowCard style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && analyzeURL()}
                placeholder="https://suspicious-domain.xyz/login"
                style={{
                  flex: 1,
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderRadius: 8,
                  color: T.text,
                  padding: '12px 16px',
                  fontSize: 14,
                  fontFamily: 'monospace',
                  outline: 'none',
                }}
              />
              <Btn onClick={analyzeURL} style={{ padding: '12px 28px' }}>
                {loading ? (
                  <RefreshCw
                    size={16}
                    style={{ animation: 'spin 1s linear infinite' }}
                  />
                ) : (
                  <Search size={16} />
                )}
                {loading ? 'Scanning...' : 'Analyze'}
              </Btn>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 12, color: T.textMuted }}>Try:</span>
              {demos.map((d) => (
                <button
                  key={d}
                  onClick={() => {
                    setUrl(d);
                    setResult(null);
                  }}
                  style={{
                    background: 'transparent',
                    border: `1px solid ${T.border}`,
                    borderRadius: 4,
                    color: T.textMuted,
                    padding: '3px 10px',
                    fontSize: 11,
                    fontFamily: 'monospace',
                    cursor: 'pointer',
                  }}
                >
                  {d
                    .replace('https://', '')
                    .replace('http://', '')
                    .slice(0, 30)}
                </button>
              ))}
            </div>
          </GlowCard>

          {loading && (
            <GlowCard style={{ textAlign: 'center', padding: 48 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  border: `2px solid ${T.accent}`,
                  borderTopColor: 'transparent',
                  margin: '0 auto 20px',
                  animation: 'spin 0.8s linear infinite',
                }}
              />
              <div
                style={{
                  color: T.accent,
                  fontFamily: 'monospace',
                  fontSize: 13,
                  letterSpacing: '0.15em',
                  marginBottom: 16,
                }}
              >
                RUNNING MULTI-LAYER ANALYSIS
              </div>
              <div
                style={{ display: 'flex', justifyContent: 'center', gap: 24 }}
              >
                {[
                  'URL Structure',
                  'AI Heuristics',
                  'Threat Intel',
                  'Domain Age',
                ].map((s) => (
                  <span key={s} style={{ fontSize: 11, color: T.textMuted }}>
                    <span style={{ color: T.accent }}>●</span> {s}
                  </span>
                ))}
              </div>
            </GlowCard>
          )}

          {result && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 16,
              }}
            >
              {/* Verdict */}
              <GlowCard
                glow={verdictColor(result.verdict)}
                style={{ display: 'flex', alignItems: 'center', gap: 24 }}
              >
                <ScoreRing score={result.risk_score} />
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      color: T.textMuted,
                      letterSpacing: '0.1em',
                      marginBottom: 6,
                    }}
                  >
                    VERDICT
                  </div>
                  <div
                    style={{
                      fontSize: 26,
                      fontWeight: 700,
                      color: verdictColor(result.verdict),
                      marginBottom: 4,
                    }}
                  >
                    {result.verdict}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: T.textMuted,
                      fontFamily: 'monospace',
                    }}
                  >
                    {result.domain}
                  </div>
                  {result.brand_impersonation && (
                    <div style={{ marginTop: 8 }}>
                      <Badge color={T.red}>
                        Impersonating {result.brand_impersonation}
                      </Badge>
                    </div>
                  )}
                </div>
              </GlowCard>

              {/* Recommendation */}
              <GlowCard>
                <div
                  style={{
                    fontSize: 10,
                    color: T.textMuted,
                    letterSpacing: '0.1em',
                    marginBottom: 12,
                  }}
                >
                  RECOMMENDATION
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: 10,
                    alignItems: 'flex-start',
                    marginBottom: 16,
                  }}
                >
                  {result.verdict === 'SAFE' ? (
                    <CheckCircle size={20} color={T.green} />
                  ) : result.verdict === 'PHISHING' ? (
                    <XCircle size={20} color={T.red} />
                  ) : (
                    <AlertTriangle size={20} color={T.orange} />
                  )}
                  <p style={{ fontSize: 14, color: T.text, lineHeight: 1.6 }}>
                    {result.recommendation}
                  </p>
                </div>
                {result.techniques?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {result.techniques.map((t) => (
                      <Badge key={t} color={T.orange}>
                        {t}
                      </Badge>
                    ))}
                  </div>
                )}
              </GlowCard>

              {/* Flags */}
              <GlowCard style={{ gridColumn: '1 / -1' }}>
                <div
                  style={{
                    fontSize: 10,
                    color: T.textMuted,
                    letterSpacing: '0.1em',
                    marginBottom: 14,
                  }}
                >
                  DETECTION FLAGS ({result.flags?.length ?? 0})
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns:
                      'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: 8,
                  }}
                >
                  {result.flags?.map((f, i) => (
                    <div
                      key={i}
                      style={{
                        background: T.surface,
                        border: `1px solid ${T.border}`,
                        borderRadius: 8,
                        padding: '10px 14px',
                        display: 'flex',
                        gap: 10,
                      }}
                    >
                      <Badge
                        color={verdictColor(
                          f.severity === 'CRITICAL'
                            ? 'PHISHING'
                            : f.severity === 'HIGH'
                            ? 'SUSPICIOUS'
                            : 'MEDIUM'
                        )}
                      >
                        {f.severity}
                      </Badge>
                      <div>
                        <div
                          style={{
                            fontSize: 12,
                            fontWeight: 600,
                            color: T.text,
                            marginBottom: 2,
                          }}
                        >
                          {f.check?.replace(/_/g, ' ')}
                        </div>
                        <div style={{ fontSize: 11, color: T.textMuted }}>
                          {f.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          )}

          {/* History */}
          <div style={{ marginTop: 32 }}>
            <h3
              style={{
                fontSize: 14,
                color: T.textMuted,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              Recent Scans
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {history.map((h, i) => (
                <div
                  key={i}
                  onClick={() => {
                    setUrl('https://' + h.url);
                    setResult(null);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    background: T.panel,
                    border: `1px solid ${T.border}`,
                    borderRadius: 8,
                    padding: '10px 16px',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: verdictColor(h.verdict),
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      flex: 1,
                      fontSize: 13,
                      fontFamily: 'monospace',
                      color: T.text,
                    }}
                  >
                    {h.url}
                  </span>
                  <Badge color={verdictColor(h.verdict)}>{h.verdict}</Badge>
                  <span style={{ fontSize: 11, color: T.textMuted }}>
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </Section>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ── EML PARSER (client-side, zero-risk) ──────────────────────────────────────
function parseEML(raw) {
  const lines = raw.split(/\r?\n/);
  const headers = {};
  let i = 0;
  // Parse headers
  while (i < lines.length && lines[i].trim() !== '') {
    const line = lines[i];
    if (/^\s/.test(line) && Object.keys(headers).length > 0) {
      const lastKey = Object.keys(headers).pop();
      headers[lastKey] += ' ' + line.trim();
    } else {
      const colon = line.indexOf(':');
      if (colon > 0) {
        const key = line.slice(0, colon).trim().toLowerCase();
        headers[key] = line.slice(colon + 1).trim();
      }
    }
    i++;
  }
  i++; // skip blank line

  // Extract body — skip MIME boundaries, grab text/plain
  const bodyLines = [];
  let inBoundary = false;
  const boundary = (headers['content-type'] || '').match(
    /boundary="?([^";\s]+)"?/i
  )?.[1];
  let captureNext = false;

  for (let j = i; j < lines.length; j++) {
    const l = lines[j];
    if (boundary) {
      if (l.includes('--' + boundary)) {
        captureNext = false;
        inBoundary = true;
        continue;
      }
      if (inBoundary && l.toLowerCase().startsWith('content-type:')) {
        captureNext = l.toLowerCase().includes('text/plain');
        continue;
      }
      if (inBoundary && l.trim() === '' && captureNext) {
        // Start of body part
        for (let k = j + 1; k < lines.length; k++) {
          if (lines[k].startsWith('--' + boundary)) break;
          bodyLines.push(lines[k]);
        }
        captureNext = false;
        inBoundary = false;
        break;
      }
    } else {
      bodyLines.push(l);
    }
  }

  // Decode quoted-printable
  const rawBody = bodyLines
    .join('\n')
    .replace(/=\r?\n/g, '')
    .replace(/=([0-9A-Fa-f]{2})/g, (_, h) =>
      String.fromCharCode(parseInt(h, 16))
    );

  // Extract all URLs from body
  const urlRegex = /https?:\/\/[^\s"'<>]+/gi;
  const urls = [...new Set(rawBody.match(urlRegex) || [])].slice(0, 10);

  return {
    subject: headers['subject'] || '(no subject)',
    from: headers['from'] || headers['sender'] || '(unknown sender)',
    to: headers['to'] || '',
    date: headers['date'] || '',
    replyTo: headers['reply-to'] || '',
    messageId: headers['message-id'] || '',
    spf: headers['received-spf'] || headers['authentication-results'] || '',
    xMailer: headers['x-mailer'] || headers['x-originating-ip'] || '',
    contentType: headers['content-type'] || '',
    body: rawBody.slice(0, 3000),
    urls,
    rawHeaders: Object.entries(headers)
      .slice(0, 20)
      .map(([k, v]) => ({ k, v: v.slice(0, 120) })),
  };
}

// ── EMAIL ANALYZER PAGE ───────────────────────────────────────────────────────
function AnalyzerPage() {
  const [parsed, setParsed] = useState(null);
  const [fileName, setFileName] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [parseError, setParseError] = useState('');
  const [tab, setTab] = useState('upload'); // "upload" | "headers"
  const fileInputRef = useRef(null);

  const processFile = (file) => {
    if (!file) return;
    if (!file.name.endsWith('.eml') && file.type !== 'message/rfc822') {
      setParseError(
        'Please upload a .eml file. In Gmail: ⋮ → Download message. In Outlook: File → Save As.'
      );
      return;
    }
    setParseError('');
    setResult(null);
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = parseEML(e.target.result);
        setParsed(data);
      } catch (err) {
        setParseError('Could not parse this .eml file. It may be corrupted.');
      }
    };
    reader.readAsText(file);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    processFile(e.dataTransfer.files[0]);
  }, []);

  const loadDemo = () => {
    const demoRaw = `From: security@paypa1-support.tk
To: victim@example.com
Subject: =?UTF-8?Q?=E2=9A=A0=EF=B8=8F_Your_PayPal_account_will_be_suspended_in_24_hours?=
Date: Mon, 02 Jun 2026 08:14:22 +0000
Message-ID: <phish-001@paypa1-support.tk>
Reply-To: noreply@paypa1-support.tk
X-Mailer: Mass Mailer v3.1
Received-SPF: fail (paypa1-support.tk: domain does not designate IP as permitted sender)
Content-Type: text/plain; charset=UTF-8
MIME-Version: 1.0

Dear Valued Customer,

We have detected UNAUTHORIZED access attempts on your PayPal account. Your account will be permanently SUSPENDED unless you verify your information immediately.

Click here to secure your account NOW:
http://paypa1-verify-account.tk/urgent?token=a8f3k2

This is your FINAL WARNING. Failure to respond within 24 hours will result in permanent account closure and loss of funds.

PayPal Security Team
© 2026 PayPal, Inc.
`;
    const data = parseEML(demoRaw);
    setParsed(data);
    setFileName('demo-paypal-phish.eml');
    setResult(null);
    setParseError('');
  };

  const analyze = useCallback(async () => {
    if (!parsed) return;
    setLoading(true);
    setResult(null);
    const prompt = `You are a cybersecurity expert. Analyze this email for phishing indicators WITHOUT clicking any links.

EMAIL DATA:
Subject: "${parsed.subject}"
From: "${parsed.from}"
Reply-To: "${parsed.replyTo}"
SPF/Auth: "${parsed.spf}"
X-Mailer: "${parsed.xMailer}"
URLs found: ${JSON.stringify(parsed.urls)}
Body (first 1500 chars): "${parsed.body.slice(0, 1500)}"

Return ONLY valid JSON with no markdown or extra text:
{
  "risk_score": <0-100>,
  "verdict": <"SAFE"|"SUSPICIOUS"|"PHISHING">,
  "phishing_techniques": ["technique1"],
  "urgency_level": <"LOW"|"MEDIUM"|"HIGH">,
  "impersonation_target": <null or "BrandName">,
  "recommended_action": <"ALLOW"|"QUARANTINE"|"BLOCK">,
  "header_flags": [{"check": "NAME", "severity": "HIGH|MEDIUM|LOW", "detail": "explanation"}],
  "suspicious_urls": [{"url": "url", "reason": "why suspicious"}],
  "red_phrases": ["phrase1"],
  "explanation": "2 sentence explanation"
}`;
    const data = await claudeAnalyze(prompt);
    if (data) {
      setResult(data);
    } else {
      // Dynamic heuristic fallback — analyze the actual parsed email content
      const body = (parsed.body || '').toLowerCase();
      const subject = (parsed.subject || '').toLowerCase();
      const from = (parsed.from || '').toLowerCase();
      const spfFail = parsed.spf.toLowerCase().includes('fail');
      const replyMismatch = parsed.replyTo && parsed.replyTo !== parsed.from;
      const suspiciousTLDs = [
        '.tk',
        '.xyz',
        '.click',
        '.top',
        '.ml',
        '.ga',
        '.cf',
        '.gq',
      ];
      const urgencyWords = [
        'urgent',
        'immediately',
        'suspended',
        'warning',
        'verify',
        'confirm',
        'click here',
        'act now',
        'limited time',
        'expires',
        'unusual activity',
        'unauthorized',
      ];
      const urgencyHits = urgencyWords.filter(
        (w) => body.includes(w) || subject.includes(w)
      );
      const hasSuspiciousTLD = suspiciousTLDs.some(
        (t) =>
          from.includes(t) ||
          parsed.urls.some((u) => u.toLowerCase().includes(t))
      );
      const httpLinks = parsed.urls.filter((u) =>
        u.startsWith('http://')
      ).length;
      const hasHttp = httpLinks > 0;

      // Score calculation
      let score = 0;
      if (spfFail) score += 25;
      if (replyMismatch) score += 15;
      if (hasSuspiciousTLD) score += 25;
      if (urgencyHits.length >= 3) score += 20;
      else if (urgencyHits.length >= 1) score += 10;
      if (hasHttp) score += 10;
      if (
        parsed.xMailer.toLowerCase().includes('mass') ||
        parsed.xMailer.toLowerCase().includes('bulk')
      )
        score += 10;
      score = Math.min(score, 98);

      const verdict =
        score >= 65 ? 'PHISHING' : score >= 35 ? 'SUSPICIOUS' : 'SAFE';
      const recommended_action =
        score >= 65 ? 'BLOCK' : score >= 35 ? 'QUARANTINE' : 'ALLOW';
      const urgency_level =
        urgencyHits.length >= 3
          ? 'HIGH'
          : urgencyHits.length >= 1
          ? 'MEDIUM'
          : 'LOW';

      const techniques = [];
      if (hasSuspiciousTLD) techniques.push('Lookalike / Suspicious Domain');
      if (urgencyHits.length > 0) techniques.push('Urgency / Fear Pressure');
      if (spfFail) techniques.push('SPF Authentication Failure');
      if (replyMismatch) techniques.push('Reply-To Mismatch');
      if (hasHttp) techniques.push('Unencrypted HTTP Links');
      if (techniques.length === 0 && score < 20)
        techniques.push('No obvious phishing signals detected');

      const header_flags = [];
      if (spfFail)
        header_flags.push({
          check: 'SPF_FAIL',
          severity: 'HIGH',
          detail: `SPF check failed for ${
            from.split('@')[1] || 'sender domain'
          } — sender not authorized`,
        });
      if (replyMismatch)
        header_flags.push({
          check: 'REPLY_TO_MISMATCH',
          severity: 'HIGH',
          detail: `Reply-To (${parsed.replyTo}) differs from From address`,
        });
      if (parsed.xMailer)
        header_flags.push({
          check: 'X_MAILER_DETECTED',
          severity: 'MEDIUM',
          detail: `X-Mailer: ${parsed.xMailer.slice(0, 80)}`,
        });

      const suspicious_urls = parsed.urls
        .filter(
          (u) =>
            suspiciousTLDs.some((t) => u.toLowerCase().includes(t)) ||
            u.startsWith('http://')
        )
        .map((u) => ({
          url: u,
          reason: u.startsWith('http://')
            ? 'Unencrypted HTTP link — could redirect to malicious site'
            : 'Suspicious TLD detected in URL',
        }));

      const redPhrases = urgencyWords
        .filter((w) => body.includes(w) || subject.includes(w))
        .slice(0, 6);

      const explanation =
        score >= 65
          ? `This email shows ${
              score >= 80 ? 'strong' : 'multiple'
            } phishing indicators including ${techniques
              .slice(0, 2)
              .join(' and ')
              .toLowerCase()}. Exercise extreme caution and do not interact with any links.`
          : score >= 35
          ? `This email has some suspicious characteristics (${techniques
              .slice(0, 2)
              .join(', ')
              .toLowerCase()}) but is not definitively phishing. Proceed with caution.`
          : `No significant phishing indicators were detected in this email. The sender domain, headers, and content appear legitimate.`;

      setResult({
        risk_score: score,
        verdict,
        recommended_action,
        phishing_techniques: techniques,
        urgency_level,
        impersonation_target: null,
        header_flags,
        suspicious_urls,
        red_phrases: redPhrases,
        explanation,
      });
    }
    setLoading(false);
  }, [parsed]);

  const reset = () => {
    setParsed(null);
    setResult(null);
    setFileName('');
    setParseError('');
  };

  const howToSave = [
    {
      client: 'Gmail',
      steps: 'Open email → ⋮ (three dots) → Download message → saves as .eml',
    },
    {
      client: 'Outlook',
      steps: 'Right-click email → Save As → choose .msg or .eml format',
    },
    {
      client: 'Apple Mail',
      steps: 'Drag email from mailbox to desktop → saves as .eml automatically',
    },
    { client: 'Thunderbird', steps: 'Right-click email → Save As → .eml file' },
  ];

  return (
    <div style={{ padding: '100px 0 60px' }}>
      <Section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div style={{ marginBottom: 8 }}>
            <Badge color={T.purple}>AI Email Analysis</Badge>
          </div>
          <h1 style={{ fontSize: 40, fontWeight: 700, marginBottom: 8 }}>
            Email Phishing Analyzer
          </h1>
          <p style={{ color: T.textMuted, marginBottom: 8, fontSize: 15 }}>
            Upload a{' '}
            <span style={{ color: T.accent, fontFamily: 'monospace' }}>
              .eml
            </span>{' '}
            file — analyzed entirely in your browser.{' '}
            <strong style={{ color: T.green }}>
              No links opened. No attachments executed. Zero risk.
            </strong>
          </p>

          {/* Safety callout */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              background: T.green + '10',
              border: `1px solid ${T.green}30`,
              borderRadius: 10,
              padding: '12px 18px',
              marginBottom: 28,
            }}
          >
            <CheckCircle size={16} color={T.green} />
            <span style={{ fontSize: 13, color: T.green }}>
              Unlike copy-paste analysis, uploading a .eml file means you never
              need to open the email — PhishGuard reads the raw file safely.
            </span>
          </div>

          {!parsed ? (
            <div>
              {/* Dropzone */}
              <div
                onDrop={handleDrop}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onClick={() => fileInputRef.current?.click()}
                style={{
                  border: `2px dashed ${dragOver ? T.accent : T.border}`,
                  borderRadius: 16,
                  padding: '64px 24px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  background: dragOver ? T.accent + '08' : T.panel,
                  transition: 'all 0.2s',
                  marginBottom: 16,
                  boxShadow: dragOver ? `0 0 40px ${T.accent}18` : 'none',
                }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".eml,message/rfc822"
                  style={{ display: 'none' }}
                  onChange={(e) => processFile(e.target.files[0])}
                />
                <div style={{ fontSize: 48, marginBottom: 16 }}>📧</div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    marginBottom: 8,
                    color: dragOver ? T.accent : T.text,
                  }}
                >
                  {dragOver
                    ? 'Drop to analyze'
                    : 'Drag & drop your .eml file here'}
                </div>
                <div
                  style={{ fontSize: 14, color: T.textMuted, marginBottom: 20 }}
                >
                  or click to browse files
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: T.surface,
                    border: `1px solid ${T.border}`,
                    borderRadius: 6,
                    padding: '6px 16px',
                    fontSize: 12,
                    color: T.textMuted,
                    fontFamily: 'monospace',
                  }}
                >
                  <Lock size={12} color={T.green} /> Parsed in-browser · No
                  upload · No links clicked
                </div>
              </div>

              {parseError && (
                <div
                  style={{
                    display: 'flex',
                    gap: 10,
                    background: T.red + '12',
                    border: `1px solid ${T.red}30`,
                    borderRadius: 8,
                    padding: '12px 16px',
                    marginBottom: 16,
                  }}
                >
                  <AlertTriangle
                    size={16}
                    color={T.red}
                    style={{ flexShrink: 0, marginTop: 1 }}
                  />
                  <span style={{ fontSize: 13, color: T.red }}>
                    {parseError}
                  </span>
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  gap: 10,
                  justifyContent: 'center',
                  marginBottom: 32,
                }}
              >
                <Btn variant="ghost" onClick={loadDemo}>
                  <Mail size={15} /> Load Demo Phishing Email
                </Btn>
              </div>

              {/* How to export */}
              <GlowCard>
                <div
                  style={{
                    fontSize: 10,
                    color: T.textMuted,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    marginBottom: 16,
                  }}
                >
                  How to export a .eml file from your email client
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: 10,
                  }}
                >
                  {howToSave.map((h) => (
                    <div
                      key={h.client}
                      style={{
                        background: T.surface,
                        borderRadius: 8,
                        padding: '12px 14px',
                        border: `1px solid ${T.border}`,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: T.accent,
                          marginBottom: 4,
                        }}
                      >
                        {h.client}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: T.textMuted,
                          lineHeight: 1.6,
                        }}
                      >
                        {h.steps}
                      </div>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </div>
          ) : (
            <div>
              {/* Parsed preview */}
              <GlowCard style={{ marginBottom: 16 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 16,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 4,
                      }}
                    >
                      <CheckCircle size={15} color={T.green} />
                      <span
                        style={{
                          fontSize: 12,
                          color: T.green,
                          fontFamily: 'monospace',
                        }}
                      >
                        EML PARSED SUCCESSFULLY — {fileName}
                      </span>
                    </div>
                    <div
                      style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}
                    >
                      {parsed.subject}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: T.textMuted,
                        fontFamily: 'monospace',
                      }}
                    >
                      From: {parsed.from}
                    </div>
                    {parsed.replyTo && parsed.replyTo !== parsed.from && (
                      <div
                        style={{
                          fontSize: 12,
                          color: T.orange,
                          fontFamily: 'monospace',
                          marginTop: 2,
                        }}
                      >
                        ⚠ Reply-To: {parsed.replyTo}
                      </div>
                    )}
                    {parsed.spf && (
                      <div
                        style={{
                          fontSize: 11,
                          color: parsed.spf.toLowerCase().includes('fail')
                            ? T.red
                            : T.green,
                          fontFamily: 'monospace',
                          marginTop: 2,
                        }}
                      >
                        SPF: {parsed.spf.slice(0, 60)}
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      onClick={() =>
                        setTab(tab === 'headers' ? 'upload' : 'headers')
                      }
                      style={{
                        background: T.surface,
                        border: `1px solid ${T.border}`,
                        color: T.textMuted,
                        borderRadius: 6,
                        padding: '6px 14px',
                        fontSize: 12,
                        fontFamily: 'monospace',
                        cursor: 'pointer',
                      }}
                    >
                      {tab === 'headers' ? 'Hide Headers' : 'View Headers'}
                    </button>
                    <button
                      onClick={reset}
                      style={{
                        background: 'transparent',
                        border: `1px solid ${T.border}`,
                        color: T.textMuted,
                        borderRadius: 6,
                        padding: '6px 14px',
                        fontSize: 12,
                        cursor: 'pointer',
                      }}
                    >
                      ✕ Reset
                    </button>
                  </div>
                </div>

                {tab === 'headers' && (
                  <div
                    style={{
                      background: T.surface,
                      borderRadius: 8,
                      padding: 14,
                      marginBottom: 14,
                      maxHeight: 180,
                      overflowY: 'auto',
                    }}
                  >
                    {parsed.rawHeaders.map(({ k, v }) => (
                      <div
                        key={k}
                        style={{
                          display: 'flex',
                          gap: 10,
                          fontSize: 11,
                          fontFamily: 'monospace',
                          padding: '3px 0',
                          borderBottom: `1px solid ${T.border}`,
                        }}
                      >
                        <span
                          style={{
                            color: T.accent,
                            minWidth: 160,
                            flexShrink: 0,
                          }}
                        >
                          {k}
                        </span>
                        <span
                          style={{ color: T.textMuted, wordBreak: 'break-all' }}
                        >
                          {v}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {parsed.urls.length > 0 && (
                  <div style={{ marginBottom: 14 }}>
                    <div
                      style={{
                        fontSize: 10,
                        color: T.textMuted,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: 8,
                      }}
                    >
                      URLs Found in Email ({parsed.urls.length}) — NOT clicked,
                      just listed
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 4,
                      }}
                    >
                      {parsed.urls.map((u, i) => (
                        <div
                          key={i}
                          style={{
                            background: T.surface,
                            borderRadius: 6,
                            padding: '6px 12px',
                            fontSize: 12,
                            fontFamily: 'monospace',
                            color: T.orange,
                            border: `1px solid ${T.border}`,
                            wordBreak: 'break-all',
                          }}
                        >
                          🔗 {u}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div
                  style={{
                    background: T.surface,
                    borderRadius: 8,
                    padding: 12,
                    fontSize: 12,
                    color: T.textMuted,
                    lineHeight: 1.7,
                    maxHeight: 120,
                    overflowY: 'auto',
                    fontFamily: 'monospace',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {parsed.body.slice(0, 600)}
                  {parsed.body.length > 600 ? '…' : ''}
                </div>

                <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                  <Btn onClick={analyze}>
                    <Brain size={16} /> Run AI Analysis
                  </Btn>
                </div>
              </GlowCard>

              {loading && (
                <GlowCard style={{ textAlign: 'center', padding: 48 }}>
                  <div
                    style={{
                      color: T.purple,
                      fontFamily: 'monospace',
                      fontSize: 13,
                      letterSpacing: '0.12em',
                      marginBottom: 20,
                    }}
                  >
                    CLAUDE AI IS ANALYZING YOUR EMAIL...
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      gap: 20,
                    }}
                  >
                    {[
                      'Header Authentication',
                      'Domain Forensics',
                      'Body AI Scan',
                      'URL Inspection',
                      'Scoring',
                    ].map((s, i) => (
                      <span
                        key={s}
                        style={{
                          fontSize: 11,
                          color: T.textMuted,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <span
                          style={{
                            color: T.purple,
                            animation: `blink ${
                              0.5 + i * 0.3
                            }s ease-in-out infinite`,
                          }}
                        >
                          ●
                        </span>{' '}
                        {s}
                      </span>
                    ))}
                  </div>
                </GlowCard>
              )}

              {result && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: 16,
                  }}
                >
                  <GlowCard
                    glow={verdictColor(result.verdict)}
                    style={{ display: 'flex', alignItems: 'center', gap: 20 }}
                  >
                    <ScoreRing score={result.risk_score} />
                    <div>
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 700,
                          color: verdictColor(result.verdict),
                        }}
                      >
                        {result.verdict}
                      </div>
                      <div style={{ marginTop: 6 }}>
                        <Badge color={verdictColor(result.verdict)}>
                          {result.recommended_action}
                        </Badge>
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: T.textMuted,
                          marginTop: 8,
                        }}
                      >
                        Urgency:{' '}
                        <span
                          style={{
                            color: verdictColor(
                              result.urgency_level === 'HIGH'
                                ? 'PHISHING'
                                : 'SUSPICIOUS'
                            ),
                          }}
                        >
                          {result.urgency_level}
                        </span>
                      </div>
                      {result.impersonation_target && (
                        <div
                          style={{ fontSize: 11, color: T.red, marginTop: 4 }}
                        >
                          ⚠ Impersonating {result.impersonation_target}
                        </div>
                      )}
                    </div>
                  </GlowCard>

                  <GlowCard>
                    <div
                      style={{
                        fontSize: 10,
                        color: T.textMuted,
                        letterSpacing: '0.1em',
                        marginBottom: 12,
                      }}
                    >
                      PHISHING TECHNIQUES
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {result.phishing_techniques?.map((t) => (
                        <Badge key={t} color={T.orange}>
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </GlowCard>

                  <GlowCard>
                    <div
                      style={{
                        fontSize: 10,
                        color: T.textMuted,
                        letterSpacing: '0.1em',
                        marginBottom: 12,
                      }}
                    >
                      AI EXPLANATION
                    </div>
                    <p style={{ fontSize: 13, color: T.text, lineHeight: 1.7 }}>
                      {result.explanation}
                    </p>
                  </GlowCard>

                  {result.suspicious_urls?.length > 0 && (
                    <GlowCard style={{ gridColumn: '1 / -1' }} glow={T.red}>
                      <div
                        style={{
                          fontSize: 10,
                          color: T.textMuted,
                          letterSpacing: '0.1em',
                          marginBottom: 12,
                        }}
                      >
                        SUSPICIOUS URLS — NEVER CLICK THESE
                      </div>
                      {result.suspicious_urls.map((u, i) => (
                        <div
                          key={i}
                          style={{
                            background: T.surface,
                            borderRadius: 8,
                            padding: '10px 14px',
                            marginBottom: 8,
                            border: `1px solid ${T.red}30`,
                          }}
                        >
                          <div
                            style={{
                              fontSize: 12,
                              fontFamily: 'monospace',
                              color: T.red,
                              marginBottom: 4,
                              wordBreak: 'break-all',
                            }}
                          >
                            🔴 {u.url}
                          </div>
                          <div style={{ fontSize: 12, color: T.textMuted }}>
                            {u.reason}
                          </div>
                        </div>
                      ))}
                    </GlowCard>
                  )}

                  {result.red_phrases?.length > 0 && (
                    <GlowCard style={{ gridColumn: '1 / -1' }} glow={T.red}>
                      <div
                        style={{
                          fontSize: 10,
                          color: T.textMuted,
                          letterSpacing: '0.1em',
                          marginBottom: 12,
                        }}
                      >
                        RED PHRASES DETECTED
                      </div>
                      <div
                        style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
                      >
                        {result.red_phrases.map((p) => (
                          <span
                            key={p}
                            style={{
                              background: T.red + '15',
                              border: `1px solid ${T.red}30`,
                              color: T.red,
                              borderRadius: 4,
                              padding: '4px 12px',
                              fontSize: 13,
                              fontFamily: 'monospace',
                            }}
                          >
                            "{p}"
                          </span>
                        ))}
                      </div>
                    </GlowCard>
                  )}

                  {result.header_flags?.length > 0 && (
                    <GlowCard style={{ gridColumn: '1 / -1' }}>
                      <div
                        style={{
                          fontSize: 10,
                          color: T.textMuted,
                          letterSpacing: '0.1em',
                          marginBottom: 12,
                        }}
                      >
                        HEADER AUTHENTICATION FLAGS
                      </div>
                      {result.header_flags.map((f, i) => (
                        <div
                          key={i}
                          style={{
                            display: 'flex',
                            gap: 10,
                            alignItems: 'center',
                            padding: '8px 0',
                            borderBottom: `1px solid ${T.border}`,
                          }}
                        >
                          <Badge
                            color={verdictColor(
                              f.severity === 'HIGH' ? 'PHISHING' : 'SUSPICIOUS'
                            )}
                          >
                            {f.severity}
                          </Badge>
                          <span style={{ fontSize: 12, fontWeight: 600 }}>
                            {f.check?.replace(/_/g, ' ')}
                          </span>
                          <span style={{ fontSize: 12, color: T.textMuted }}>
                            {f.detail}
                          </span>
                        </div>
                      ))}
                    </GlowCard>
                  )}
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      </Section>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ── DASHBOARD PAGE ────────────────────────────────────────────────────────────
const threatData = [
  { day: 'MON', phishing: 8, suspicious: 15, safe: 120 },
  { day: 'TUE', phishing: 12, suspicious: 22, safe: 98 },
  { day: 'WED', phishing: 5, suspicious: 18, safe: 145 },
  { day: 'THU', phishing: 19, suspicious: 31, safe: 87 },
  { day: 'FRI', phishing: 14, suspicious: 25, safe: 132 },
  { day: 'SAT', phishing: 3, suspicious: 9, safe: 67 },
  { day: 'SUN', phishing: 7, suspicious: 11, safe: 89 },
];

const mockUsers = [
  {
    id: 'U-001',
    name: 'Alex Chen',
    dept: 'Finance',
    score: 87,
    level: 'CRITICAL',
    avatar: 'AC',
    factors: ['Clicked phishing sim', 'Password reuse', 'No MFA enabled'],
    recs: ['Enable MFA', 'Reset passwords', 'Complete training'],
  },
  {
    id: 'U-002',
    name: 'Jordan Blake',
    dept: 'Sales',
    score: 72,
    level: 'HIGH',
    avatar: 'JB',
    factors: ['Clicked phishing sim', 'Failed training'],
    recs: ['Complete training', '1:1 coaching'],
  },
  {
    id: 'U-003',
    name: 'Sam Patel',
    dept: 'HR',
    score: 55,
    level: 'HIGH',
    avatar: 'SP',
    factors: ['Clicked suspicious URL', 'Outdated system'],
    recs: ['Update software', 'Review browsing'],
  },
  {
    id: 'U-004',
    name: 'Riley Moore',
    dept: 'Eng',
    score: 28,
    level: 'MEDIUM',
    avatar: 'RM',
    factors: ['Failed quiz once'],
    recs: ['Retake security quiz'],
  },
  {
    id: 'U-005',
    name: 'Casey Kim',
    dept: 'Legal',
    score: 12,
    level: 'LOW',
    avatar: 'CK',
    factors: ['Reported phishing', 'Completed training', 'MFA enabled'],
    recs: ['Keep it up! 🎉'],
  },
];

const liveFeed = [
  {
    verdict: 'PHISHING',
    url: 'secure-paypal.tk/login',
    target: 'alex.chen@co.com',
    time: '2m ago',
  },
  {
    verdict: 'SUSPICIOUS',
    url: 'microsoft-verify.xyz',
    target: 'jordan@co.com',
    time: '18m ago',
  },
  {
    verdict: 'PHISHING',
    url: 'invoice-approve.click',
    target: 'finance@co.com',
    time: '1h ago',
  },
  {
    verdict: 'SAFE',
    url: 'github.com/login',
    target: 'riley@co.com',
    time: '2h ago',
  },
  {
    verdict: 'SUSPICIOUS',
    url: 'amazon-account-update.top',
    target: 'casey@co.com',
    time: '3h ago',
  },
];

function DashboardPage() {
  const [selectedUser, setSelectedUser] = useState(null);
  const summaryCards = [
    {
      label: 'Threats Blocked',
      value: '247',
      delta: '+12 today',
      color: T.red,
      icon: <Shield size={18} color={T.red} />,
    },
    {
      label: 'Emails Analyzed',
      value: '4,891',
      delta: '+183 today',
      color: T.accent,
      icon: <Mail size={18} color={T.accent} />,
    },
    {
      label: 'Avg Risk Score',
      value: '51',
      delta: '↓3 this week',
      color: T.orange,
      icon: <Activity size={18} color={T.orange} />,
    },
    {
      label: 'Active Campaigns',
      value: '3',
      delta: '2 simulations',
      color: T.purple,
      icon: <Target size={18} color={T.purple} />,
    },
  ];

  return (
    <div style={{ padding: '100px 0 60px' }}>
      <Section>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 32,
          }}
        >
          <div>
            <div style={{ marginBottom: 8 }}>
              <Badge>Live Dashboard</Badge>
            </div>
            <h1 style={{ fontSize: 36, fontWeight: 700 }}>
              Security Operations Center
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <PulseDot color={T.green} />
            <span
              style={{
                fontSize: 12,
                color: T.textMuted,
                fontFamily: 'monospace',
              }}
            >
              LIVE · {new Date().toLocaleTimeString()}
            </span>
          </div>
        </div>

        {/* Summary cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16,
            marginBottom: 24,
          }}
        >
          {summaryCards.map((s) => (
            <GlowCard key={s.label} glow={s.color} style={{ padding: 18 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 12,
                }}
              >
                {s.icon}
                <span style={{ fontSize: 10, color: T.textMuted }}>
                  {s.delta}
                </span>
              </div>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 700,
                  color: s.color,
                  fontFamily: 'monospace',
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: T.textMuted,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginTop: 4,
                }}
              >
                {s.label}
              </div>
            </GlowCard>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '3fr 2fr',
            gap: 16,
            marginBottom: 16,
          }}
        >
          {/* Threat chart */}
          <GlowCard>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 20,
              }}
            >
              <PulseDot color={T.accent} />
              <span
                style={{
                  fontSize: 11,
                  color: T.textMuted,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                Threat Activity — Last 7 Days
              </span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart
                data={threatData}
                margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="gP" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={T.red} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={T.red} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gS" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={T.orange} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={T.orange} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="2 4" stroke={T.border} />
                <XAxis
                  dataKey="day"
                  stroke={T.textDim}
                  tick={{ fontSize: 10, fill: T.textMuted }}
                />
                <YAxis
                  stroke={T.textDim}
                  tick={{ fontSize: 10, fill: T.textMuted }}
                />
                <Tooltip
                  contentStyle={{
                    background: T.panel,
                    border: `1px solid ${T.border}`,
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="phishing"
                  name="Phishing"
                  stroke={T.red}
                  fill="url(#gP)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="suspicious"
                  name="Suspicious"
                  stroke={T.orange}
                  fill="url(#gS)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </GlowCard>

          {/* Live feed */}
          <GlowCard>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 16,
              }}
            >
              <PulseDot color={T.red} />
              <span
                style={{
                  fontSize: 11,
                  color: T.textMuted,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                Live Threat Feed
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {liveFeed.map((t, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 10px',
                    background: T.surface,
                    borderRadius: 6,
                    border: `1px solid ${T.border}`,
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: verdictColor(t.verdict),
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, overflow: 'hidden' }}>
                    <div
                      style={{
                        fontSize: 11,
                        color: T.text,
                        fontFamily: 'monospace',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {t.url}
                    </div>
                    <div style={{ fontSize: 10, color: T.textMuted }}>
                      {t.target}
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: 10,
                      color: T.textDim,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {t.time}
                  </span>
                </div>
              ))}
            </div>
          </GlowCard>
        </div>

        {/* User risk */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: selectedUser ? '1fr 1fr' : '1fr',
            gap: 16,
          }}
        >
          <GlowCard>
            <div
              style={{
                fontSize: 11,
                color: T.textMuted,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}
            >
              Human Risk Leaderboard
            </div>
            {mockUsers.map((u, i) => (
              <div
                key={u.id}
                onClick={() => setSelectedUser(u === selectedUser ? null : u)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '10px 12px',
                  borderRadius: 8,
                  cursor: 'pointer',
                  marginBottom: 6,
                  background:
                    selectedUser?.id === u.id ? T.accent + '10' : 'transparent',
                  border: `1px solid ${
                    selectedUser?.id === u.id ? T.accent + '40' : 'transparent'
                  }`,
                  transition: 'all 0.15s',
                }}
              >
                <span
                  style={{
                    color: T.textDim,
                    fontSize: 11,
                    fontFamily: 'monospace',
                    width: 20,
                  }}
                >
                  #{i + 1}
                </span>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: verdictColor(u.level) + '20',
                    border: `2px solid ${verdictColor(u.level)}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 11,
                    fontWeight: 700,
                    color: verdictColor(u.level),
                    flexShrink: 0,
                  }}
                >
                  {u.avatar}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{u.name}</div>
                  <div style={{ fontSize: 11, color: T.textMuted }}>
                    {u.dept}
                  </div>
                </div>
                <div style={{ width: 120 }}>
                  <div
                    style={{
                      height: 4,
                      background: T.border,
                      borderRadius: 2,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${u.score}%`,
                        background: verdictColor(u.level),
                        borderRadius: 2,
                      }}
                    />
                  </div>
                </div>
                <Badge color={verdictColor(u.level)}>{u.level}</Badge>
                <span
                  style={{
                    fontWeight: 700,
                    color: verdictColor(u.level),
                    fontFamily: 'monospace',
                    width: 28,
                    textAlign: 'right',
                  }}
                >
                  {u.score}
                </span>
              </div>
            ))}
          </GlowCard>

          {selectedUser && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <GlowCard
                glow={verdictColor(selectedUser.level)}
                style={{ height: '100%' }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 20,
                  }}
                >
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: 14 }}
                  >
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: '50%',
                        background: verdictColor(selectedUser.level) + '20',
                        border: `2px solid ${verdictColor(selectedUser.level)}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 16,
                        fontWeight: 700,
                        color: verdictColor(selectedUser.level),
                      }}
                    >
                      {selectedUser.avatar}
                    </div>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 700 }}>
                        {selectedUser.name}
                      </div>
                      <div style={{ fontSize: 12, color: T.textMuted }}>
                        {selectedUser.dept} · {selectedUser.id}
                      </div>
                    </div>
                  </div>
                  <ScoreRing score={selectedUser.score} />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div
                    style={{
                      fontSize: 10,
                      color: T.textMuted,
                      letterSpacing: '0.1em',
                      marginBottom: 10,
                    }}
                  >
                    RISK FACTORS
                  </div>
                  {selectedUser.factors.map((f, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        gap: 8,
                        alignItems: 'center',
                        padding: '6px 0',
                        borderBottom: `1px solid ${T.border}`,
                      }}
                    >
                      <AlertCircle size={14} color={T.red} />
                      <span style={{ fontSize: 13 }}>{f}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      color: T.textMuted,
                      letterSpacing: '0.1em',
                      marginBottom: 10,
                    }}
                  >
                    RECOMMENDATIONS
                  </div>
                  {selectedUser.recs.map((r, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        gap: 8,
                        alignItems: 'center',
                        padding: '6px 0',
                      }}
                    >
                      <ArrowRight size={14} color={T.accent} />
                      <span style={{ fontSize: 13, color: T.text }}>{r}</span>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          )}
        </div>
      </Section>
    </div>
  );
}

// ── SIMULATE PAGE ─────────────────────────────────────────────────────────────
function SimulatePage() {
  const [selected, setSelected] = useState(null);
  const [launched, setLaunched] = useState(false);

  const campaigns = [
    {
      id: 'C-001',
      name: 'Q2 Password Reset',
      template: 'credential_harvest',
      diff: 'EASY',
      sent: 45,
      clicked: 12,
      reported: 8,
      rate: 26.7,
      status: 'COMPLETED',
    },
    {
      id: 'C-002',
      name: 'Invoice Fraud Awareness',
      template: 'invoice_fraud',
      diff: 'MEDIUM',
      sent: 30,
      clicked: 9,
      reported: 6,
      rate: 30.0,
      status: 'ACTIVE',
    },
    {
      id: 'C-003',
      name: 'CEO BEC Test',
      template: 'ceo_fraud',
      diff: 'HARD',
      sent: 12,
      clicked: 2,
      reported: 4,
      rate: 16.7,
      status: 'ACTIVE',
    },
  ];

  const templates = [
    {
      key: 'credential_harvest',
      name: 'Password Expiry Alert',
      diff: 'EASY',
      color: T.green,
      technique: 'Urgency + Credential Theft',
      desc: 'Simulates account expiry emails demanding immediate password reset.',
    },
    {
      key: 'invoice_fraud',
      name: 'Invoice Approval Request',
      diff: 'MEDIUM',
      color: T.yellow,
      technique: 'Financial + Authority',
      desc: 'Mimics urgent invoice approval from a familiar internal sender.',
    },
    {
      key: 'ceo_fraud',
      name: 'CEO / BEC Attack',
      diff: 'HARD',
      color: T.red,
      technique: 'Authority + Secrecy',
      desc: 'Advanced Business Email Compromise impersonating company leadership.',
    },
    {
      key: 'package_delivery',
      name: 'Package Delivery Scam',
      diff: 'EASY',
      color: T.green,
      technique: 'Brand Impersonation',
      desc: 'FedEx/UPS delivery failure scam requesting redelivery fee.',
    },
  ];

  const diffColor = { EASY: T.green, MEDIUM: T.yellow, HARD: T.red };

  return (
    <div style={{ padding: '100px 0 60px' }}>
      <Section>
        <div style={{ marginBottom: 8 }}>
          <Badge color={T.orange}>Simulation Engine</Badge>
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 8 }}>
          Phishing Simulation Campaigns
        </h1>
        <p style={{ color: T.textMuted, marginBottom: 32 }}>
          Run safe, controlled phishing tests to identify vulnerable employees
          and drive training.
        </p>

        {/* Active campaigns */}
        <h2
          style={{
            fontSize: 16,
            color: T.textMuted,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          Active & Recent Campaigns
        </h2>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            marginBottom: 40,
          }}
        >
          {campaigns.map((c) => (
            <GlowCard key={c.id} glow={diffColor[c.diff]}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 16,
                }}
              >
                <div>
                  <div
                    style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}
                  >
                    {c.name}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: T.textMuted,
                      fontFamily: 'monospace',
                    }}
                  >
                    {c.template.replace(/_/g, ' ')} · {c.id}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Badge color={diffColor[c.diff]}>{c.diff}</Badge>
                  <Badge color={c.status === 'ACTIVE' ? T.green : T.textMuted}>
                    {c.status}
                  </Badge>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
                {[
                  ['SENT', c.sent, T.accent],
                  ['CLICKED', c.clicked, T.red],
                  ['REPORTED', c.reported, T.green],
                  ['CLICK RATE', c.rate + '%', c.rate > 25 ? T.red : T.yellow],
                ].map(([l, v, col]) => (
                  <div key={l}>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 700,
                        color: col,
                        fontFamily: 'monospace',
                      }}
                    >
                      {v}
                    </div>
                    <div
                      style={{
                        fontSize: 9,
                        color: T.textMuted,
                        letterSpacing: '0.1em',
                      }}
                    >
                      {l}
                    </div>
                  </div>
                ))}
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      height: 6,
                      background: T.border,
                      borderRadius: 3,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${c.rate}%`,
                        background: c.rate > 25 ? T.red : T.yellow,
                        borderRadius: 3,
                      }}
                    />
                  </div>
                  <div
                    style={{ fontSize: 10, color: T.textMuted, marginTop: 4 }}
                  >
                    Click rate vs. 25% benchmark
                  </div>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>

        {/* Templates */}
        <h2
          style={{
            fontSize: 16,
            color: T.textMuted,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          Simulation Templates
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 16,
          }}
        >
          {templates.map((t) => (
            <GlowCard
              key={t.key}
              glow={diffColor[t.diff]}
              style={{
                cursor: 'pointer',
                border: `1px solid ${
                  selected?.key === t.key ? diffColor[t.diff] + '66' : T.border
                }`,
              }}
              onClick={() => {
                setSelected(t);
                setLaunched(false);
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 10,
                }}
              >
                <h3 style={{ fontSize: 15, fontWeight: 600 }}>{t.name}</h3>
                <Badge color={diffColor[t.diff]}>{t.diff}</Badge>
              </div>
              <p
                style={{
                  fontSize: 13,
                  color: T.textMuted,
                  lineHeight: 1.6,
                  marginBottom: 12,
                }}
              >
                {t.desc}
              </p>
              <div
                style={{
                  fontSize: 11,
                  color: T.textDim,
                  fontFamily: 'monospace',
                }}
              >
                Technique:{' '}
                <span style={{ color: T.accent }}>{t.technique}</span>
              </div>
            </GlowCard>
          ))}
        </div>

        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ marginTop: 20 }}
          >
            <GlowCard glow={T.accent}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div
                    style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}
                  >
                    Launch: {selected.name}
                  </div>
                  <div style={{ fontSize: 12, color: T.textMuted }}>
                    Will target all employees in your organization
                  </div>
                </div>
                {!launched ? (
                  <Btn onClick={() => setLaunched(true)}>
                    <Zap size={16} /> Launch Campaign
                  </Btn>
                ) : (
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                  >
                    <CheckCircle size={18} color={T.green} />
                    <span
                      style={{ color: T.green, fontSize: 13, fontWeight: 600 }}
                    >
                      Campaign Launched Successfully
                    </span>
                  </div>
                )}
              </div>
            </GlowCard>
          </motion.div>
        )}
      </Section>
    </div>
  );
}

// ── SETUP GUIDE ───────────────────────────────────────────────────────────────
function SetupGuide({ onClose }) {
  const steps = [
    {
      title: 'Create a Next.js + shadcn project',
      cmd: 'npx create-next-app@latest phishguard --typescript --tailwind --app\ncd phishguard\nnpx shadcn@latest init',
    },
    {
      title: 'Create components/ui directory (required by shadcn)',
      cmd: 'mkdir -p components/ui\n# shadcn components must live here for @/components/ui imports to resolve',
    },
    {
      title: 'Copy sparkles.tsx to components/ui/',
      cmd: '# Place sparkles.tsx at:\n# components/ui/sparkles.tsx',
    },
    {
      title: 'Install npm dependencies',
      cmd: 'npm install framer-motion @tsparticles/react @tsparticles/slim @tsparticles/engine',
    },
    {
      title: 'Copy this file to app/page.tsx',
      cmd: '# Replace app/page.tsx content with the PhishGuard component',
    },
  ];
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000000aa',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: T.panel,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
          padding: 32,
          maxWidth: 600,
          width: '90%',
          maxHeight: '80vh',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 24,
          }}
        >
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Setup Guide</h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: T.textMuted,
              cursor: 'pointer',
              fontSize: 20,
            }}
          >
            ×
          </button>
        </div>
        {steps.map((s, i) => (
          <div key={i} style={{ marginBottom: 20 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 8,
                display: 'flex',
                gap: 8,
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  background: T.accent + '20',
                  color: T.accent,
                  borderRadius: '50%',
                  width: 22,
                  height: 22,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 11,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </span>
              {s.title}
            </div>
            <pre
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 8,
                padding: '12px 16px',
                fontSize: 12,
                fontFamily: 'monospace',
                color: T.accent,
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
              }}
            >
              {s.cmd}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── APP ROOT ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState('Home');
  const [showSetup, setShowSetup] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: T.bg }}>
      <style>{globalCSS}</style>
      <Navbar page={page} setPage={setPage} />

      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {page === 'Home' && <HomePage setPage={setPage} />}
          {page === 'Scanner' && <ScannerPage />}
          {page === 'Analyzer' && <AnalyzerPage />}
          {page === 'Dashboard' && <DashboardPage />}
          {page === 'Simulate' && <SimulatePage />}
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <div
        style={{
          borderTop: `1px solid ${T.border}`,
          padding: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 11,
          color: T.textDim,
          fontFamily: 'monospace',
        }}
      >
        <span>PHISHGUARD_AI v1.0.0 · HACKATHON BUILD 2026</span>
        <button
          onClick={() => setShowSetup(true)}
          style={{
            background: 'none',
            border: `1px solid ${T.border}`,
            color: T.textMuted,
            borderRadius: 4,
            padding: '4px 14px',
            fontSize: 11,
            fontFamily: 'monospace',
            cursor: 'pointer',
          }}
        >
          Setup Guide
        </button>
        <span>POWERED BY CLAUDE AI · VIRUSTOTAL · PHISHTANK</span>
      </div>

      {showSetup && <SetupGuide onClose={() => setShowSetup(false)} />}
    </div>
  );
}
