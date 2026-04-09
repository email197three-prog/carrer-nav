import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy, Star, TrendingUp, MapPin, BookOpen, Zap, ChevronRight,
  RefreshCw, MessageSquare, Map, ArrowRight, CheckCircle2, Award,
  BarChart3, DollarSign, Target,
} from "lucide-react";
import toast from "react-hot-toast";
import useAuthStore from "../store/authStore";

const STREAM_COLORS = {
  Technology:   { bg: "rgba(99,102,241,0.12)",  border: "rgba(99,102,241,0.25)",  text: "#818cf8", dot: "#6366f1" },
  Engineering:  { bg: "rgba(59,130,246,0.12)",  border: "rgba(59,130,246,0.25)",  text: "#60a5fa", dot: "#3b82f6" },
  Medical:      { bg: "rgba(16,185,129,0.12)",  border: "rgba(16,185,129,0.25)",  text: "#34d399", dot: "#10b981" },
  Business:     { bg: "rgba(245,158,11,0.12)",  border: "rgba(245,158,11,0.25)",  text: "#fbbf24", dot: "#f59e0b" },
  Law:          { bg: "rgba(239,68,68,0.12)",   border: "rgba(239,68,68,0.25)",   text: "#f87171", dot: "#ef4444" },
  Arts:         { bg: "rgba(236,72,153,0.12)",  border: "rgba(236,72,153,0.25)",  text: "#f472b6", dot: "#ec4899" },
  Education:    { bg: "rgba(20,184,166,0.12)",  border: "rgba(20,184,166,0.25)",  text: "#2dd4bf", dot: "#14b8a6" },
  Science:      { bg: "rgba(168,85,247,0.12)",  border: "rgba(168,85,247,0.25)",  text: "#c084fc", dot: "#a855f7" },
  Government:   { bg: "rgba(251,146,60,0.12)",  border: "rgba(251,146,60,0.25)",  text: "#fb923c", dot: "#f97316" },
  Media:        { bg: "rgba(34,211,238,0.12)",  border: "rgba(34,211,238,0.25)",  text: "#22d3ee", dot: "#06b6d4" },
  default:      { bg: "rgba(255,255,255,0.05)", border: "rgba(255,255,255,0.12)", text: "#94a3b8", dot: "#64748b" },
};

function getStreamStyle(stream) {
  return STREAM_COLORS[stream] || STREAM_COLORS.default;
}

function ConfidenceBar({ value, color, delay = 0 }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(value), delay + 300);
    return () => clearTimeout(t);
  }, [value, delay]);
  return (
    <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.07)" }}>
      <div className="h-full rounded-full transition-all duration-700 ease-out"
        style={{ width: `${w}%`, background: color }} />
    </div>
  );
}

