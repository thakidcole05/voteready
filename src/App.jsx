import { useState, useEffect, useCallback, useRef } from "react";
import { Shield, CheckCircle, AlertTriangle, MapPin, Users, Trophy, Calendar, FileText, Clock, Star, ChevronRight, ChevronLeft, Bell, Home, X, Check, Plus, Camera, Share2, Unlock, Navigation, Info, ExternalLink, Play, Radio, CircleDot, ChevronDown, ChevronUp, Zap, Target, Eye, BookOpen, Tv, Search, Map as MapIcon } from "lucide-react";

// --- Constants ---
const theme = {
    colors: {
        midnight: "#0D0F1C", deepNavy: "#141729", card: "#1A1D35", cardHover: "#222647",
        gold: "#F5A623", goldLight: "#FFD700", emerald: "#00C9A7", coral: "#FF6B6B",
        violet: "#8B5CF6", sky: "#38BDF8", white: "#FFFFFF", textPrimary: "#F0F0F5",
        textSecondary: "#9B9DB8", textMuted: "#6B6D85", border: "#2A2D4A",
        success: "#22C55E", warning: "#FBBF24", danger: "#EF4444",
    }
};

const upcomingElections = [
    { id: 1, type: "School Board", name: "District 4 School Board Election", date: "2026-03-15", location: "Columbus, GA", importance: "high" },
    { id: 2, type: "City Council", name: "City Council Ward 7 Special Election", date: "2026-04-08", location: "Columbus, GA", importance: "high" },
    { id: 3, type: "Primary", name: "State Primary Election", date: "2026-05-19", location: "Georgia", importance: "critical" },
    { id: 4, type: "Runoff", name: "Primary Runoff (if needed)", date: "2026-06-16", location: "Georgia", importance: "medium" },
    { id: 5, type: "General", name: "Midterm General Election", date: "2026-11-03", location: "Georgia", importance: "critical" },
];

const squadMembers = [
    { id: 1, name: "Marcus J.", avatar: "MJ", voted: true, streak: 12 },
    { id: 2, name: "Keisha W.", avatar: "KW", voted: true, streak: 8 },
    { id: 3, name: "DeAndre T.", avatar: "DT", voted: false, streak: 5 },
    { id: 4, name: "Aaliyah R.", avatar: "AR", voted: true, streak: 15 },
    { id: 5, name: "You", avatar: "ME", voted: true, streak: 10 },
];

const pollingLocations = [
    { id: 1, name: "MLK Jr. Community Center", address: "1234 Freedom Dr", waitTime: 12, distance: "0.8 mi", earlyVoting: true, hours: "7AM - 7PM" },
    { id: 2, name: "Carver Heights Library", address: "890 Heritage Blvd", waitTime: 35, distance: "1.2 mi", earlyVoting: true, hours: "7AM - 7PM" },
    { id: 3, name: "Faith Tabernacle Church", address: "456 Unity Ave", waitTime: 8, distance: "2.1 mi", earlyVoting: false, hours: "7AM - 7PM" },
    { id: 4, name: "South Columbus Rec Center", address: "2100 Victory Ln", waitTime: 22, distance: "3.4 mi", earlyVoting: true, hours: "7AM - 8PM" },
];

// --- Shared Components ---
const Badge = ({ children, color = theme.colors.gold, bg }) => (
    <span style={{ display: "inline-flex", alignItems: "center", padding: "3px 10px", borderRadius: 20, fontSize: 10, fontWeight: 700, letterSpacing: "0.6px", color, background: bg || `${color}18`, textTransform: "uppercase", whiteSpace: "nowrap" }}>{children}</span>
);

const ProgressBar = ({ value, max = 100, color = theme.colors.emerald, height = 6 }) => (
    <div style={{ width: "100%", height, borderRadius: height, background: `${theme.colors.white}08`, overflow: "hidden" }}>
        <div style={{ width: `${Math.min((value / max) * 100, 100)}%`, height: "100%", borderRadius: height, background: `linear-gradient(90deg, ${color}, ${color}CC)`, transition: "width 0.8s cubic-bezier(0.4, 0, 0.2, 1)" }} />
    </div>
);

const CountdownTimer = ({ targetDate }) => {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0 });
    useEffect(() => {
        const calc = () => { const diff = new Date(targetDate) - new Date(); if (diff <= 0) return { days: 0, hours: 0, mins: 0 }; return { days: Math.floor(diff / 86400000), hours: Math.floor((diff % 86400000) / 3600000), mins: Math.floor((diff % 3600000) / 60000) }; };
        setTimeLeft(calc()); const i = setInterval(() => setTimeLeft(calc()), 60000); return () => clearInterval(i);
    }, [targetDate]);
    return (<div style={{ display: "flex", gap: 14 }}>{[["days", timeLeft.days], ["hrs", timeLeft.hours], ["min", timeLeft.mins]].map(([label, val]) => (<div key={label} style={{ textAlign: "center" }}><div style={{ fontSize: 26, fontWeight: 800, color: theme.colors.gold, fontFamily: "'Instrument Serif', Georgia, serif", lineHeight: 1 }}>{val}</div><div style={{ fontSize: 9, color: theme.colors.textMuted, textTransform: "uppercase", letterSpacing: 1.2, marginTop: 3 }}>{label}</div></div>))}</div>);
};

const FeatureCard = ({ icon: Icon, title, description, color, onClick, badge, locked }) => {
    const [hovered, setHovered] = useState(false);
    return (<div onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{ background: hovered ? theme.colors.cardHover : theme.colors.card, borderRadius: 16, padding: 18, cursor: "pointer", border: `1px solid ${hovered ? color + '40' : theme.colors.border}`, position: "relative", overflow: "hidden", transition: "all 0.25s ease", transform: hovered ? "translateY(-2px)" : "translateY(0)" }}>
        <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, background: `radial-gradient(circle, ${color}10, transparent)`, transition: "opacity 0.3s", opacity: hovered ? 1 : 0.5 }} />
        {locked && <div style={{ position: "absolute", top: 12, right: 12 }}><Unlock size={14} color={theme.colors.textMuted} /></div>}
        {badge && <div style={{ position: "absolute", top: 10, right: 10 }}><Badge color={theme.colors.coral}>{badge}</Badge></div>}
        <div style={{ width: 42, height: 42, borderRadius: 12, background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}><Icon size={20} color={color} /></div>
        <div style={{ fontSize: 14, fontWeight: 700, color: theme.colors.textPrimary, marginBottom: 4 }}>{title}</div>
        <div style={{ fontSize: 11.5, color: theme.colors.textSecondary, lineHeight: 1.45 }}>{description}</div>
    </div>);
};

const SectionHeader = ({ title, subtitle, action }) => (<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 14, paddingTop: 4 }}><div><div style={{ fontSize: 17, fontWeight: 800, color: theme.colors.textPrimary, letterSpacing: "-0.3px" }}>{title}</div>{subtitle && <div style={{ fontSize: 11.5, color: theme.colors.textMuted, marginTop: 2 }}>{subtitle}</div>}</div>{action && <div style={{ fontSize: 12, color: theme.colors.gold, cursor: "pointer", fontWeight: 600 }}>{action}</div>}</div>);

