import { useState, createContext, useContext, useCallback } from "react";

// ─── Google Fonts ─────────────────────────────────────────────────────────────
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap";
document.head.appendChild(fontLink);

// ─── STYLES ───────────────────────────────────────────────────────────────────
const styles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #0a0a0f; }

  .rb-root {
    min-height: 100vh;
    background: #0a0a0f;
    color: #e8e4dc;
    font-family: 'DM Sans', sans-serif;
    display: flex;
    flex-direction: column;
  }

  /* ── Topbar ── */
  .rb-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 2rem;
    height: 56px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    background: rgba(10,10,15,0.95);
    backdrop-filter: blur(12px);
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .rb-logo {
    font-family: 'DM Serif Display', serif;
    font-size: 1.25rem;
    color: #e8e4dc;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .rb-logo-dot {
    width: 8px; height: 8px;
    background: #c8a96e;
    border-radius: 50%;
    animation: pulse 2s ease-in-out infinite;
  }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }

  .rb-topbar-actions { display: flex; gap: 8px; }
  .rb-btn {
    padding: 7px 16px;
    border-radius: 6px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
    border: none;
  }
  .rb-btn-ghost {
    background: transparent;
    color: #9a9590;
    border: 1px solid rgba(255,255,255,0.1);
  }
  .rb-btn-ghost:hover { background: rgba(255,255,255,0.05); color: #e8e4dc; }
  .rb-btn-gold {
    background: #c8a96e;
    color: #0a0a0f;
  }
  .rb-btn-gold:hover { background: #d4b87e; transform: translateY(-1px); }
  .rb-btn-danger {
    background: transparent;
    color: #e05555;
    border: 1px solid rgba(224,85,85,0.25);
    padding: 4px 10px;
    font-size: 12px;
  }
  .rb-btn-danger:hover { background: rgba(224,85,85,0.1); }
  .rb-btn-sm {
    padding: 5px 12px;
    font-size: 12px;
    border: 1px solid rgba(200,169,110,0.3);
    background: transparent;
    color: #c8a96e;
    border-radius: 5px;
  }
  .rb-btn-sm:hover { background: rgba(200,169,110,0.08); }

  /* ── Main layout ── */
  .rb-main {
    display: grid;
    grid-template-columns: 440px 1fr;
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }
  @media (max-width: 900px) {
    .rb-main { grid-template-columns: 1fr; }
    .rb-preview-panel { display: none; }
  }

  /* ── Form Panel ── */
  .rb-form-panel {
    background: #0e0e16;
    border-right: 1px solid rgba(255,255,255,0.06);
    overflow-y: auto;
    height: calc(100vh - 56px);
  }
  .rb-form-panel::-webkit-scrollbar { width: 4px; }
  .rb-form-panel::-webkit-scrollbar-track { background: transparent; }
  .rb-form-panel::-webkit-scrollbar-thumb { background: rgba(200,169,110,0.2); border-radius: 2px; }

  /* ── Section nav tabs ── */
  .rb-nav {
    display: flex;
    gap: 2px;
    padding: 16px 20px 0;
    overflow-x: auto;
  }
  .rb-nav::-webkit-scrollbar { display: none; }
  .rb-nav-tab {
    padding: 7px 14px;
    border-radius: 6px 6px 0 0;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    border: none;
    background: transparent;
    color: #6b6762;
    transition: all 0.15s;
    white-space: nowrap;
    letter-spacing: 0.02em;
    font-family: 'DM Sans', sans-serif;
  }
  .rb-nav-tab:hover { color: #a09890; background: rgba(255,255,255,0.03); }
  .rb-nav-tab.active {
    background: rgba(200,169,110,0.08);
    color: #c8a96e;
    border: 1px solid rgba(200,169,110,0.15);
    border-bottom: 1px solid transparent;
  }

  /* ── Form body ── */
  .rb-form-body {
    padding: 20px;
    animation: slideIn 0.2s ease;
  }
  @keyframes slideIn { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }

  .rb-section-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.1rem;
    color: #e8e4dc;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .rb-section-title::after {
    content: '';
    flex: 1;
    height: 1px;
    background: rgba(255,255,255,0.06);
  }

  /* ── Fields ── */
  .rb-field { margin-bottom: 14px; }
  .rb-label {
    display: block;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #6b6762;
    margin-bottom: 5px;
  }
  .rb-input, .rb-textarea {
    width: 100%;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 6px;
    padding: 9px 12px;
    color: #e8e4dc;
    font-family: 'DM Sans', sans-serif;
    font-size: 13.5px;
    transition: border-color 0.15s, background 0.15s;
    outline: none;
  }
  .rb-input:focus, .rb-textarea:focus {
    border-color: rgba(200,169,110,0.4);
    background: rgba(200,169,110,0.03);
  }
  .rb-input.error { border-color: rgba(224,85,85,0.5); }
  .rb-textarea { resize: vertical; min-height: 80px; line-height: 1.5; }
  .rb-error-text { font-size: 11px; color: #e05555; margin-top: 3px; }

  .rb-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .rb-row-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }

  /* ── Repeatable card ── */
  .rb-card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 8px;
    padding: 14px;
    margin-bottom: 12px;
    position: relative;
    transition: border-color 0.15s;
  }
  .rb-card:hover { border-color: rgba(255,255,255,0.1); }
  .rb-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  .rb-card-num {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #c8a96e;
    background: rgba(200,169,110,0.08);
    padding: 2px 8px;
    border-radius: 4px;
  }

  /* ── Skills grid ── */
  .rb-skills-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 10px;
  }
  .rb-skill-tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 10px;
    background: rgba(200,169,110,0.07);
    border: 1px solid rgba(200,169,110,0.2);
    border-radius: 20px;
    font-size: 12.5px;
    color: #c8a96e;
    animation: popIn 0.2s ease;
  }
  @keyframes popIn { from{opacity:0;transform:scale(0.85)} to{opacity:1;transform:scale(1)} }
  .rb-skill-remove {
    background: none;
    border: none;
    cursor: pointer;
    color: #c8a96e;
    opacity: 0.5;
    font-size: 14px;
    line-height: 1;
    padding: 0;
    transition: opacity 0.15s;
  }
  .rb-skill-remove:hover { opacity: 1; }
  .rb-skill-input-row {
    display: flex;
    gap: 8px;
  }
  .rb-skill-input-row .rb-input { flex: 1; }

  /* ── Add section button ── */
  .rb-add-btn {
    width: 100%;
    padding: 10px;
    border: 1px dashed rgba(200,169,110,0.2);
    border-radius: 7px;
    background: transparent;
    color: #c8a96e;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.15s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-top: 4px;
  }
  .rb-add-btn:hover {
    border-color: rgba(200,169,110,0.4);
    background: rgba(200,169,110,0.04);
  }

  /* ── Preview Panel ── */
  .rb-preview-panel {
    background: #13131b;
    overflow-y: auto;
    height: calc(100vh - 56px);
    padding: 32px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .rb-preview-panel::-webkit-scrollbar { width: 4px; }
  .rb-preview-panel::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); }

  .rb-preview-label {
    font-size: 10px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #4a4845;
    margin-bottom: 16px;
    align-self: flex-start;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .rb-preview-label::before {
    content: '';
    width: 24px;
    height: 1px;
    background: #4a4845;
  }

  /* ─── Resume Document ─── */
  .rb-resume {
    width: 100%;
    max-width: 680px;
    background: #ffffff;
    color: #1a1a1a;
    font-family: 'DM Sans', sans-serif;
    border-radius: 3px;
    overflow: hidden;
    box-shadow: 0 20px 80px rgba(0,0,0,0.6);
    transition: all 0.3s;
  }
  .rb-resume-header {
    background: #1a1a2e;
    padding: 32px 40px 28px;
    color: #fff;
  }
  .rb-resume-name {
    font-family: 'DM Serif Display', serif;
    font-size: 2rem;
    line-height: 1.1;
    color: #fff;
    margin-bottom: 4px;
  }
  .rb-resume-title {
    font-size: 13px;
    color: rgba(200,169,110,0.9);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-bottom: 14px;
  }
  .rb-resume-contact {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 18px;
    font-size: 11.5px;
    color: rgba(255,255,255,0.55);
  }
  .rb-resume-contact span { display: flex; align-items: center; gap: 4px; }

  .rb-resume-body {
    display: grid;
    grid-template-columns: 1fr 260px;
    gap: 0;
  }
  .rb-resume-main { padding: 24px 28px; }
  .rb-resume-sidebar {
    background: #f7f6f3;
    padding: 24px 22px;
    border-left: 1px solid #eee;
  }

  .rb-rs-heading {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #c8a96e;
    margin-bottom: 12px;
    padding-bottom: 6px;
    border-bottom: 2px solid #c8a96e;
    display: inline-block;
  }
  .rb-rs-section { margin-bottom: 22px; }

  /* Experience / Project entries */
  .rb-rs-entry { margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid #efefef; }
  .rb-rs-entry:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
  .rb-rs-entry-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1px;
  }
  .rb-rs-role { font-size: 13.5px; font-weight: 600; color: #1a1a1a; }
  .rb-rs-date { font-size: 10.5px; color: #888; white-space: nowrap; margin-left: 8px; font-family: 'Space Mono', monospace; }
  .rb-rs-company { font-size: 12px; color: #c8a96e; font-weight: 500; margin-bottom: 5px; }
  .rb-rs-desc {
    font-size: 11.5px;
    color: #555;
    line-height: 1.6;
    white-space: pre-line;
  }
  .rb-rs-bullets { padding-left: 14px; margin-top: 4px; }
  .rb-rs-bullets li { font-size: 11.5px; color: #555; line-height: 1.6; margin-bottom: 2px; }

  /* Education */
  .rb-rs-edu-degree { font-size: 13px; font-weight: 600; color: #1a1a1a; }
  .rb-rs-edu-school { font-size: 12px; color: #c8a96e; font-weight: 500; margin: 1px 0; }
  .rb-rs-edu-meta { font-size: 11px; color: #888; display: flex; gap: 10px; margin-top: 2px; }

  /* Skills sidebar */
  .rb-rs-skill-group { margin-bottom: 14px; }
  .rb-rs-skill-category { font-size: 10.5px; font-weight: 600; color: #888; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 5px; }
  .rb-rs-skill-list { display: flex; flex-wrap: wrap; gap: 4px; }
  .rb-rs-skill-chip {
    font-size: 10.5px;
    padding: 2px 8px;
    background: #fff;
    border: 1px solid #e0dbd0;
    border-radius: 3px;
    color: #444;
  }

  /* Summary */
  .rb-rs-summary { font-size: 12px; color: #555; line-height: 1.7; margin-bottom: 20px; font-style: italic; border-left: 2px solid #c8a96e; padding-left: 12px; }

  /* Empty state */
  .rb-empty { color: #bbb; font-size: 12px; font-style: italic; }

  /* Mobile preview toggle */
  .rb-mobile-preview-btn {
    display: none;
    margin: 12px 20px;
    width: calc(100% - 40px);
  }
  @media(max-width:900px) {
    .rb-mobile-preview-btn { display: flex; }
    .rb-preview-panel.mobile-visible { display: flex; }
    .rb-preview-panel { display: none; }
  }

  /* Progress bar */
  .rb-progress { padding: 0 20px 16px; }
  .rb-progress-label { font-size: 11px; color: #6b6762; margin-bottom: 6px; display: flex; justify-content: space-between; }
  .rb-progress-bar { height: 3px; background: rgba(255,255,255,0.06); border-radius: 2px; overflow: hidden; }
  .rb-progress-fill { height: 100%; background: linear-gradient(90deg, #c8a96e, #e4c48a); border-radius: 2px; transition: width 0.4s ease; }
`;

// ─── INJECT STYLES ─────────────────────────────────────────────────────────────
const styleEl = document.createElement("style");
styleEl.textContent = styles;
document.head.appendChild(styleEl);

// ─── INITIAL DATA ─────────────────────────────────────────────────────────────
const INITIAL = {
  personal: {
    name: "Alexandra Chen",
    title: "Senior Software Engineer",
    email: "alex.chen@email.com",
    phone: "+1 (415) 555-0182",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexchen",
    website: "alexchen.dev",
    summary: "Results-driven software engineer with 6+ years building scalable distributed systems. Led cross-functional teams to ship products used by 10M+ users. Passionate about clean architecture and developer experience.",
  },
  education: [
    { id: 1, degree: "B.S. Computer Science", school: "UC Berkeley", year: "2018", gpa: "3.9 / 4.0", location: "Berkeley, CA" },
  ],
  experience: [
    {
      id: 1,
      role: "Senior Software Engineer",
      company: "Stripe",
      location: "San Francisco, CA",
      startDate: "Jan 2021",
      endDate: "Present",
      description: "• Architected high-throughput payment processing pipeline handling $2B+/day\n• Led a team of 5 engineers to migrate legacy monolith to microservices (40% latency reduction)\n• Implemented real-time fraud detection system reducing chargebacks by 28%",
    },
    {
      id: 2,
      role: "Software Engineer",
      company: "Airbnb",
      location: "San Francisco, CA",
      startDate: "Jun 2018",
      endDate: "Dec 2020",
      description: "• Built search ranking algorithm improving booking conversion by 15%\n• Developed host onboarding flow serving 2M+ new hosts annually\n• Contributed to open-source Airflow plugins (2,000+ GitHub stars)",
    },
  ],
  skills: {
    languages: ["TypeScript", "Python", "Go", "Rust"],
    frameworks: ["React", "Node.js", "FastAPI", "Kubernetes"],
    tools: ["AWS", "PostgreSQL", "Redis", "Terraform"],
  },
  projects: [
    {
      id: 1,
      name: "OpenVault",
      tech: "Go · PostgreSQL · gRPC",
      link: "github.com/alexchen/openvault",
      description: "Open-source secrets management platform with zero-knowledge encryption. 1,200+ GitHub stars.",
    },
    {
      id: 2,
      name: "QueryLens",
      tech: "Python · LangChain · React",
      link: "querylens.dev",
      description: "AI-powered SQL query optimiser that reduces query execution time by up to 70% using LLM-based analysis.",
    },
  ],
};

// ─── CONTEXT ─────────────────────────────────────────────────────────────────
const ResumeCtx = createContext(null);

const useResume = () => useContext(ResumeCtx);

const ResumeProvider = ({ children }) => {
  const [data, setData] = useState(INITIAL);
  const [activeSection, setActiveSection] = useState("personal");
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  const updatePersonal = useCallback((field, value) => {
    setData(d => ({ ...d, personal: { ...d.personal, [field]: value } }));
  }, []);

  const addEntry = useCallback((section) => {
    setData(d => ({
      ...d,
      [section]: [
        ...d[section],
        { id: Date.now(), ...(section === "education"
          ? { degree: "", school: "", year: "", gpa: "", location: "" }
          : section === "experience"
          ? { role: "", company: "", location: "", startDate: "", endDate: "", description: "" }
          : { name: "", tech: "", link: "", description: "" }
        )}
      ]
    }));
  }, []);

  const updateEntry = useCallback((section, id, field, value) => {
    setData(d => ({
      ...d,
      [section]: d[section].map(e => e.id === id ? { ...e, [field]: value } : e)
    }));
  }, []);

  const removeEntry = useCallback((section, id) => {
    setData(d => ({ ...d, [section]: d[section].filter(e => e.id !== id) }));
  }, []);

  const addSkill = useCallback((category, skill) => {
    if (!skill.trim()) return;
    setData(d => ({
      ...d,
      skills: { ...d.skills, [category]: [...(d.skills[category] || []), skill.trim()] }
    }));
  }, []);

  const removeSkill = useCallback((category, idx) => {
    setData(d => ({
      ...d,
      skills: { ...d.skills, [category]: d.skills[category].filter((_, i) => i !== idx) }
    }));
  }, []);

  // Completion score
  const score = (() => {
    let pts = 0;
    const p = data.personal;
    if (p.name) pts += 15; if (p.email) pts += 10; if (p.title) pts += 10;
    if (p.summary) pts += 10; if (p.phone) pts += 5; if (p.location) pts += 5;
    if (data.education.length) pts += 15;
    if (data.experience.length) pts += 20;
    if (Object.values(data.skills).flat().length) pts += 10;
    return Math.min(100, pts);
  })();

  return (
    <ResumeCtx.Provider value={{
      data, activeSection, setActiveSection, showMobilePreview, setShowMobilePreview,
      updatePersonal, addEntry, updateEntry, removeEntry, addSkill, removeSkill, score
    }}>
      {children}
    </ResumeCtx.Provider>
  );
};

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

// Field
const Field = ({ label, children }) => (
  <div className="rb-field">
    <label className="rb-label">{label}</label>
    {children}
  </div>
);

// ValidatedInput
const Input = ({ value, onChange, placeholder, error, type = "text" }) => (
  <>
    <input
      type={type}
      className={`rb-input${error ? " error" : ""}`}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
    />
    {error && <p className="rb-error-text">{error}</p>}
  </>
);

const Textarea = ({ value, onChange, placeholder, rows = 4 }) => (
  <textarea
    className="rb-textarea"
    value={value}
    onChange={e => onChange(e.target.value)}
    placeholder={placeholder}
    rows={rows}
  />
);

// ── Personal Section ─────────────────────────────────────────────────────────
const PersonalForm = () => {
  const { data, updatePersonal } = useResume();
  const p = data.personal;
  const [errors, setErrors] = useState({});

  const validate = (field, val) => {
    if (field === "email" && val && !/\S+@\S+\.\S+/.test(val)) {
      setErrors(e => ({ ...e, email: "Enter a valid email" }));
    } else {
      setErrors(e => { const n = { ...e }; delete n[field]; return n; });
    }
  };

  const handle = (field) => (val) => {
    updatePersonal(field, val);
    validate(field, val);
  };

  return (
    <>
      <p className="rb-section-title">Personal Info</p>
      <Field label="Full Name *">
        <Input value={p.name} onChange={handle("name")} placeholder="Jane Smith" />
      </Field>
      <Field label="Professional Title *">
        <Input value={p.title} onChange={handle("title")} placeholder="Senior Software Engineer" />
      </Field>
      <div className="rb-row">
        <Field label="Email *">
          <Input value={p.email} onChange={handle("email")} placeholder="jane@email.com" error={errors.email} />
        </Field>
        <Field label="Phone">
          <Input value={p.phone} onChange={handle("phone")} placeholder="+1 555-0100" />
        </Field>
      </div>
      <div className="rb-row">
        <Field label="Location">
          <Input value={p.location} onChange={handle("location")} placeholder="San Francisco, CA" />
        </Field>
        <Field label="LinkedIn">
          <Input value={p.linkedin} onChange={handle("linkedin")} placeholder="linkedin.com/in/..." />
        </Field>
      </div>
      <Field label="Website / Portfolio">
        <Input value={p.website} onChange={handle("website")} placeholder="yoursite.dev" />
      </Field>
      <Field label="Professional Summary">
        <Textarea value={p.summary} onChange={handle("summary")} placeholder="2–3 sentences highlighting your expertise, impact, and goals..." rows={4} />
      </Field>
    </>
  );
};

// ── Education Section ─────────────────────────────────────────────────────────
const EducationForm = () => {
  const { data, addEntry, updateEntry, removeEntry } = useResume();

  return (
    <>
      <p className="rb-section-title">Education</p>
      {data.education.map((edu, i) => (
        <div key={edu.id} className="rb-card">
          <div className="rb-card-header">
            <span className="rb-card-num">#{i + 1}</span>
            <button className="rb-btn rb-btn-danger" onClick={() => removeEntry("education", edu.id)}>Remove</button>
          </div>
          <Field label="Degree / Certificate *">
            <Input value={edu.degree} onChange={v => updateEntry("education", edu.id, "degree", v)} placeholder="B.S. Computer Science" />
          </Field>
          <Field label="School / University *">
            <Input value={edu.school} onChange={v => updateEntry("education", edu.id, "school", v)} placeholder="MIT" />
          </Field>
          <div className="rb-row">
            <Field label="Graduation Year">
              <Input value={edu.year} onChange={v => updateEntry("education", edu.id, "year", v)} placeholder="2024" />
            </Field>
            <Field label="GPA (optional)">
              <Input value={edu.gpa} onChange={v => updateEntry("education", edu.id, "gpa", v)} placeholder="3.8 / 4.0" />
            </Field>
          </div>
          <Field label="Location">
            <Input value={edu.location} onChange={v => updateEntry("education", edu.id, "location", v)} placeholder="Cambridge, MA" />
          </Field>
        </div>
      ))}
      <button className="rb-add-btn" onClick={() => addEntry("education")}>
        <span style={{fontSize:"18px", lineHeight:1}}>+</span> Add Education
      </button>
    </>
  );
};

// ── Experience Section ────────────────────────────────────────────────────────
const ExperienceForm = () => {
  const { data, addEntry, updateEntry, removeEntry } = useResume();

  return (
    <>
      <p className="rb-section-title">Experience</p>
      {data.experience.map((exp, i) => (
        <div key={exp.id} className="rb-card">
          <div className="rb-card-header">
            <span className="rb-card-num">#{i + 1}</span>
            <button className="rb-btn rb-btn-danger" onClick={() => removeEntry("experience", exp.id)}>Remove</button>
          </div>
          <Field label="Job Title *">
            <Input value={exp.role} onChange={v => updateEntry("experience", exp.id, "role", v)} placeholder="Software Engineer" />
          </Field>
          <div className="rb-row">
            <Field label="Company *">
              <Input value={exp.company} onChange={v => updateEntry("experience", exp.id, "company", v)} placeholder="Google" />
            </Field>
            <Field label="Location">
              <Input value={exp.location} onChange={v => updateEntry("experience", exp.id, "location", v)} placeholder="New York, NY" />
            </Field>
          </div>
          <div className="rb-row">
            <Field label="Start Date">
              <Input value={exp.startDate} onChange={v => updateEntry("experience", exp.id, "startDate", v)} placeholder="Jan 2022" />
            </Field>
            <Field label="End Date">
              <Input value={exp.endDate} onChange={v => updateEntry("experience", exp.id, "endDate", v)} placeholder="Present" />
            </Field>
          </div>
          <Field label="Description / Bullets">
            <Textarea value={exp.description} onChange={v => updateEntry("experience", exp.id, "description", v)} placeholder="• Describe your key contributions and achievements&#10;• Quantify impact where possible&#10;• Use action verbs" rows={5} />
          </Field>
        </div>
      ))}
      <button className="rb-add-btn" onClick={() => addEntry("experience")}>
        <span style={{fontSize:"18px", lineHeight:1}}>+</span> Add Experience
      </button>
    </>
  );
};

// ── Skills Section ────────────────────────────────────────────────────────────
const SkillsForm = () => {
  const { data, addSkill, removeSkill } = useResume();
  const [inputs, setInputs] = useState({ languages: "", frameworks: "", tools: "" });

  const categories = [
    { key: "languages", label: "Languages" },
    { key: "frameworks", label: "Frameworks & Libraries" },
    { key: "tools", label: "Tools & Platforms" },
  ];

  const handleAdd = (cat) => {
    if (inputs[cat].trim()) {
      addSkill(cat, inputs[cat]);
      setInputs(s => ({ ...s, [cat]: "" }));
    }
  };

  const handleKey = (cat) => (e) => {
    if (e.key === "Enter") { e.preventDefault(); handleAdd(cat); }
  };

  return (
    <>
      <p className="rb-section-title">Skills</p>
      {categories.map(({ key, label }) => (
        <div key={key} className="rb-card">
          <label className="rb-label" style={{marginBottom:"10px", display:"block"}}>{label}</label>
          <div className="rb-skills-grid">
            {(data.skills[key] || []).map((skill, i) => (
              <span key={i} className="rb-skill-tag">
                {skill}
                <button className="rb-skill-remove" onClick={() => removeSkill(key, i)}>×</button>
              </span>
            ))}
          </div>
          <div className="rb-skill-input-row">
            <input
              className="rb-input"
              value={inputs[key]}
              onChange={e => setInputs(s => ({ ...s, [key]: e.target.value }))}
              onKeyDown={handleKey(key)}
              placeholder={`Add ${label.toLowerCase()}…`}
            />
            <button className="rb-btn rb-btn-sm" onClick={() => handleAdd(key)}>Add</button>
          </div>
        </div>
      ))}
    </>
  );
};

// ── Projects Section ──────────────────────────────────────────────────────────
const ProjectsForm = () => {
  const { data, addEntry, updateEntry, removeEntry } = useResume();

  return (
    <>
      <p className="rb-section-title">Projects</p>
      {data.projects.map((proj, i) => (
        <div key={proj.id} className="rb-card">
          <div className="rb-card-header">
            <span className="rb-card-num">#{i + 1}</span>
            <button className="rb-btn rb-btn-danger" onClick={() => removeEntry("projects", proj.id)}>Remove</button>
          </div>
          <Field label="Project Name *">
            <Input value={proj.name} onChange={v => updateEntry("projects", proj.id, "name", v)} placeholder="My Awesome Project" />
          </Field>
          <div className="rb-row">
            <Field label="Tech Stack">
              <Input value={proj.tech} onChange={v => updateEntry("projects", proj.id, "tech", v)} placeholder="React · Node.js · MongoDB" />
            </Field>
            <Field label="Link">
              <Input value={proj.link} onChange={v => updateEntry("projects", proj.id, "link", v)} placeholder="github.com/..." />
            </Field>
          </div>
          <Field label="Description">
            <Textarea value={proj.description} onChange={v => updateEntry("projects", proj.id, "description", v)} placeholder="What does this project do? What was your role and impact?" rows={3} />
          </Field>
        </div>
      ))}
      <button className="rb-add-btn" onClick={() => addEntry("projects")}>
        <span style={{fontSize:"18px", lineHeight:1}}>+</span> Add Project
      </button>
    </>
  );
};

// ─── RESUME PREVIEW ───────────────────────────────────────────────────────────
const ResumePreview = () => {
  const { data } = useResume();
  const { personal: p, education, experience, skills, projects } = data;
  const allSkills = Object.values(skills).flat();

  return (
    <div className="rb-resume">
      {/* Header */}
      <div className="rb-resume-header">
        <div className="rb-resume-name">{p.name || "Your Name"}</div>
        {p.title && <div className="rb-resume-title">{p.title}</div>}
        <div className="rb-resume-contact">
          {p.email && <span>✉ {p.email}</span>}
          {p.phone && <span>· {p.phone}</span>}
          {p.location && <span>◎ {p.location}</span>}
          {p.linkedin && <span>in {p.linkedin}</span>}
          {p.website && <span>↗ {p.website}</span>}
        </div>
      </div>

      {/* Body */}
      <div className="rb-resume-body">
        {/* Main column */}
        <div className="rb-resume-main">
          {/* Summary */}
          {p.summary && (
            <div className="rb-rs-section">
              <div className="rb-rs-summary">{p.summary}</div>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div className="rb-rs-section">
              <div className="rb-rs-heading">Experience</div>
              {experience.map(exp => (
                <div key={exp.id} className="rb-rs-entry">
                  <div className="rb-rs-entry-top">
                    <div className="rb-rs-role">{exp.role || "Job Title"}</div>
                    {(exp.startDate || exp.endDate) && (
                      <div className="rb-rs-date">{exp.startDate}{exp.startDate && exp.endDate ? " – " : ""}{exp.endDate}</div>
                    )}
                  </div>
                  <div className="rb-rs-company">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</div>
                  {exp.description && <div className="rb-rs-desc">{exp.description}</div>}
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="rb-rs-section">
              <div className="rb-rs-heading">Projects</div>
              {projects.map(proj => (
                <div key={proj.id} className="rb-rs-entry">
                  <div className="rb-rs-entry-top">
                    <div className="rb-rs-role">{proj.name || "Project Name"}</div>
                    {proj.tech && <div className="rb-rs-date" style={{fontFamily:"'Space Mono',monospace",fontSize:"9.5px"}}>{proj.tech}</div>}
                  </div>
                  {proj.link && <div className="rb-rs-company">{proj.link}</div>}
                  {proj.description && <div className="rb-rs-desc">{proj.description}</div>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="rb-resume-sidebar">
          {/* Education */}
          {education.length > 0 && (
            <div className="rb-rs-section">
              <div className="rb-rs-heading">Education</div>
              {education.map(edu => (
                <div key={edu.id} style={{marginBottom:"14px"}}>
                  <div className="rb-rs-edu-degree">{edu.degree || "Degree"}</div>
                  <div className="rb-rs-edu-school">{edu.school}</div>
                  <div className="rb-rs-edu-meta">
                    {edu.year && <span>{edu.year}</span>}
                    {edu.gpa && <span>GPA {edu.gpa}</span>}
                  </div>
                  {edu.location && <div style={{fontSize:"10.5px", color:"#aaa", marginTop:"1px"}}>{edu.location}</div>}
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {allSkills.length > 0 && (
            <div className="rb-rs-section">
              <div className="rb-rs-heading">Skills</div>
              {Object.entries(skills).map(([cat, list]) =>
                list.length > 0 ? (
                  <div key={cat} className="rb-rs-skill-group">
                    <div className="rb-rs-skill-category">{cat}</div>
                    <div className="rb-rs-skill-list">
                      {list.map((s, i) => <span key={i} className="rb-rs-skill-chip">{s}</span>)}
                    </div>
                  </div>
                ) : null
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
const TABS = [
  { id: "personal", label: "Personal" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
];

const App = () => {
  const { activeSection, setActiveSection, score, showMobilePreview, setShowMobilePreview } = useResume();

  const renderForm = () => {
    switch (activeSection) {
      case "personal": return <PersonalForm />;
      case "education": return <EducationForm />;
      case "experience": return <ExperienceForm />;
      case "skills": return <SkillsForm />;
      case "projects": return <ProjectsForm />;
      default: return null;
    }
  };

  return (
    <div className="rb-root">
      {/* Topbar */}
      <header className="rb-topbar">
        <div className="rb-logo">
          <span className="rb-logo-dot" />
          ResumeForge
        </div>
        <div className="rb-topbar-actions">
          <button className="rb-btn rb-btn-ghost" onClick={() => window.print?.()}>Export PDF</button>
          <button className="rb-btn rb-btn-gold">Download</button>
        </div>
      </header>

      <div className="rb-main">
        {/* Form Panel */}
        <div className="rb-form-panel">
          {/* Progress */}
          <div className="rb-progress" style={{paddingTop:"16px"}}>
            <div className="rb-progress-label">
              <span>Profile completeness</span>
              <span style={{color:"#c8a96e", fontFamily:"'Space Mono',monospace"}}>{score}%</span>
            </div>
            <div className="rb-progress-bar">
              <div className="rb-progress-fill" style={{width:`${score}%`}} />
            </div>
          </div>

          {/* Section Tabs */}
          <nav className="rb-nav">
            {TABS.map(tab => (
              <button
                key={tab.id}
                className={`rb-nav-tab${activeSection === tab.id ? " active" : ""}`}
                onClick={() => setActiveSection(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Mobile preview toggle */}
          <button
            className="rb-btn rb-btn-ghost rb-mobile-preview-btn"
            onClick={() => setShowMobilePreview(s => !s)}
          >
            {showMobilePreview ? "◀ Back to form" : "👁 Preview resume"}
          </button>

          {/* Form content */}
          <div className="rb-form-body" key={activeSection}>
            {renderForm()}
          </div>
        </div>

        {/* Preview Panel */}
        <div className={`rb-preview-panel${showMobilePreview ? " mobile-visible" : ""}`}>
          <div className="rb-preview-label">Live Preview</div>
          <ResumePreview />
        </div>
      </div>
    </div>
  );
};

export default function ResumeBuilder() {
  return (
    <ResumeProvider>
      <App />
    </ResumeProvider>
  );
}