function TopMatchCard({ prediction, rank }) {
  const s = getStreamStyle(prediction.stream);
  const meta = prediction.metadata || {};
  const conf = Math.round(prediction.confidence);
  const isTop = rank === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.08, duration: 0.4 }}
      className="relative rounded-2xl overflow-hidden"
      style={{
        background: isTop ? "rgba(255,127,14,0.05)" : "rgba(255,255,255,0.025)",
        border: isTop ? "1px solid rgba(255,127,14,0.25)" : "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {isTop && (
        <div className="absolute top-0 right-0 px-3 py-1.5 text-xs font-bold flex items-center gap-1 rounded-bl-xl"
          style={{ background: "rgba(255,127,14,0.2)", color: "#ff9d37" }}>
          <Trophy size={11} /> #1 Best Match
        </div>
      )}
      {isTop && (
        <div className="absolute -top-12 -left-12 w-40 h-40 rounded-full blur-3xl pointer-events-none opacity-15"
          style={{ background: "#ff7f0e" }} />
      )}

      <div className="relative p-5">
        <div className="flex items-start gap-4">
          {/* Rank badge */}
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 font-display font-bold text-xl"
            style={isTop
              ? { background: "rgba(255,127,14,0.2)", color: "#ff9d37", border: "1px solid rgba(255,127,14,0.3)" }
              : { background: s.bg, color: s.text, border: `1px solid ${s.border}` }}>
            {rank + 1}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <h3 className="font-display font-bold text-white text-lg leading-tight">
                  {prediction.career}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg mt-1.5"
                  style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}` }}>
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} />
                  {prediction.stream}
                </span>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="font-display font-bold text-2xl" style={{ color: isTop ? "#ff9d37" : s.text }}>
                  {conf}%
                </div>
                <div className="text-slate-500 text-xs">match score</div>
              </div>
            </div>

            <div className="mt-3 mb-3">
              <ConfidenceBar value={conf} color={isTop ? "#ff7f0e" : s.dot} delay={rank * 80} />
            </div>

            {meta.description && (
              <p className="text-slate-400 text-sm leading-relaxed mb-3 line-clamp-2">{meta.description}</p>
            )}

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              {meta.avg_salary_inr && (
                <div className="rounded-xl p-2 text-center" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <DollarSign size={12} className="mx-auto mb-0.5 text-emerald-400" />
                  <div className="text-xs font-semibold text-white truncate">{meta.avg_salary_inr}</div>
                  <div className="text-slate-600 text-[10px]">India Salary</div>
                </div>
              )}
              {meta.growth_rate && (
                <div className="rounded-xl p-2 text-center" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <TrendingUp size={12} className="mx-auto mb-0.5 text-violet-400" />
                  <div className="text-xs font-semibold text-white">{meta.growth_rate}</div>
                  <div className="text-slate-600 text-[10px]">Growth</div>
                </div>
              )}
              {(meta.job_locations || []).length > 0 && (
                <div className="rounded-xl p-2 text-center" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <MapPin size={12} className="mx-auto mb-0.5 text-sky-400" />
                  <div className="text-xs font-semibold text-white truncate">{meta.job_locations[0]}</div>
                  <div className="text-slate-600 text-[10px]">Top Location</div>
                </div>
              )}
            </div>

            {/* Skills */}
            {(meta.required_skills || []).length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {(meta.required_skills || []).slice(0, 4).map((skill, i) => (
                  <span key={i} className="text-xs px-2 py-0.5 rounded-lg text-slate-400"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MiniCard({ prediction, rank }) {
  const s = getStreamStyle(prediction.stream);
  const conf = Math.round(prediction.confidence);
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 + rank * 0.06 }}
      className="flex items-center gap-3 p-3.5 rounded-xl"
      style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)" }}
    >
      <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
        style={{ background: s.bg, color: s.text }}>
        {rank + 1}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-white text-sm font-medium truncate">{prediction.career}</div>
        <div className="text-xs mt-0.5" style={{ color: s.text }}>{prediction.stream}</div>
      </div>
      <div className="flex-shrink-0 text-right">
        <div className="font-mono text-sm font-bold" style={{ color: s.text }}>{conf}%</div>
      </div>
    </motion.div>
  );
}

export default function ResultsPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const [predictions, setPredictions] = useState([]);
  const [features, setFeatures] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("assessment_results");
    if (!stored) {
      toast.error("No results found. Please take the assessment first.");
      navigate("/assessment");
      return;
    }
    try {
      const parsed = JSON.parse(stored);
      const preds = parsed.predictions || [];
      if (!preds.length) {
        toast.error("No predictions in results. Please retake the assessment.");
        navigate("/assessment");
        return;
      }
      setPredictions(preds);
      setFeatures(parsed.features || null);
      setLoaded(true);
    } catch {
      toast.error("Failed to load results.");
      navigate("/assessment");
    }
  }, [navigate]);

  if (!loaded) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  const top = predictions[0];
  const rest = predictions.slice(1);
  const topConf = Math.round(top.confidence);
  const meta = top.metadata || {};

  return (
    <div className="pt-20 pb-24 min-h-screen">
      <div className="page-container max-w-5xl">

        {/* ── Hero ── */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-5 font-medium"
            style={{ background: "rgba(255,127,14,0.1)", border: "1px solid rgba(255,127,14,0.25)", color: "#ff9d37" }}>
            <Trophy size={14} /> Your Career Matches Are Ready
          </div>
          <h1 className="font-display font-bold text-4xl text-white mb-3">
            You're matched for{" "}
            <span style={{ color: "#ff9d37" }}>{top.career}</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Based on your psychometric profile across 43 dimensions — here are your top career matches ranked by compatibility across 105 career paths.
          </p>

          {/* Big confidence ring area */}
          <div className="flex items-center justify-center gap-8 mt-8 flex-wrap">
            <div className="text-center">
              <div className="font-display font-bold text-6xl mb-1" style={{ color: "#ff9d37" }}>{topConf}%</div>
              <div className="text-slate-400 text-sm">Top Match Score</div>
            </div>
            <div className="h-16 w-px hidden sm:block" style={{ background: "rgba(255,255,255,0.08)" }} />
            <div className="flex gap-6">
              {meta.avg_salary_inr && (
                <div className="text-center">
                  <div className="font-display font-bold text-xl text-emerald-400 mb-0.5">{meta.avg_salary_inr}</div>
                  <div className="text-slate-500 text-xs">Expected Salary</div>
                </div>
              )}
              {meta.growth_rate && (
                <div className="text-center">
                  <div className="font-display font-bold text-xl text-violet-400 mb-0.5">{meta.growth_rate}</div>
                  <div className="text-slate-500 text-xs">Job Growth</div>
                </div>
              )}
              <div className="text-center">
                <div className="font-display font-bold text-xl text-sky-400 mb-0.5">{top.stream}</div>
                <div className="text-slate-500 text-xs">Your Stream</div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ── Left: Top matches ── */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <BarChart3 size={16} style={{ color: "#ff9d37" }} />
              <h2 className="font-display font-semibold text-white">Top Career Matches</h2>
            </div>

            {predictions.slice(0, 3).map((p, i) => (
              <TopMatchCard key={i} prediction={p} rank={i} />
            ))}

            {rest.slice(2).length > 0 && (
              <div className="space-y-2 mt-4">
                <h3 className="font-display font-semibold text-slate-400 text-sm mb-3 flex items-center gap-2">
                  <Star size={13} /> Other strong matches
                </h3>
                {rest.slice(2).map((p, i) => (
                  <MiniCard key={i} prediction={p} rank={i + 3} />
                ))}
              </div>
            )}
          </div>

          {/* ── Right: Actions + Skills ── */}
          <div className="space-y-4">

            {/* Quick actions */}
            <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <div className="rounded-2xl p-5" style={{ background: "rgba(255,127,14,0.05)", border: "1px solid rgba(255,127,14,0.2)" }}>
                <h3 className="font-display font-semibold text-white mb-4 text-sm flex items-center gap-2">
                  <Zap size={14} style={{ color: "#ff9d37" }} /> Next Steps
                </h3>
                <div className="space-y-2.5">
                  <Link to="/chat"
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white transition-all hover:scale-[1.02]"
                    style={{ background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.25)" }}>
                    <span className="flex items-center gap-2"><MessageSquare size={14} className="text-violet-400" /> Ask AI about {top.career}</span>
                    <ArrowRight size={13} className="text-violet-400" />
                  </Link>
                  <Link to="/roadmap"
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white transition-all hover:scale-[1.02]"
                    style={{ background: "rgba(20,184,166,0.12)", border: "1px solid rgba(20,184,166,0.25)" }}>
                    <span className="flex items-center gap-2"><Map size={14} className="text-teal-400" /> View my career roadmap</span>
                    <ArrowRight size={13} className="text-teal-400" />
                  </Link>
                  {isAuthenticated && (
                    <Link to="/dashboard"
                      className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white transition-all hover:scale-[1.02]"
                      style={{ background: "rgba(255,127,14,0.12)", border: "1px solid rgba(255,127,14,0.25)" }}>
                      <span className="flex items-center gap-2"><Target size={14} style={{ color: "#ff9d37" }} /> Go to Dashboard</span>
                      <ArrowRight size={13} style={{ color: "#ff9d37" }} />
                    </Link>
                  )}
                  <Link to="/assessment"
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 transition-all hover:text-white"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <span className="flex items-center gap-2"><RefreshCw size={14} /> Retake assessment</span>
                    <ChevronRight size={13} />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Top career deep-dive */}
            {(meta.required_skills || meta.nice_to_have || (meta.courses || []).length > 0) && (
              <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                <div className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <h3 className="font-display font-semibold text-white mb-4 text-sm flex items-center gap-2">
                    <Award size={14} className="text-amber-400" /> Skills for {top.career}
                  </h3>

                  {(meta.required_skills || []).length > 0 && (
                    <div className="mb-3">
                      <p className="text-slate-500 text-xs uppercase tracking-wider mb-2">Must-have Skills</p>
                      <div className="flex flex-wrap gap-1.5">
                        {meta.required_skills.map((s, i) => (
                          <span key={i} className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-lg text-emerald-300"
                            style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)" }}>
                            <CheckCircle2 size={9} /> {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {(meta.nice_to_have || []).length > 0 && (
                    <div className="mb-3">
                      <p className="text-slate-500 text-xs uppercase tracking-wider mb-2">Nice to Have</p>
                      <div className="flex flex-wrap gap-1.5">
                        {meta.nice_to_have.map((s, i) => (
                          <span key={i} className="text-xs px-2 py-0.5 rounded-lg text-slate-400"
                            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {(meta.courses || []).length > 0 && (
                    <div>
                      <p className="text-slate-500 text-xs uppercase tracking-wider mb-2">Recommended Courses</p>
                      <div className="space-y-2">
                        {meta.courses.slice(0, 3).map((c, i) => (
                          <a key={i} href={c.url} target="_blank" rel="noopener noreferrer"
                            className="flex items-center justify-between gap-2 text-xs px-3 py-2 rounded-lg hover:text-white transition-colors"
                            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                            <span className="flex items-center gap-1.5 text-slate-300">
                              <BookOpen size={10} className="text-sky-400 flex-shrink-0" />
                              {c.name}
                            </span>
                            {c.free && (
                              <span className="text-emerald-400 font-medium flex-shrink-0">Free</span>
                            )}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Auth CTA for guests */}
            {!isAuthenticated && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                <div className="rounded-2xl p-5 text-center"
                  style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)" }}>
                  <div className="text-3xl mb-2">🔒</div>
                  <p className="text-slate-300 text-sm font-medium mb-1">Save your results forever</p>
                  <p className="text-slate-500 text-xs mb-3">Create a free account to track history, generate a roadmap, and get AI guidance.</p>
                  <Link to="/register" className="btn-primary text-sm py-2.5 w-full justify-center">
                    Create free account
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