const StatusPill = ({ status, label }) => { const colors = { good: theme.colors.success, warning: theme.colors.warning, danger: theme.colors.danger, info: theme.colors.sky }; const c = colors[status] || colors.info; return (<span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: 20, background: `${c}12`, fontSize: 11, fontWeight: 600, color: c }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: c, flexShrink: 0 }} />{label}</span>); };

const BackHeader = ({ title, onBack }) => (<div className="fade-in" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, paddingTop: 4 }}><div onClick={onBack} style={{ width: 36, height: 36, borderRadius: 10, background: theme.colors.card, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: `1px solid ${theme.colors.border}`, transition: "all 0.2s" }}><ChevronLeft size={18} color={theme.colors.textPrimary} /></div><div style={{ fontSize: 18, fontWeight: 800, color: theme.colors.textPrimary }}>{title}</div></div>);

// --- Screen Components ---

const HomeScreen = ({ setActiveSection, readinessScore }) => {
    const nextElection = upcomingElections[0];
    return (
        <div className="fade-in" style={{ paddingBottom: 20 }}>
            {/* Hero Card */}
            <div className="pulse-glow" style={{ background: `linear-gradient(145deg, ${theme.colors.deepNavy}, #1E1145 60%, #0D0F1C)`, borderRadius: 22, padding: 24, marginBottom: 22, position: "relative", overflow: "hidden", border: `1px solid ${theme.colors.violet}20` }}>
                <div style={{ position: "absolute", top: -50, right: -30, width: 180, height: 180, borderRadius: "50%", background: `radial-gradient(circle, ${theme.colors.gold}0A, transparent)` }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, position: "relative" }}>
                    <div><div style={{ fontSize: 10, color: theme.colors.gold, textTransform: "uppercase", letterSpacing: 2.5, fontWeight: 700, marginBottom: 8 }}>Next Election</div><div style={{ fontSize: 15, fontWeight: 700, color: theme.colors.textPrimary, marginBottom: 4, lineHeight: 1.3 }}>{nextElection.name}</div><div style={{ fontSize: 12, color: theme.colors.textSecondary }}>{new Date(nextElection.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</div></div>
                    <CountdownTimer targetDate={nextElection.date} />
                </div>
                <div style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                        <span style={{ fontSize: 11, color: theme.colors.textSecondary }}>Vote Readiness</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: theme.colors.gold }}>{readinessScore}%</span>
                    </div>
                    <ProgressBar value={readinessScore} color={theme.colors.gold} height={8} />
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><StatusPill status="good" label="Registered" /><StatusPill status="warning" label="ID Needs Update" /><StatusPill status="good" label="Polling Place Set" /></div>
            </div>

            <SectionHeader title="Quick Actions" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 24 }}>
                {[{ icon: Shield, label: "Check\nRegistration", color: theme.colors.emerald, section: "purgewatch" }, { icon: FileText, label: "Update\nID Info", color: theme.colors.gold, section: "idready" }, { icon: MapPin, label: "Find\nPolling Place", color: theme.colors.coral, section: "linetime" }].map((item, i) => (
                    <div key={i} onClick={() => setActiveSection(item.section)} style={{ background: theme.colors.card, borderRadius: 14, padding: 16, textAlign: "center", cursor: "pointer", border: `1px solid ${theme.colors.border}`, transition: "all 0.2s" }}>
                        <div style={{ width: 40, height: 40, borderRadius: 10, background: `${item.color}12`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}><item.icon size={20} color={item.color} /></div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: theme.colors.textSecondary, whiteSpace: "pre-line", lineHeight: 1.3 }}>{item.label}</div>
                    </div>))}
            </div>

            <SectionHeader title="Action Items" subtitle="Things that need your attention" />
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
                {[{ icon: AlertTriangle, text: "Your driver's license address doesn't match your voter registration", color: theme.colors.warning, action: "Fix Now", section: "idready" }, { icon: Calendar, text: "School Board election in 38 days — review candidates", color: theme.colors.sky, action: "View", section: "localvote" }, { icon: Users, text: "2 squad members haven't confirmed their voting plan", color: theme.colors.violet, action: "Nudge", section: "votesquad" }, { icon: Tv, text: "City Council meets Tuesday at 7PM — watch live on CCG-TV", color: theme.colors.coral, action: "Watch", section: "councilwatch" }].map((alert, i) => (
                    <div key={i} onClick={() => navigateTo(alert.section)} style={{ background: theme.colors.card, borderRadius: 14, padding: 14, display: "flex", alignItems: "center", gap: 12, cursor: "pointer", border: `1px solid ${theme.colors.border}`, transition: "border-color 0.2s" }}>
                        <div style={{ width: 36, height: 36, borderRadius: 10, background: `${alert.color}12`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><alert.icon size={18} color={alert.color} /></div>
                        <div style={{ flex: 1, fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.45 }}>{alert.text}</div>
                        <div style={{ fontSize: 11, color: alert.color, fontWeight: 700, whiteSpace: "nowrap" }}>{alert.action} →</div>
                    </div>))}
            </div>

            <SectionHeader title="All Features" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[{ icon: FileText, title: "ID Ready", color: theme.colors.gold, section: "idready", desc: "Document checklist & ID tracker" }, { icon: Shield, title: "PurgeWatch", color: theme.colors.emerald, section: "purgewatch", desc: "Registration status monitor", badge: "Active" }, { icon: CheckCircle, title: "Ballot Guide", color: theme.colors.sky, section: "ballotguide", desc: "Mail ballot completion help" }, { icon: Clock, title: "Wait Times", color: theme.colors.coral, section: "linetime", desc: "Live polling place lines" }, { icon: Calendar, title: "Local Elections", color: theme.colors.violet, section: "localvote", desc: "Never miss a local vote" }, { icon: Unlock, title: "Rights Restored", color: theme.colors.warning, section: "rightsrestored", desc: "Felony voting rights checker" }, { icon: MapPin, title: "Early Voting", color: theme.colors.sky, section: "earlyvote", desc: "Find early voting locations" }, { icon: Users, title: "Vote Squad", color: theme.colors.violet, section: "votesquad", desc: "Vote with your people" }, { icon: Trophy, title: "Civic Streak", color: theme.colors.goldLight, section: "civicstreak", desc: "Track your voting history" }, { icon: Star, title: "Election Day Prep", color: theme.colors.emerald, section: "voterready", desc: "Be 100% ready to vote" }, { icon: Tv, title: "Council Watch", color: theme.colors.coral, section: "councilwatch", desc: "Watch CCG-TV council meetings", badge: "Live" }].map((feat, i) => (
                    <FeatureCard key={i} icon={feat.icon} title={feat.title} description={feat.desc} color={feat.color} onClick={() => setActiveSection(feat.section)} badge={feat.badge} />
                ))}
            </div>
        </div>
    );
};

