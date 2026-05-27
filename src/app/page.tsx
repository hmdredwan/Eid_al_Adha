"use client";

import { useEffect, useRef, useState } from "react";

/* ─── SVG Icons ─── */
const MoonSVG = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none">
    <defs>
      <radialGradient id="moonGrad" cx="40%" cy="40%">
        <stop offset="0%" stopColor="#fff9e6" />
        <stop offset="60%" stopColor="#f0d080" />
        <stop offset="100%" stopColor="#c9a84c" />
      </radialGradient>
      <filter id="moonGlow">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    <circle cx="50" cy="50" r="38" fill="url(#moonGrad)" filter="url(#moonGlow)" />
    <circle cx="65" cy="38" r="30" fill="#0a0e1a" />
    <circle cx="28" cy="55" r="4" fill="rgba(0,0,0,0.12)" />
    <circle cx="38" cy="38" r="2.5" fill="rgba(0,0,0,0.1)" />
    <circle cx="22" cy="42" r="3" fill="rgba(0,0,0,0.08)" />
  </svg>
);

const StarSVG = ({ size = 16, color = "#f0d080" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
  </svg>
);

const LanternSVG = ({ color = "#c9390a" }: { color?: string }) => (
  <svg viewBox="0 0 60 100" width="60" height="100" fill="none">
    <rect x="20" y="0" width="20" height="6" rx="3" fill="#c9a84c" />
    <rect x="28" y="6" width="4" height="8" fill="#c9a84c" />
    <rect x="10" y="14" width="40" height="5" rx="2" fill="#c9a84c" />
    <rect x="10" y="79" width="40" height="5" rx="2" fill="#c9a84c" />
    <rect x="10" y="19" width="40" height="60" rx="8" fill={color} opacity="0.85" />
    <rect x="14" y="23" width="32" height="52" rx="5" fill={color} opacity="0.5" />
    <ellipse cx="30" cy="49" rx="10" ry="14" fill="rgba(255,220,100,0.45)" />
    <rect x="20" y="84" width="20" height="8" rx="3" fill="#c9a84c" />
    <rect x="27" y="92" width="6" height="8" rx="3" fill="#c9a84c" />
  </svg>
);

const KaabaIcon = () => (
  <svg viewBox="0 0 120 100" width="120" height="100" fill="none">
    <rect x="10" y="30" width="100" height="65" rx="2" fill="#1a1a2e" stroke="#c9a84c" strokeWidth="2" />
    <polygon points="10,30 60,5 110,30" fill="#2d2d44" stroke="#c9a84c" strokeWidth="1.5" />
    <rect x="45" y="65" width="30" height="30" rx="2" fill="#0a0a1a" stroke="#c9a84c" strokeWidth="1.5" />
    <rect x="15" y="45" width="90" height="8" fill="#c9a84c" opacity="0.7" />
    <rect x="15" y="75" width="90" height="3" fill="#c9a84c" opacity="0.4" />
    <rect x="15" y="81" width="90" height="3" fill="#c9a84c" opacity="0.4" />
  </svg>
);

/* ─── Particles ─── */
const Particles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars: { x: number; y: number; r: number; a: number; speed: number; twinkle: number }[] = [];
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.3,
        a: Math.random(),
        speed: Math.random() * 0.005 + 0.002,
        twinkle: Math.random() * Math.PI * 2,
      });
    }

    const shooters: { x: number; y: number; vx: number; vy: number; life: number; maxLife: number }[] = [];
    const addShooter = () => {
      shooters.push({
        x: Math.random() * canvas.width * 0.6,
        y: Math.random() * canvas.height * 0.4,
        vx: 4 + Math.random() * 3,
        vy: 2 + Math.random() * 2,
        life: 0,
        maxLife: 60 + Math.random() * 40,
      });
    };

    let frame = 0;
    let animId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;
      if (frame % 180 === 0) addShooter();

      stars.forEach((s) => {
        s.twinkle += s.speed;
        const alpha = 0.3 + 0.7 * Math.abs(Math.sin(s.twinkle));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,208,128,${alpha})`;
        ctx.fill();
      });

      shooters.forEach((sh, i) => {
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life++;
        const progress = sh.life / sh.maxLife;
        const alpha = 1 - progress;
        const grd = ctx.createLinearGradient(sh.x - sh.vx * 8, sh.y - sh.vy * 8, sh.x, sh.y);
        grd.addColorStop(0, `rgba(240,208,128,0)`);
        grd.addColorStop(1, `rgba(255,240,180,${alpha})`);
        ctx.beginPath();
        ctx.moveTo(sh.x - sh.vx * 8, sh.y - sh.vy * 8);
        ctx.lineTo(sh.x, sh.y);
        ctx.strokeStyle = grd;
        ctx.lineWidth = 2;
        ctx.stroke();
        if (sh.life >= sh.maxLife) shooters.splice(i, 1);
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", top: 0, left: 0, pointerEvents: "none", zIndex: 0 }}
    />
  );
};

/* ─── Floating Elements ─── */
const FloatingElements = () => {
  const items = ["🌸", "✨", "🌿", "⭐", "🌙", "💫", "🌺", "✦"];
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }}>
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            fontSize: `${12 + Math.random() * 16}px`,
            animation: `floatUp ${8 + Math.random() * 10}s linear ${Math.random() * 8}s infinite`,
            opacity: 0.5,
            bottom: "-5%",
          }}
        >
          {items[i % items.length]}
        </div>
      ))}
    </div>
  );
};

/* ─── Main Page ─── */
export default function Home() {
  const [visible, setVisible] = useState(false);
  const [showMsg, setShowMsg] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 200);
    const t2 = setTimeout(() => setShowMsg(true), 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <>
      <Particles />
      <FloatingElements />

      <main style={{
        position: "relative",
        zIndex: 2,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 20px 60px",
        background: "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 70%), radial-gradient(ellipse at 80% 80%, rgba(26,107,92,0.12) 0%, transparent 60%)",
      }}>

        {/* Top ornament line */}
        <div style={{
          width: "100%",
          maxWidth: "900px",
          height: "2px",
          background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
          marginBottom: "0",
        }} />

        {/* Header lanterns */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "clamp(20px, 5vw, 80px)",
          marginTop: "30px",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.8s ease",
        }}>
          {["#c9390a", "#1a6b5c", "#c9a84c"].map((color, i) => (
            <div key={i} style={{
              animation: `lanternSway ${2.5 + i * 0.4}s ease-in-out ${i * 0.3}s infinite`,
              transformOrigin: "top center",
            }}>
              <LanternSVG color={color} />
            </div>
          ))}
        </div>

        {/* Moon */}
        <div style={{
          width: "clamp(100px, 18vw, 180px)",
          height: "clamp(100px, 18vw, 180px)",
          marginTop: "clamp(10px, 3vw, 30px)",
          animation: visible ? "moonRise 1.2s cubic-bezier(0.22,1,0.36,1) 0.3s both" : "none",
          filter: "drop-shadow(0 0 30px rgba(201,168,76,0.5))",
          position: "relative",
        }}>
          <MoonSVG />
          {[1, 2].map((r) => (
            <div key={r} style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "2px solid rgba(201,168,76,0.3)",
              animation: `ripple 2.5s ease-out ${r * 0.8}s infinite`,
            }} />
          ))}
        </div>

        {/* Arabic greeting */}
        <div style={{
          fontFamily: "var(--font-amiri), serif",
          fontSize: "clamp(28px, 7vw, 72px)",
          color: "var(--gold-light)",
          textAlign: "center",
          letterSpacing: "4px",
          lineHeight: 1.3,
          animation: visible ? "fadeInDown 1s ease 0.6s both" : "none",
          textShadow: "0 0 30px rgba(201,168,76,0.5)",
          marginTop: "clamp(10px, 2vw, 20px)",
          direction: "rtl",
        }}>
          عيد الأضحى مبارك
        </div>

        {/* English title */}
        <h1 style={{
          fontFamily: "var(--font-cinzel), serif",
          fontSize: "clamp(22px, 5vw, 56px)",
          fontWeight: 700,
          background: "linear-gradient(135deg, var(--gold-dark) 0%, var(--gold-light) 40%, var(--gold) 60%, var(--gold-dark) 100%)",
          backgroundSize: "200% auto",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          animation: visible ? "fadeInDown 1s ease 0.8s both, shimmer 4s linear 2s infinite" : "none",
          textAlign: "center",
          letterSpacing: "clamp(2px, 1vw, 8px)",
          marginTop: "8px",
          textTransform: "uppercase",
        }}>
          Eid ul Adha Mubarak
        </h1>

        {/* Stars divider */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          margin: "clamp(16px, 3vw, 28px) 0",
          animation: visible ? "scaleIn 0.8s ease 1s both" : "none",
        }}>
          {[14, 10, 14, 10, 18, 10, 14, 10, 14].map((sz, i) => (
            <StarSVG key={i} size={sz} color={i === 4 ? "#f0d080" : "rgba(201,168,76,0.5)"} />
          ))}
        </div>

        {/* Main Wish Card */}
        <div style={{
          maxWidth: "780px",
          width: "100%",
          borderRadius: "24px",
          border: "1px solid rgba(201,168,76,0.3)",
          background: "linear-gradient(135deg, rgba(15,24,41,0.95) 0%, rgba(10,14,26,0.98) 100%)",
          backdropFilter: "blur(20px)",
          padding: "clamp(24px, 5vw, 56px)",
          textAlign: "center",
          animation: showMsg ? "fadeInUp 1s ease both, glowPulse 4s ease-in-out 2s infinite" : "none",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Corner ornaments */}
          {["top-left", "top-right", "bottom-left", "bottom-right"].map((pos, i) => (
            <div key={pos} style={{
              position: "absolute",
              top: i < 2 ? "12px" : "auto",
              bottom: i >= 2 ? "12px" : "auto",
              left: i % 2 === 0 ? "12px" : "auto",
              right: i % 2 === 1 ? "12px" : "auto",
              fontSize: "24px",
              opacity: 0.5,
              transform: i === 1 ? "scaleX(-1)" : i === 3 ? "scale(-1)" : i === 2 ? "scaleY(-1)" : "none",
            }}>
              ❧
            </div>
          ))}

          <div style={{
            position: "absolute",
            top: 0, left: 0, right: 0,
            height: "2px",
            background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
          }} />

          {/* Kaaba */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "20px",
            opacity: showMsg ? 1 : 0,
            transition: "opacity 0.8s ease 0.5s",
            filter: "drop-shadow(0 0 12px rgba(201,168,76,0.4))",
          }}>
            <KaabaIcon />
          </div>

          <p style={{
            fontFamily: "var(--font-amiri), serif",
            fontSize: "clamp(16px, 3vw, 26px)",
            color: "var(--cream)",
            lineHeight: 1.9,
            marginBottom: "24px",
          }}>
            May Allah accept your sacrifices, prayers, and devotion.<br />
            May this blessed day of <strong style={{ color: "var(--gold-light)" }}>Eid ul Adha</strong> fill your
            home with happiness, your heart with peace, and your life with Allah&apos;s infinite blessings.
          </p>

          <p style={{
            fontFamily: "var(--font-amiri), serif",
            fontSize: "clamp(14px, 2.5vw, 22px)",
            color: "rgba(253,246,227,0.75)",
            lineHeight: 1.8,
            marginBottom: "28px",
          }}>
            On this holy day of sacrifice, may the spirit of Ibrahim (AS) inspire us
            to surrender to Allah&apos;s will with complete trust and unwavering faith.<br />
            <span style={{ color: "var(--teal-light)", fontStyle: "italic" }}>
              &quot;Indeed, my prayer, my rites of sacrifice, my living and my dying are for Allah.&quot;
            </span>
            <br />
            <span style={{ fontSize: "0.85em", opacity: 0.6 }}>— Quran 6:162</span>
          </p>

          <div style={{
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)",
            margin: "24px 0",
          }} />

          <p style={{
            fontFamily: "var(--font-cinzel), serif",
            fontSize: "clamp(18px, 4vw, 36px)",
            color: "var(--gold-light)",
            fontWeight: 700,
            letterSpacing: "clamp(2px, 1vw, 6px)",
            textShadow: "0 0 20px rgba(201,168,76,0.5)",
            animation: "textGlow 3s ease-in-out infinite",
            marginBottom: "32px",
          }}>
            Eid Mubarak! 🌙
          </p>

          {/* Your Name */}
          <p style={{
            fontFamily: "var(--font-amiri), serif",
            fontSize: "clamp(17px, 3.2vw, 26px)",
            color: "#e8d5a3",
            fontWeight: 600,
            letterSpacing: "1px",
            opacity: 0.95,
          }}>
            — Md. Redwan Hossain
          </p>

          <div style={{
            bottom: 0, left: 0, right: 0, height: "2px", position: "absolute",
            background: "linear-gradient(90deg, transparent, var(--gold), transparent)"
          }} />
        </div>

        {/* Blessing pills */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          justifyContent: "center",
          marginTop: "clamp(24px, 4vw, 40px)",
          maxWidth: "780px",
          animation: showMsg ? "fadeInUp 1s ease 0.4s both" : "none",
        }}>
          {[
            { icon: "🕌", label: "Peace & Blessings" },
            { icon: "🌿", label: "Health & Happiness" },
            { icon: "⭐", label: "Faith & Gratitude" },
            { icon: "🌸", label: "Love & Unity" },
            { icon: "🤲", label: "Prayers Accepted" },
            { icon: "✨", label: "Joy & Prosperity" },
          ].map((item, i) => (
            <div key={i} style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              borderRadius: "50px",
              border: "1px solid rgba(201,168,76,0.3)",
              background: "rgba(201,168,76,0.06)",
              backdropFilter: "blur(10px)",
              fontFamily: "var(--font-amiri), serif",
              fontSize: "clamp(13px, 2vw, 17px)",
              color: "var(--cream)",
              transition: "all 0.3s ease",
              cursor: "default",
              animation: `bounce ${2 + i * 0.2}s ease-in-out ${i * 0.15}s infinite`,
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.15)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.7)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px) scale(1.05)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.06)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.3)";
                (e.currentTarget as HTMLElement).style.transform = "";
              }}
            >
              <span style={{ fontSize: "20px" }}>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          marginTop: "clamp(32px, 5vw, 56px)",
          textAlign: "center",
          animation: showMsg ? "fadeInUp 1s ease 0.8s both" : "none",
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            marginBottom: "16px",
          }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} style={{
                width: i === 2 ? "60px" : i === 1 || i === 3 ? "40px" : "20px",
                height: "1px",
                background: "var(--gold)",
                opacity: i === 2 ? 0.8 : 0.3,
              }} />
            ))}
          </div>
          <p style={{
            fontFamily: "var(--font-amiri), serif",
            fontSize: "clamp(13px, 2vw, 18px)",
            color: "rgba(253,246,227,0.4)",
            letterSpacing: "2px",
          }}>
            🌙 May Allah bless you and your family 🌙
          </p>
        </div>

      </main>

      <style jsx global>{`
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0.6; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }
        @keyframes moonRise {
          0% { opacity: 0; transform: translateY(30px) scale(0.8); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.6); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 30px rgba(201,168,76,0.2), 0 0 80px rgba(201,168,76,0.08); }
          50% { box-shadow: 0 0 50px rgba(201,168,76,0.4), 0 0 120px rgba(201,168,76,0.18); }
        }
        @keyframes textGlow {
          0%, 100% { text-shadow: 0 0 20px rgba(201,168,76,0.4); }
          50% { text-shadow: 0 0 40px rgba(201,168,76,0.9), 0 0 80px rgba(201,168,76,0.4); }
        }
        @keyframes lanternSway {
          0%, 100% { transform: rotate(-6deg); }
          50% { transform: rotate(6deg); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes ripple {
          0% { transform: scale(0.9); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>
    </>
  );
}