const IDReadyScreen = ({ onBack, documents, setDocuments, checklist, setChecklist }) => {
    const fileInputRef = useRef(null);
    const [expandedDoc, setExpandedDoc] = useState(null);

    const handleCameraClick = (docId) => { if (fileInputRef.current) { fileInputRef.current.setAttribute("data-target", docId); fileInputRef.current.click(); } };
    const handleFileChange = (e) => {
        const docId = parseInt(e.target.getAttribute("data-target"));
        const file = e.target.files && e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                setDocuments(prev => prev.map(doc => doc.id === docId ? { ...doc, photo: ev.target.result, status: "good", note: "Uploaded" } : doc));
            };
            reader.readAsDataURL(file);
        }
    };
    const handleRemovePhoto = (docId) => {
        setDocuments(prev => prev.map(doc => doc.id === docId ? { ...doc, photo: null, status: "warning", note: "Scan required" } : doc));
    };
    const toggleChecklist = (id) => setChecklist(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item));

    return (
        <div className="fade-in">
            <BackHeader title="ID Ready" onBack={onBack} />
            <input ref={fileInputRef} type="file" accept="image/*" capture="environment" onChange={handleFileChange} style={{ display: "none" }} />
            <div style={{ background: `linear-gradient(145deg, ${theme.colors.gold}0C, ${theme.colors.gold}04)`, borderRadius: 18, padding: 20, marginBottom: 20, border: `1px solid ${theme.colors.gold}18` }}>
                <div style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 10, color: theme.colors.gold, textTransform: "uppercase", letterSpacing: 2, fontWeight: 700, marginBottom: 6 }}>GA ID Requirements</div>
                    <div style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.55 }}>Valid photo ID required to vote in Georgia.</div>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><Badge color={theme.colors.success}>Free ID Available</Badge><Badge color={theme.colors.sky}>Photo ID Required</Badge></div>
            </div>
            <SectionHeader title="Your Documents" />
            {documents.map(doc => (
                <div key={doc.id} onClick={() => setExpandedDoc(expandedDoc === doc.id ? null : doc.id)} style={{ background: theme.colors.card, borderRadius: 14, padding: 16, marginBottom: 8, border: `1px solid ${theme.colors.border}`, cursor: "pointer" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{ width: 12, height: 12, borderRadius: "50%", background: doc.status === "good" ? theme.colors.success : doc.status === "warning" ? theme.colors.warning : theme.colors.danger }} />
                            <div>
                                <div style={{ fontSize: 13.5, fontWeight: 600, color: theme.colors.textPrimary }}>{doc.name}</div>
                                <div style={{ fontSize: 11, color: theme.colors.textMuted }}>{doc.note}</div>
                            </div>
                        </div>
                        <div style={{ display: "flex", gap: 10 }}>
                            {doc.photo && <X size={16} color={theme.colors.danger} onClick={(e) => { e.stopPropagation(); handleRemovePhoto(doc.id); }} />}
                            <Camera size={18} color={theme.colors.textMuted} onClick={(e) => { e.stopPropagation(); handleCameraClick(doc.id); }} />
                        </div>
                    </div>
                    {expandedDoc === doc.id && (
                        <div className="fade-in" style={{ marginTop: 12, borderTop: `1px solid ${theme.colors.border}`, paddingTop: 12 }}>
                            <div style={{ fontSize: 11.5, color: theme.colors.textSecondary, marginBottom: 12 }}>{doc.tips}</div>
                            {doc.photo ? (
                                <img src={doc.photo} style={{ width: "100%", borderRadius: 10, border: `1px solid ${theme.colors.border}` }} />
                            ) : (
                                <div onClick={(e) => { e.stopPropagation(); handleCameraClick(doc.id); }} style={{ height: 100, border: `2px dashed ${theme.colors.border}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: theme.colors.textMuted, fontSize: 11 }}>Tap to capture</div>
                            )}
                        </div>
                    )}
                </div>
            ))}
            <SectionHeader title="Checklist" />
            <div style={{ background: theme.colors.card, borderRadius: 14, padding: 4, border: `1px solid ${theme.colors.border}` }}>
                {checklist.map((item, i) => (
                    <div key={item.id} onClick={() => toggleChecklist(item.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", cursor: "pointer", borderBottom: i < checklist.length - 1 ? `1px solid ${theme.colors.border}` : "none" }}>
                        <div style={{ width: 22, height: 22, borderRadius: 6, background: item.done ? theme.colors.success : "transparent", border: `2px solid ${item.done ? theme.colors.success : theme.colors.textMuted}`, display: "flex", alignItems: "center", justifyContent: "center" }}>{item.done && <Check size={14} color="#fff" />}</div>
                        <span style={{ fontSize: 13, color: item.done ? theme.colors.textMuted : theme.colors.textPrimary }}>{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const PurgeWatchScreen = ({ onBack, lastChecked, setLastChecked }) => {
    const [checking, setChecking] = useState(false);
    const [monitoring, setMonitoring] = useState(true);
    return (
        <div className="fade-in">
            <BackHeader title="PurgeWatch" onBack={onBack} />
            <div style={{ background: `linear-gradient(145deg, ${theme.colors.emerald}10, transparent)`, borderRadius: 22, padding: 28, marginBottom: 20, textAlign: "center", border: `1px solid ${theme.colors.emerald}20` }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: `${theme.colors.emerald}15`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}><Shield size={36} color={theme.colors.emerald} /></div>
                <div style={{ fontSize: 22, fontWeight: 800, color: theme.colors.textPrimary, marginBottom: 6 }}>Registration Active</div>
                <div style={{ fontSize: 13, color: theme.colors.textSecondary, marginBottom: 16 }}>Verified in Muscogee County, GA</div>
                <StatusPill status="good" label="Verified & Active" />
                <div style={{ fontSize: 11, color: theme.colors.textMuted, marginTop: 14 }}>Last checked: {new Date(lastChecked).toLocaleDateString()}</div>
            </div>
            <div onClick={() => { setChecking(true); setTimeout(() => { setChecking(false); setLastChecked(new Date().toISOString()); }, 1500); }} style={{ background: checking ? theme.colors.card : theme.colors.emerald, borderRadius: 14, padding: 16, textAlign: "center", cursor: "pointer", marginBottom: 20, color: "#fff", fontWeight: 700 }}>
                {checking ? "Checking..." : "Verify Registry Now"}
            </div>
            <SectionHeader title="Monitoring" subtitle="Automated status checks" />
            <div style={{ background: theme.colors.card, borderRadius: 16, padding: 14, border: `1px solid ${theme.colors.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>Weekly Auto-Check</div>
                    <div style={{ fontSize: 11, color: theme.colors.textMuted }}>Every Monday at 9:00 AM</div>
                </div>
                <div onClick={() => setMonitoring(!monitoring)} style={{ width: 44, height: 24, borderRadius: 12, background: monitoring ? theme.colors.emerald : theme.colors.border, position: "relative", cursor: "pointer", transition: "0.2s" }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: monitoring ? 22 : 2, transition: "0.2s" }} />
                </div>
            </div>
        </div>
    );
};

const BallotGuideScreen = ({ onBack }) => {
    const steps = [
        { step: 1, title: "Request Your Ballot", desc: "Apply for absentee ballot at least 45 days before election", done: true },
        { step: 2, title: "Receive & Review", desc: "Check all candidate races and measures on your ballot", done: true },
        { step: 3, title: "Mark Your Ballot", desc: "Fill in bubbles completely, use black or blue ink only", done: false },
        { step: 4, title: "Sign the Envelope", desc: "Sign the outer envelope — signature MUST match your registration", done: false },
        { step: 5, title: "Witness / Notary", desc: "Georgia does not require a witness for absentee ballots", done: false },
        { step: 6, title: "Mail or Drop Off", desc: "Mail at least 7 days before election or use a drop box", done: false }
    ];
    return (
        <div className="fade-in">
            <BackHeader title="Ballot Guide" onBack={onBack} />
            <div style={{ background: `linear-gradient(135deg, ${theme.colors.sky}10, transparent)`, borderRadius: 16, padding: 18, marginBottom: 20, border: `1px solid ${theme.colors.sky}18` }}>
                <div style={{ fontSize: 10, color: theme.colors.sky, textTransform: "uppercase", letterSpacing: 2, fontWeight: 700, marginBottom: 8 }}>Georgia Mail Ballot Rules</div>
                <div style={{ fontSize: 12.5, color: theme.colors.textSecondary, lineHeight: 1.6 }}>Georgia requires an excuse to vote absentee by mail. Valid excuses include being 65+, physical disability, work schedule, or being away from your county.</div>
            </div>
            <SectionHeader title="Completion Steps" subtitle="Follow each step carefully" />
            <div style={{ position: "relative", paddingLeft: 24, marginBottom: 24 }}>
                <div style={{ position: "absolute", left: 11, top: 8, bottom: 8, width: 2, background: theme.colors.border }} />
                {steps.map((step, i) => (
                    <div key={i} className={`fade-in`} style={{ position: "relative", marginBottom: 14, paddingLeft: 24 }}>
                        <div style={{ position: "absolute", left: -13, top: 4, width: 22, height: 22, borderRadius: "50%", background: step.done ? theme.colors.success : theme.colors.card, border: step.done ? "none" : `2px solid ${theme.colors.border}`, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1 }}>
                            {step.done ? <Check size={12} color="#fff" /> : <span style={{ fontSize: 10, fontWeight: 700, color: theme.colors.textMuted }}>{step.step}</span>}
                        </div>
                        <div style={{ background: theme.colors.card, borderRadius: 12, padding: 14, border: `1px solid ${theme.colors.border}` }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: step.done ? theme.colors.textMuted : theme.colors.textPrimary }}>{step.title}</div>
                            <div style={{ fontSize: 11.5, color: theme.colors.textMuted, marginTop: 4, lineHeight: 1.45 }}>{step.desc}</div>
                        </div>
                    </div>
                ))}
            </div>
            <div style={{ background: `${theme.colors.warning}0D`, borderRadius: 16, padding: 18, border: `1px solid ${theme.colors.warning}18`, marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <AlertTriangle size={16} color={theme.colors.warning} />
                    <span style={{ fontSize: 13, fontWeight: 700, color: theme.colors.warning }}>Signature Matching Tips</span>
                </div>
                <div style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>Sign consistently with how you signed your voter registration. Ballots are rejected when signatures don't match.</div>
            </div>
            <div style={{ background: theme.colors.card, borderRadius: 16, padding: 18, border: `1px solid ${theme.colors.border}` }}>
                <SectionHeader title="Mail Timing Calculator" />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <div style={{ background: `${theme.colors.sky}08`, borderRadius: 10, padding: 14, textAlign: "center" }}>
                        <div style={{ fontSize: 20, fontWeight: 800, color: theme.colors.sky }}>Mar 1</div>
                        <div style={{ fontSize: 10, color: theme.colors.textMuted, marginTop: 3 }}>Last safe mail date</div>
                    </div>
                    <div style={{ background: `${theme.colors.coral}08`, borderRadius: 10, padding: 14, textAlign: "center" }}>
                        <div style={{ fontSize: 20, fontWeight: 800, color: theme.colors.coral }}>Mar 15</div>
                        <div style={{ fontSize: 10, color: theme.colors.textMuted, marginTop: 3 }}>Election deadline</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const RightsRestoredScreen = ({ onBack }) => {
    const [step, setStep] = useState(0);
    const questions = [
        { q: "What state were you convicted in?", options: ["Georgia", "Alabama", "Mississippi", "Florida", "Other"] },
        { q: "What type of conviction?", options: ["Felony", "Misdemeanor", "Federal Offense"] },
        { q: "Have you completed your full sentence?", options: ["Yes — all terms complete", "Still on probation/parole", "Not sure"] }
    ];
    return (
        <div className="fade-in">
            <BackHeader title="Rights Restored" onBack={onBack} />
            {step < questions.length ? (
                <div>
                    <div style={{ marginBottom: 24 }}>
                        <ProgressBar value={step + 1} max={questions.length} color={theme.colors.gold} height={4} />
                        <div style={{ fontSize: 11, color: theme.colors.textMuted, marginTop: 8 }}>Question {step + 1} of {questions.length}</div>
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: theme.colors.textPrimary, marginBottom: 24, lineHeight: 1.3 }}>{questions[step].q}</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        {questions[step].options.map((opt, i) => (
                            <div key={i} onClick={() => setStep(s => s + 1)} style={{ background: theme.colors.card, borderRadius: 14, padding: 16, border: `1px solid ${theme.colors.border}`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <span style={{ fontSize: 14, color: theme.colors.textPrimary }}>{opt}</span>
                                <ChevronRight size={16} color={theme.colors.textMuted} />
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="fade-in">
                    <div style={{ background: `linear-gradient(145deg, ${theme.colors.emerald}10, transparent)`, borderRadius: 22, padding: 28, textAlign: "center", marginBottom: 24, border: `1px solid ${theme.colors.emerald}20` }}>
                        <div style={{ width: 72, height: 72, borderRadius: "50%", background: `${theme.colors.emerald}15`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}><Unlock size={36} color={theme.colors.emerald} /></div>
                        <div style={{ fontSize: 24, fontWeight: 800, color: theme.colors.emerald, marginBottom: 8 }}>You CAN Vote!</div>
                        <div style={{ fontSize: 13, color: theme.colors.textSecondary, lineHeight: 1.6 }}>In Georgia, your voting rights are automatically restored once you've completed your full sentence.</div>
                    </div>
                    <SectionHeader title="Next Steps" subtitle="Get registered and ready" />
                    {[{ icon: FileText, title: "Register to Vote", desc: "Apply online or at your county elections office", color: theme.colors.gold }, { icon: Search, title: "Verify Eligibility", desc: "Confirm with your county's office", color: theme.colors.sky }].map((item, i) => (
                        <div key={i} style={{ background: theme.colors.card, borderRadius: 14, padding: 16, marginBottom: 10, border: `1px solid ${theme.colors.border}`, display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }}>
                            <div style={{ width: 40, height: 40, borderRadius: 10, background: `${item.color}12`, display: "flex", alignItems: "center", justifyContent: "center" }}><item.icon size={20} color={item.color} /></div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: 13, fontWeight: 600, color: theme.colors.textPrimary }}>{item.title}</div>
                                <div style={{ fontSize: 11, color: theme.colors.textMuted }}>{item.desc}</div>
                            </div>
                        </div>
                    ))}
                    <div onClick={() => setStep(0)} style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: theme.colors.gold, cursor: "pointer", fontWeight: 600 }}>← Start Over</div>
                </div>
            )}
        </div>
    );
};

const EarlyVoteScreen = ({ onBack }) => (
    <div className="fade-in">
        <BackHeader title="Early Voting" onBack={onBack} />
        <div style={{ background: `${theme.colors.sky}0D`, borderRadius: 16, padding: 18, marginBottom: 20, border: `1px solid ${theme.colors.sky}18` }}>
            <div style={{ fontSize: 10, color: theme.colors.sky, textTransform: "uppercase", letterSpacing: 2, fontWeight: 700, marginBottom: 8 }}>Georgia Early Voting</div>
            <div style={{ fontSize: 12.5, color: theme.colors.textSecondary, lineHeight: 1.6 }}>Georgia offers 17 days of early voting including two mandatory Saturdays.</div>
        </div>
        <SectionHeader title="Early Voting Locations" />
        {pollingLocations.filter(l => l.earlyVoting).map((loc, i) => (
            <div key={loc.id} style={{ background: theme.colors.card, borderRadius: 16, padding: 16, marginBottom: 10, border: `1px solid ${theme.colors.border}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: theme.colors.textPrimary }}>{loc.name}</div>
                        <div style={{ fontSize: 11.5, color: theme.colors.textMuted }}>{loc.address}</div>
                    </div>
                    <Badge color={theme.colors.sky}>{loc.distance}</Badge>
                </div>
                <div style={{ fontSize: 11.5, color: theme.colors.textSecondary }}>{loc.hours}</div>
            </div>
        ))}
    </div>
);

const CouncilWatchScreen = ({ onBack }) => {
    const programs = [
        { id: 1, title: "City Council Meeting", time: "7:00 PM", day: "Tuesdays", live: true, desc: "Full Columbus City Council sessions" },
        { id: 2, title: "PAC Meeting", time: "9:00 PM", day: "Tuesdays", live: false, desc: "Planning Advisory Commission" },
        { id: 3, title: "P.E.A.R.", time: "2:00 PM", day: "Weekdays", live: false, desc: "Public Education Awareness Report" }
    ];
    return (
        <div className="fade-in">
            <BackHeader title="Council Watch" onBack={onBack} />
            <div style={{ background: `linear-gradient(145deg, #1A0A0A, ${theme.colors.deepNavy})`, borderRadius: 22, padding: 22, marginBottom: 20, border: `1px solid ${theme.colors.coral}20` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: `${theme.colors.coral}15`, display: "flex", alignItems: "center", justifyContent: "center" }}><Tv size={24} color={theme.colors.coral} /></div>
                    <div>
                        <div style={{ fontSize: 16, fontWeight: 800, color: theme.colors.textPrimary }}>CCG-TV</div>
                        <div style={{ fontSize: 11.5, color: theme.colors.textSecondary }}>Columbus Government Access TV</div>
                    </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                    <a href="https://www.youtube.com/@CCGTV" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", padding: "10px 18px", borderRadius: 10, background: theme.colors.coral, color: "#fff", fontSize: 12, fontWeight: 700, textDecoration: "none" }}><Play size={14} fill="#fff" style={{ marginRight: 6 }} /> Watch Live</a>
                </div>
            </div>
            <SectionHeader title="Schedule" />
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {programs.map(p => (
                    <div key={p.id} style={{ background: theme.colors.card, borderRadius: 14, padding: 14, border: `1px solid ${p.live ? theme.colors.coral + '30' : theme.colors.border}` }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                            <span style={{ fontSize: 13, fontWeight: 700, color: theme.colors.textPrimary }}>{p.title}</span>
                            {p.live && <span style={{ padding: "1px 6px", borderRadius: 4, background: theme.colors.coral, fontSize: 8, fontWeight: 800, color: "#fff" }}>LIVE</span>}
                        </div>
                        <div style={{ fontSize: 11, color: theme.colors.textMuted }}>{p.day} · {p.time}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const LineTimeScreen = ({ onBack }) => {
    const [search, setSearch] = useState("");
    const [locating, setLocating] = useState(false);
    const [detectedLocation, setDetectedLocation] = useState(null);
    const [error, setError] = useState(null);
    const [reporting, setReporting] = useState(false);
    const [reported, setReported] = useState(false);

    const handleReport = () => {
        setReporting(true);
        setTimeout(() => {
            setReporting(false);
            setReported(true);
            setTimeout(() => setReported(false), 3000);
        }, 1500);
    };

    const detectLocation = () => {
        setLocating(true);
        setError(null);
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser");
            setLocating(false);
            return;
        }
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    const data = await res.json();
                    const city = data.address.city || data.address.town || data.address.village;
                    const state = data.address.state;
                    setDetectedLocation(`${city}, ${state}`);
                    setSearch(`${city}, ${state}`);
                } catch (err) {
                    setDetectedLocation(`${latitude.toFixed(3)}, ${longitude.toFixed(3)}`);
                }
                setLocating(false);
            },
            (err) => {
                setError("Location access denied. Please enter your address manually.");
                setLocating(false);
            }
        );
    };

    const googleSearchUrl = search
        ? `https://www.google.com/search?q=polling+places+near+${encodeURIComponent(search)}`
        : `https://www.google.com/search?q=my+polling+place`;

    return (
        <div className="fade-in">
            <BackHeader title="Wait Times" onBack={onBack} />
            <div style={{ background: theme.colors.card, borderRadius: 18, padding: 20, marginBottom: 24, border: `1px solid ${theme.colors.border}` }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: theme.colors.textPrimary, marginBottom: 12 }}>Find Polling Places</div>
                <div style={{ position: "relative", marginBottom: 12 }}>
                    <Search size={16} color={theme.colors.textMuted} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                    <input
                        type="text"
                        placeholder="Enter address or zip code..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{ width: "100%", background: theme.colors.deepNavy, border: `1px solid ${theme.colors.border}`, borderRadius: 12, padding: "12px 14px 12px 40px", color: theme.colors.textPrimary, fontSize: 13 }}
                    />
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                    <button
                        onClick={detectLocation}
                        disabled={locating}
                        style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: `${theme.colors.sky}15`, border: `1px solid ${theme.colors.sky}30`, borderRadius: 12, padding: "10px", color: theme.colors.sky, fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                    >
                        {locating ? <Clock size={16} className="spin" /> : <Navigation size={16} />}
                        {locating ? "Locating..." : "Detect My Location"}
                    </button>
                    <a
                        href={googleSearchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: `${theme.colors.gold}15`, border: `1px solid ${theme.colors.gold}30`, borderRadius: 12, padding: "10px", color: theme.colors.gold, fontSize: 12, fontWeight: 600, textDecoration: "none" }}
                    >
                        <ExternalLink size={16} /> Use Google Info
                    </a>
                </div>
                {error && <div style={{ fontSize: 11, color: theme.colors.danger, marginTop: 10, display: "flex", alignItems: "center", gap: 6 }}><AlertTriangle size={12} /> {error}</div>}
                {detectedLocation && <div style={{ fontSize: 11, color: theme.colors.success, marginTop: 10, display: "flex", alignItems: "center", gap: 6 }}><Check size={12} /> Detected: {detectedLocation}</div>}
            </div>

            <SectionHeader title="Nearby Locations" subtitle="Wait times are unofficial estimates" />
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
                {pollingLocations.map(loc => (
                    <div key={loc.id} style={{ background: theme.colors.card, borderRadius: 16, padding: 16, border: `1px solid ${theme.colors.border}` }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                            <div>
                                <div style={{ fontSize: 14, fontWeight: 700, color: theme.colors.textPrimary }}>{loc.name}</div>
                                <div style={{ fontSize: 11.5, color: theme.colors.textMuted, marginTop: 2 }}>{loc.address}</div>
                            </div>
                            <div style={{ textAlign: "right" }}>
                                <div style={{ fontSize: 18, fontWeight: 800, color: loc.waitTime < 15 ? theme.colors.success : loc.waitTime < 30 ? theme.colors.warning : theme.colors.danger }}>{loc.waitTime} min</div>
                                <div style={{ fontSize: 9, color: theme.colors.textMuted, textTransform: "uppercase" }}>Wait Time</div>
                            </div>
                        </div>
                        <div style={{ marginTop: 8, marginBottom: 12 }}>
                            <div style={{ fontSize: 10, color: theme.colors.textMuted, marginBottom: 4 }}>Predicted wait times</div>
                            <div style={{ display: "flex", gap: 2, alignItems: "flex-end", height: 24 }}>
                                {[8, 15, 25, 35, 30, 20, 12, 18, 28, 40, 35, 15].map((h, i) => (
                                    <div key={i} style={{ flex: 1, height: `${(h / 40) * 100}%`, borderRadius: 2, background: h <= 15 ? theme.colors.success + "50" : h <= 25 ? theme.colors.warning + "50" : theme.colors.danger + "50" }} />
                                ))}
                            </div>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: `1px solid ${theme.colors.white}05` }}>
                            <div style={{ display: "flex", gap: 12 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: theme.colors.textSecondary }}><MapPin size={12} /> {loc.distance}</div>
                                {loc.earlyVoting && <Badge color={theme.colors.emerald}>Early Voting</Badge>}
                            </div>
                            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.name + ' ' + loc.address)}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11, color: theme.colors.sky, fontWeight: 600, textDecoration: "none" }}>Directions →</a>
                        </div>
                    </div>
                ))}
            </div>
            <div
                onClick={handleReport}
                style={{
                    background: reported ? theme.colors.emerald : theme.colors.coral,
                    borderRadius: 14,
                    padding: 16,
                    textAlign: "center",
                    cursor: reporting ? "wait" : "pointer",
                    color: "#fff",
                    fontWeight: 700,
                    transition: "all 0.3s ease",
                    opacity: reporting ? 0.7 : 1
                }}
            >
                {reporting ? "Submitting Report..." : reported ? "Report Submitted! Thanks!" : "Report Wait Time"}
            </div>
        </div>
    );
};

const LocalVoteScreen = ({ onBack }) => (
    <div className="fade-in">
        <BackHeader title="Local Elections" onBack={onBack} />
        <SectionHeader title="Upcoming Elections" subtitle="Your personalized calendar" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
            {upcomingElections.map(election => {
                const daysUntil = Math.max(0, Math.ceil((new Date(election.date) - new Date()) / 86400000));
                const urgencyColor = daysUntil <= 30 ? theme.colors.coral : daysUntil <= 60 ? theme.colors.warning : theme.colors.emerald;
                return (
                    <div key={election.id} style={{ background: theme.colors.card, borderRadius: 16, padding: 16, border: `1px solid ${theme.colors.border}`, position: "relative", overflow: "hidden" }}>
                        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: urgencyColor }} />
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                            <div style={{ paddingLeft: 8 }}>
                                <Badge color={urgencyColor}>{election.type}</Badge>
                                <div style={{ fontSize: 14, fontWeight: 700, color: theme.colors.textPrimary, marginTop: 8 }}>{election.name}</div>
                                <div style={{ fontSize: 11.5, color: theme.colors.textMuted, marginTop: 4 }}>{new Date(election.date).toLocaleDateString()}</div>
                            </div>
                            <div style={{ textAlign: "center", padding: "4px 12px", borderRadius: 10, background: `${urgencyColor}10` }}>
                                <div style={{ fontSize: 20, fontWeight: 800, color: urgencyColor }}>{daysUntil}</div>
                                <div style={{ fontSize: 8, color: theme.colors.textMuted }}>DAYS</div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
        <div style={{ background: `${theme.colors.violet}0D`, borderRadius: 16, padding: 18, border: `1px solid ${theme.colors.violet}18`, marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: theme.colors.violet, marginBottom: 8 }}>💡 Why Local Elections Matter</div>
            <div style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>Local officials control police budgets, zoning, and schools — they affect your daily life more than federal politicians.</div>
        </div>
    </div>
);

const VoteSquadScreen = ({ onBack }) => {
    const [sharing, setSharing] = useState(false);
    const [carpoolRequested, setCarpoolRequested] = useState(false);
    const [showCarpoolModal, setShowCarpoolModal] = useState(false);

    const handleShare = () => {
        setSharing(true);
        setTimeout(() => setSharing(false), 2000);
    };

    return (
        <div className="fade-in">
            <BackHeader title="Vote Squad" onBack={onBack} />
            <CarpoolCoordinationModal isOpen={showCarpoolModal} onClose={() => setShowCarpoolModal(false)} />
            <div style={{ background: `linear-gradient(145deg, ${theme.colors.violet}15, ${theme.colors.sky}05)`, borderRadius: 22, padding: 24, marginBottom: 20, textAlign: "center", border: `1px solid ${theme.colors.violet}20` }}>
                <div style={{ fontSize: 10, color: theme.colors.violet, textTransform: "uppercase", letterSpacing: 2, fontWeight: 700, marginBottom: 10 }}>Squad Status</div>
                <div style={{ fontSize: 36, fontWeight: 800, color: theme.colors.textPrimary, fontFamily: "'Instrument Serif', serif" }}>4/5</div>
                <div style={{ fontSize: 13, color: theme.colors.textSecondary, marginBottom: 16 }}>members voted last election</div>
                <ProgressBar value={4} max={5} color={theme.colors.violet} height={8} />
            </div>
            <SectionHeader title="Squad Members" action="+ Invite" />
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
                {squadMembers.map(member => (
                    <div key={member.id} style={{ background: theme.colors.card, borderRadius: 14, padding: 14, border: `1px solid ${theme.colors.border}`, display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${theme.colors.violet}, ${theme.colors.sky})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700 }}>{member.avatar}</div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13.5, fontWeight: 600, color: theme.colors.textPrimary }}>{member.name}</div>
                            <div style={{ fontSize: 11, color: theme.colors.textMuted }}>{member.streak} election streak</div>
                        </div>
                        {member.voted ? <Badge color={theme.colors.success}>Voted</Badge> : <Badge color={theme.colors.coral}>Nudge</Badge>}
                    </div>
                ))}
            </div>
            <div style={{ background: theme.colors.card, borderRadius: 16, padding: 18, border: `1px solid ${theme.colors.border}`, marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                    <Navigation size={18} color={theme.colors.sky} />
                    <span style={{ fontSize: 14, fontWeight: 700, color: theme.colors.textPrimary }}>Carpool to the Polls</span>
                </div>
                <div style={{ fontSize: 12, color: theme.colors.textSecondary, marginBottom: 14, lineHeight: 1.5 }}>Coordinate rides with your squad. 3 members live near your polling place.</div>
                <div
                    onClick={() => {
                        setCarpoolRequested(true);
                        setShowCarpoolModal(true);
                    }}
                    style={{
                        display: "inline-flex",
                        padding: "10px 20px",
                        borderRadius: 10,
                        background: carpoolRequested ? theme.colors.emerald : theme.colors.sky,
                        color: "#fff",
                        fontSize: 13,
                        fontWeight: 700,
                        cursor: "pointer",
                        transition: "all 0.3s"
                    }}
                >
                    {carpoolRequested ? "Carpool Organized! ✅" : "Organize Carpool"}
                </div>
            </div>
            <div style={{ background: `linear-gradient(135deg, ${theme.colors.gold}0D, transparent)`, borderRadius: 16, padding: 20, textAlign: "center", border: `1px solid ${theme.colors.gold}18` }}>
                <Share2 size={24} color={theme.colors.gold} style={{ marginBottom: 10 }} />
                <div style={{ fontSize: 14, fontWeight: 700, color: theme.colors.textPrimary, marginBottom: 6 }}>Invite Friends</div>
                <div
                    onClick={handleShare}
                    style={{
                        display: "inline-flex",
                        padding: "10px 24px",
                        borderRadius: 10,
                        background: sharing ? theme.colors.emerald : theme.colors.gold,
                        color: theme.colors.midnight,
                        fontSize: 13,
                        fontWeight: 700,
                        cursor: "pointer",
                        transition: "all 0.3s"
                    }}
                >
                    {sharing ? "Link Copied! 📋" : "Share Link"}
                </div>
            </div>
        </div>
    );
};

const CivicStreakScreen = ({ onBack }) => {
    const history = [
        { name: "2024 Presidential General", voted: true, date: "Nov 5, 2024" },
        { name: "2024 Primary Election", voted: true, date: "May 21, 2024" },
        { name: "2022 Midterm General", voted: true, date: "Nov 8, 2022" },
        { name: "2020 Presidential General", voted: true, date: "Nov 3, 2020" }
    ];
    return (
        <div className="fade-in">
            <BackHeader title="Civic Streak" onBack={onBack} />
            <div style={{ background: `linear-gradient(145deg, ${theme.colors.gold}10, transparent)`, borderRadius: 22, padding: 28, textAlign: "center", border: `1px solid ${theme.colors.gold}20`, marginBottom: 24 }}>
                <div style={{ fontSize: 10, color: theme.colors.gold, textTransform: "uppercase", letterSpacing: 2 }}>Civic Score</div>
                <div style={{ fontSize: 56, fontWeight: 900, color: theme.colors.gold, fontFamily: "'Instrument Serif', serif" }}>92</div>
                <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 16 }}>
                    <div><div style={{ fontSize: 20, fontWeight: 800, color: theme.colors.emerald }}>12</div><div style={{ fontSize: 9, color: theme.colors.textMuted }}>TOTAL VOTES</div></div>
                    <div style={{ width: 1, background: theme.colors.border }} />
                    <div><div style={{ fontSize: 20, fontWeight: 800, color: theme.colors.violet }}>4</div><div style={{ fontSize: 9, color: theme.colors.textMuted }}>STREAK</div></div>
                </div>
            </div>
            <SectionHeader title="Voting History" />
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {history.map((v, i) => (
                    <div key={i} style={{ background: theme.colors.card, borderRadius: 12, padding: 14, border: `1px solid ${theme.colors.border}`, display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 30, height: 30, borderRadius: 8, background: `${theme.colors.success}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Check size={15} color={theme.colors.success} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 600 }}>{v.name}</div>
                            <div style={{ fontSize: 11, color: theme.colors.textMuted }}>{v.date}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const VoterReadyScreen = ({ onBack, checklist, setChecklist }) => {
    const toggle = (id) => setChecklist(prev => ({ ...prev, [id]: !prev[id] }));
    const sections = [
        { title: "Plan Your Visit", items: [{ id: "p1", text: "Confirm polling hours" }, { id: "p2", text: "Check transportation" }] },
        { title: "What to Bring", items: [{ id: "b1", text: "GA Photo ID" }, { id: "b2", text: "Sample Ballot" }] }
    ];
    const total = sections.reduce((acc, s) => acc + s.items.length, 0);
    const checkedCount = Object.values(checklist).filter(Boolean).length;

    return (
        <div className="fade-in">
            <BackHeader title="Election Day Prep" onBack={onBack} />
            <div style={{ background: theme.colors.card, borderRadius: 16, padding: 18, marginBottom: 20, border: `1px solid ${theme.colors.border}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>Preparation Progress</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: theme.colors.emerald }}>{checkedCount}/{total}</span>
                </div>
                <ProgressBar value={checkedCount} max={total} color={theme.colors.emerald} height={8} />
            </div>
            {sections.map(section => (
                <div key={section.title} style={{ marginBottom: 20 }}>
                    <SectionHeader title={section.title} />
                    <div style={{ background: theme.colors.card, borderRadius: 16, padding: 4, border: `1px solid ${theme.colors.border}` }}>
                        {section.items.map((item, i) => (
                            <div key={item.id} onClick={() => toggle(item.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", cursor: "pointer", borderBottom: i < section.items.length - 1 ? `1px solid ${theme.colors.border}` : "none" }}>
                                <div style={{ width: 22, height: 22, borderRadius: 6, background: checklist[item.id] ? theme.colors.emerald : "transparent", border: `2px solid ${checklist[item.id] ? theme.colors.emerald : theme.colors.textMuted}`, display: "flex", alignItems: "center", justifyContent: "center" }}>{checklist[item.id] && <Check size={14} color="#fff" />}</div>
                                <span style={{ fontSize: 13, color: checklist[item.id] ? theme.colors.textMuted : theme.colors.textPrimary, textDecoration: checklist[item.id] ? "line-through" : "none" }}>{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            <div style={{ background: `${theme.colors.coral}0D`, borderRadius: 16, padding: 18, border: `1px solid ${theme.colors.coral}18` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <Shield size={16} color={theme.colors.coral} />
                    <span style={{ fontSize: 13, fontWeight: 700, color: theme.colors.coral }}>Know Your Rights</span>
                </div>
                <div style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>You have the right to vote if you are in line when polls close. Call 866-OUR-VOTE for help.</div>
            </div>
        </div>
    );
};

const CarpoolCoordinationModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
    return (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(13, 15, 28, 0.95)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <div className="fade-in" style={{ background: theme.colors.card, width: "100%", maxWidth: 400, borderRadius: 24, padding: 24, border: `1px solid ${theme.colors.border}`, display: "flex", flexDirection: "column", gap: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: 18, fontWeight: 800 }}>Carpool Plan</div>
                    <div onClick={onClose} style={{ width: 32, height: 32, borderRadius: "50%", background: `${theme.colors.white}08`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><X size={18} /></div>
                </div>

                <div style={{ background: theme.colors.deepNavy, borderRadius: 16, height: 160, position: "relative", overflow: "hidden", border: `1px solid ${theme.colors.border}` }}>
                    {/* Mock Map Background */}
                    <div style={{ position: "absolute", inset: 0, opacity: 0.3, background: `repeating-linear-gradient(0deg, transparent, transparent 39px, ${theme.colors.border} 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, ${theme.colors.border} 40px)` }} />
                    <div style={{ position: "absolute", top: "50%", left: "50%", width: 120, height: 4, background: theme.colors.sky, borderRadius: 2, transform: "rotate(-20deg) translate(-50%, -50%)" }} />
                    {/* Markers */}
                    {[
                        { top: "40%", left: "30%", color: theme.colors.violet },
                        { top: "60%", left: "45%", color: theme.colors.emerald },
                        { top: "35%", left: "70%", color: theme.colors.gold },
                        { top: "50%", left: "50%", color: theme.colors.coral, label: "Polling Place" }
                    ].map((m, i) => (
                        <div key={i} style={{ position: "absolute", top: m.top, left: m.left, transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
                            <MapPin size={16} color={m.color} fill={m.color} />
                            {m.label && <div style={{ fontSize: 8, fontWeight: 700, background: m.color, color: "#fff", padding: "1px 4px", borderRadius: 4, marginTop: 2 }}>{m.label}</div>}
                        </div>
                    ))}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: theme.colors.textSecondary }}>Pickup Schedule</div>
                    {[
                        { name: "Marcus J.", time: "8:15 AM", status: "Confirmed" },
                        { name: "Keisha W.", time: "8:30 AM", status: "Joined" },
                        { name: "Aaliyah R.", time: "8:45 AM", status: "Joined" }
                    ].map((p, i) => (
                        <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: `${theme.colors.white}03`, padding: "10px 14px", borderRadius: 12 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <div style={{ width: 8, height: 8, borderRadius: "50%", background: theme.colors.sky }} />
                                <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                            </div>
                            <div style={{ textAlign: "right" }}>
                                <div style={{ fontSize: 12, fontWeight: 700, color: theme.colors.sky }}>{p.time}</div>
                                <div style={{ fontSize: 10, color: theme.colors.textMuted }}>{p.status}</div>
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    onClick={onClose}
                    style={{ background: theme.colors.sky, color: "#fff", padding: 14, borderRadius: 12, fontSize: 14, fontWeight: 700, border: "none", cursor: "pointer" }}
                >
                    Confirm Plan
                </button>
            </div>
        </div>
    );
};

// --- Main App Component ---
export default function VoteReady() {
    const [activeTab, setActiveTab] = useState("home");
    const [activeSection, setActiveSection] = useState(null);
    const scrollRef = useRef(null);

    // Persistent State
    const [documents, setDocuments] = useState([
        { id: 1, name: "Driver's License", status: "warning", note: "Address mismatch", photo: null, tips: "GA licenses with old addresses may require additional proof." },
        { id: 2, name: "Passport", status: "good", note: "On file", photo: null, tips: "US Passports are valid even if they expired after the last election." },
        { id: 3, name: "Voter ID Card", status: "good", note: "On file", photo: null, tips: "Free voter ID cards are available at any GA county registrar." },
    ]);
    const [checklist, setChecklist] = useState([
        { id: "c1", label: "Check status on GA MVP Portal", done: true },
        { id: "c2", label: "Confirm ID address matches registration", done: false },
        { id: "c3", label: "Locate nearest early voting site", done: false },
    ]);
    const [voterChecklist, setVoterChecklist] = useState({});
    const [purgeChecked, setPurgeChecked] = useState("2026-02-01T10:00:00");

    const goHome = () => { setActiveSection(null); setActiveTab("home"); };
    const navigateTo = (section) => { setActiveSection(section); if (scrollRef.current) scrollRef.current.scrollTop = 0; };

    const readinessScore = Math.round((documents.filter(d => d.status === "good").length / documents.length) * 50 + (checklist.filter(c => c.done).length / checklist.length) * 50);

    const renderContent = () => {
        if (activeSection) {
            switch (activeSection) {
                case "idready": return <IDReadyScreen onBack={goHome} documents={documents} setDocuments={setDocuments} checklist={checklist} setChecklist={setChecklist} />;
                case "purgewatch": return <PurgeWatchScreen onBack={goHome} lastChecked={purgeChecked} setLastChecked={setPurgeChecked} />;
                case "linetime": return <LineTimeScreen onBack={goHome} />;
                case "localvote": return <LocalVoteScreen onBack={goHome} />;
                case "votesquad": return <VoteSquadScreen onBack={goHome} />;
                case "civicstreak": return <CivicStreakScreen onBack={goHome} />;
                case "voterready": return <VoterReadyScreen onBack={goHome} checklist={voterChecklist} setChecklist={setVoterChecklist} />;
                case "ballotguide": return <BallotGuideScreen onBack={goHome} />;
                case "rightsrestored": return <RightsRestoredScreen onBack={goHome} />;
                case "earlyvote": return <EarlyVoteScreen onBack={goHome} />;
                case "councilwatch": return <CouncilWatchScreen onBack={goHome} />;
                default: return (<div><BackHeader title={activeSection} onBack={goHome} /><div style={{ padding: 20 }}>Feature coming soon: {activeSection}</div></div>);
            }
        }

        switch (activeTab) {
            case "home": return <HomeScreen setActiveSection={navigateTo} readinessScore={readinessScore} />;
            case "elections": return <LocalVoteScreen onBack={goHome} />;
            case "squad": return <VoteSquadScreen onBack={goHome} />;
            case "profile": return <CivicStreakScreen onBack={goHome} />;
            default: return <HomeScreen setActiveSection={navigateTo} readinessScore={readinessScore} />;
        }
    };

    return (
        <div style={{ background: theme.colors.midnight, minHeight: "100vh", color: theme.colors.textPrimary, maxWidth: 480, margin: "0 auto", position: "relative", display: "flex", flexDirection: "column" }}>
            <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=Instrument+Serif&display=swap" rel="stylesheet" />
            <style>{`
        .fade-in { animation: fadeIn 0.3s ease-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .pulse-glow { animation: pulseGlow 4s infinite alternate; }
        @keyframes pulseGlow { from { box-shadow: 0 0 0 rgba(139, 92, 246, 0); } to { box-shadow: 0 0 20px rgba(139, 92, 246, 0.1); } }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>

            {/* Header */}
            <div style={{ padding: "14px 20px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${theme.colors.border}`, background: `${theme.colors.midnight}F0`, backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 100 }}>
                <div onClick={goHome} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${theme.colors.gold}, ${theme.colors.emerald})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Shield size={16} color="#fff" />
                    </div>
                    <span style={{ fontSize: 16, fontWeight: 800 }}>VoteReady</span>
                </div>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: theme.colors.card, border: `1px solid ${theme.colors.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Bell size={18} color={theme.colors.textSecondary} />
                </div>
            </div>

            {/* Main Content */}
            <div ref={scrollRef} style={{ flex: 1, padding: "20px 16px 100px", overflowY: "auto" }}>
                {renderContent()}
            </div>

            {/* Bottom Nav */}
            <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, padding: "8px 16px 16px", background: `linear-gradient(to top, ${theme.colors.midnight}, ${theme.colors.midnight}F0 70%, transparent)`, zIndex: 100 }}>
                <div style={{ background: `${theme.colors.deepNavy}E8`, backdropFilter: "blur(16px)", borderRadius: 20, padding: "6px 4px", border: `1px solid ${theme.colors.border}`, display: "flex" }}>
                    {[
                        { id: "home", icon: Home, label: "Home" },
                        { id: "elections", icon: Calendar, label: "Elections" },
                        { id: "squad", icon: Users, label: "Squad" },
                        { id: "profile", icon: Trophy, label: "Score" }
                    ].map(tab => {
                        const isActive = activeTab === tab.id && !activeSection;
                        return (
                            <div key={tab.id} onClick={() => { setActiveTab(tab.id); setActiveSection(null); }} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "10px 4px", cursor: "pointer", color: isActive ? theme.colors.gold : theme.colors.textMuted, transition: "all 0.2s" }}>
                                <tab.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                                <span style={{ fontSize: 10, fontWeight: isActive ? 700 : 500 }}>{tab.label}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
