import { useState, useEffect, useRef, useCallback } from "react";

// ─── CONFIG ──────────────────────────────────────────────────────────────────
const ADMIN_PASSWORD = "admin123";
const STORAGE_KEY = "promptvault_prompts";

const CATEGORIES = [
  "All", "Anime", "Cyberpunk", "Dark Aesthetic", "Cinematic",
  "Fantasy", "Streetwear", "AI Girl", "AI Boy", "Photography",
  "Korean Style", "Realistic", "Mobile Wallpaper"
];

// ─── PARTICLES ───────────────────────────────────────────────────────────────
function Particles() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    const pts = Array.from({ length: 55 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      dx: (Math.random() - 0.5) * 0.25,
      dy: (Math.random() - 0.5) * 0.25,
      o: Math.random() * 0.45 + 0.1
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pts.forEach(p => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168,85,247,${p.o})`; ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > w) p.dx *= -1;
        if (p.y < 0 || p.y > h) p.dy *= -1;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, opacity: 0.55 }} />;
}

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Ic = {
  Search: () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  Copy: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>,
  Heart: ({ f }) => <svg width="13" height="13" viewBox="0 0 24 24" fill={f ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  Eye: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  X: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Download: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  Plus: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Lock: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  Trash: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/></svg>,
  Edit: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Shield: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  ImgPlaceholder: () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  Sparkles: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l1.88 5.74L20 10l-6.12.26L12 21l-1.88-5.74L4 14l6.12-.26z"/></svg>,
  LogOut: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
};

// ─── TOAST ───────────────────────────────────────────────────────────────────
function Toast({ msg, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 2500); return () => clearTimeout(t); }, [onClose]);
  return (
    <div style={{ position: "fixed", bottom: 26, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "#fff", padding: "10px 22px", borderRadius: 50, fontSize: 12.5, fontWeight: 700, zIndex: 9999, boxShadow: "0 0 28px rgba(124,58,237,0.55)", animation: "fadeUp 0.3s ease", whiteSpace: "nowrap" }}>
      {msg}
    </div>
  );
}

// ─── ADMIN LOGIN ──────────────────────────────────────────────────────────────
function AdminLogin({ onLogin, onClose }) {
  const [pass, setPass] = useState("");
  const [err, setErr] = useState(false);
  const [shake, setShake] = useState(false);

  const submit = () => {
    if (pass === ADMIN_PASSWORD) { onLogin(); }
    else { setErr(true); setShake(true); setTimeout(() => setShake(false), 500); }
  };

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.88)", backdropFilter: "blur(20px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "linear-gradient(145deg,rgba(20,14,40,0.99),rgba(10,8,22,0.99))", border: "1px solid rgba(168,85,247,0.28)", borderRadius: 24, padding: "40px 34px", width: "100%", maxWidth: 360, boxShadow: "0 0 70px rgba(124,58,237,0.18)", animation: shake ? "shake 0.45s ease" : "slideUp 0.35s cubic-bezier(.22,.68,0,1.2)", position: "relative" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.45)", borderRadius: 50, width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><Ic.X /></button>
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <div style={{ width: 50, height: 50, borderRadius: 14, background: "linear-gradient(135deg,rgba(124,58,237,0.25),rgba(79,70,229,0.25))", border: "1px solid rgba(168,85,247,0.35)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", color: "#a78bfa" }}><Ic.Shield /></div>
          <h2 style={{ margin: "0 0 5px", fontSize: 19, fontWeight: 800, color: "#f1f0f7" }}>Admin Access</h2>
          <p style={{ margin: 0, fontSize: 12.5, color: "rgba(255,255,255,0.32)" }}>Masukkan password untuk kelola konten</p>
        </div>
        <input
          type="password" autoFocus value={pass}
          onChange={e => { setPass(e.target.value); setErr(false); }}
          onKeyDown={e => e.key === "Enter" && submit()}
          placeholder="Password admin..."
          style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: `1px solid ${err ? "rgba(239,68,68,0.55)" : "rgba(168,85,247,0.22)"}`, borderRadius: 11, padding: "12px 15px", color: "#f1f0f7", fontSize: 14, outline: "none", boxSizing: "border-box", marginBottom: err ? 6 : 18, transition: "border-color 0.2s" }}
        />
        {err && <p style={{ margin: "0 0 14px", fontSize: 11.5, color: "#f87171" }}>❌ Password salah</p>}
        <button onClick={submit} style={{ width: "100%", background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "#fff", border: "none", borderRadius: 11, padding: "13px", fontSize: 13.5, fontWeight: 700, cursor: "pointer", boxShadow: "0 0 22px rgba(124,58,237,0.38)", display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}>
          <Ic.Lock /> Masuk Dashboard
        </button>
      </div>
    </div>
  );
}

// ─── ADMIN PROMPT MODAL ───────────────────────────────────────────────────────
function AdminModal({ onClose, onSave, existing }) {
  const initForm = existing ? {
    ...existing,
    tags: Array.isArray(existing.tags) ? existing.tags.join(", ") : existing.tags
  } : { title: "", prompt: "", negative: "", category: "Cinematic", tags: "", model: "Midjourney v6", resolution: "1024×1024", image: "", trending: false, featured: false };

  const [form, setForm] = useState(initForm);
  const [preview, setPreview] = useState(existing?.image || "");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) { alert("Ukuran file max 8MB"); return; }
    setUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const b64 = reader.result;
      setPreview(b64);
      set("image", b64);
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const submit = () => {
    if (!form.title.trim()) return alert("Judul wajib diisi!");
    if (!form.prompt.trim()) return alert("Prompt wajib diisi!");
    if (!form.image) return alert("Foto wajib diupload!");
    const tags = form.tags.split(",").map(s => s.trim()).filter(Boolean);
    onSave({ ...form, tags, id: existing?.id || Date.now(), likes: existing?.likes || 0, views: existing?.views || 0 });
    onClose();
  };

  const F = { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "10px 13px", color: "#f1f0f7", fontSize: 13, width: "100%", outline: "none", boxSizing: "border-box" };
  const L = { display: "block", marginBottom: 6, fontSize: 10.5, fontWeight: 800, color: "#a78bfa", textTransform: "uppercase", letterSpacing: "0.08em" };

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.9)", backdropFilter: "blur(20px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "linear-gradient(145deg,rgba(18,12,35,0.99),rgba(10,8,20,0.99))", border: "1px solid rgba(168,85,247,0.28)", borderRadius: 22, padding: "26px 24px", width: "100%", maxWidth: 520, maxHeight: "93vh", overflowY: "auto", boxShadow: "0 0 60px rgba(124,58,237,0.18)", animation: "slideUp 0.32s cubic-bezier(.22,.68,0,1.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: "#f1f0f7" }}>{existing ? "✦ Edit Prompt" : "✦ Tambah Prompt Baru"}</h2>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#aaa", borderRadius: 50, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><Ic.X /></button>
        </div>

        {/* Upload Area */}
        <div style={{ marginBottom: 16 }}>
          <label style={L}>Foto / Image *</label>
          <div
            onClick={() => !uploading && fileRef.current.click()}
            style={{ border: `2px dashed ${preview ? "rgba(168,85,247,0.5)" : "rgba(255,255,255,0.1)"}`, borderRadius: 14, cursor: "pointer", overflow: "hidden", background: "rgba(255,255,255,0.02)", transition: "border-color 0.2s", minHeight: preview ? "auto" : 120, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}
          >
            {preview ? (
              <>
                <img src={preview} alt="preview" style={{ width: "100%", maxHeight: 200, objectFit: "cover", display: "block" }} />
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0)", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(0,0,0,0.45)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(0,0,0,0)"}
                >
                  <span style={{ color: "#fff", fontSize: 12, fontWeight: 700, opacity: 0, transition: "opacity 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = 1}
                    onMouseLeave={e => e.currentTarget.style.opacity = 0}
                  >🔄 Ganti Foto</span>
                </div>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "20px 0", color: "rgba(255,255,255,0.22)" }}>
                <Ic.ImgPlaceholder />
                <div style={{ fontSize: 12.5, fontWeight: 600, marginTop: 10 }}>{uploading ? "⏳ Uploading..." : "Klik untuk upload foto"}</div>
                <div style={{ fontSize: 11, marginTop: 4, color: "rgba(255,255,255,0.15)" }}>JPG · PNG · WEBP · max 8MB</div>
              </div>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
        </div>

        {/* Title */}
        <div style={{ marginBottom: 13 }}>
          <label style={L}>Judul *</label>
          <input placeholder="Contoh: Neon Empress Dark" value={form.title} onChange={e => set("title", e.target.value)} style={F} />
        </div>

        {/* Prompt */}
        <div style={{ marginBottom: 13 }}>
          <label style={L}>Prompt *</label>
          <textarea placeholder="Tulis full AI prompt di sini..." value={form.prompt} onChange={e => set("prompt", e.target.value)} rows={4} style={{ ...F, resize: "vertical" }} />
        </div>

        {/* Negative */}
        <div style={{ marginBottom: 13 }}>
          <label style={L}>Negative Prompt</label>
          <textarea placeholder="Apa yang ingin dihindari (opsional)" value={form.negative} onChange={e => set("negative", e.target.value)} rows={2} style={{ ...F, resize: "vertical" }} />
        </div>

        {/* Category + Model */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 13 }}>
          <div>
            <label style={L}>Kategori</label>
            <select value={form.category} onChange={e => set("category", e.target.value)} style={F}>
              {CATEGORIES.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={L}>AI Model</label>
            <input placeholder="Midjourney v6, FLUX..." value={form.model} onChange={e => set("model", e.target.value)} style={F} />
          </div>
        </div>

        {/* Resolution + Tags */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 13 }}>
          <div>
            <label style={L}>Resolusi</label>
            <input placeholder="1024×1024" value={form.resolution} onChange={e => set("resolution", e.target.value)} style={F} />
          </div>
          <div>
            <label style={L}>Tags (pisah koma)</label>
            <input placeholder="neon, dark, fantasy" value={form.tags} onChange={e => set("tags", e.target.value)} style={F} />
          </div>
        </div>

        {/* Toggles */}
        <div style={{ display: "flex", gap: 10, marginBottom: 22 }}>
          {[["trending", "🔥 Trending"], ["featured", "✦ Featured"]].map(([k, lbl]) => (
            <button key={k} onClick={() => set(k, !form[k])} style={{ flex: 1, padding: "8px", borderRadius: 10, cursor: "pointer", fontSize: 12, fontWeight: 700, transition: "all 0.18s", background: form[k] ? "rgba(168,85,247,0.2)" : "rgba(255,255,255,0.04)", border: `1px solid ${form[k] ? "rgba(168,85,247,0.45)" : "rgba(255,255,255,0.09)"}`, color: form[k] ? "#c4b5fd" : "rgba(255,255,255,0.35)" }}>
              {lbl}
            </button>
          ))}
        </div>

        <button onClick={submit} style={{ width: "100%", background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "#fff", border: "none", borderRadius: 12, padding: "13px", fontSize: 14, fontWeight: 700, cursor: "pointer", boxShadow: "0 0 22px rgba(124,58,237,0.38)", letterSpacing: "0.03em" }}>
          {existing ? "✦ Simpan Perubahan" : "✦ Publish Prompt"}
        </button>
      </div>
    </div>
  );
}

// ─── PROMPT CARD ─────────────────────────────────────────────────────────────
function Card({ p, onOpen, onLike, liked, isAdmin, onDelete, onEdit }) {
  const [copied, setCopied] = useState(false);
  const [hov, setHov] = useState(false);

  const copy = e => {
    e.stopPropagation();
    navigator.clipboard.writeText(p.prompt);
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ borderRadius: 18, overflow: "hidden", marginBottom: 14, cursor: "pointer", background: "rgba(14,10,28,0.9)", backdropFilter: "blur(10px)", border: `1px solid ${hov ? "rgba(168,85,247,0.5)" : "rgba(255,255,255,0.07)"}`, boxShadow: hov ? "0 0 28px rgba(124,58,237,0.28), 0 8px 28px rgba(0,0,0,0.5)" : "0 4px 18px rgba(0,0,0,0.38)", transition: "all 0.3s cubic-bezier(.22,.68,0,1.2)", transform: hov ? "translateY(-5px) scale(1.012)" : "none" }}
    >
      {/* Image zone */}
      <div onClick={() => onOpen(p)} style={{ position: "relative", overflow: "hidden" }}>
        <img src={p.image} alt={p.title} loading="lazy"
          style={{ width: "100%", display: "block", objectFit: "cover", aspectRatio: "3/4", maxHeight: 290, transition: "transform 0.45s ease", transform: hov ? "scale(1.07)" : "scale(1)" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(8,5,18,0.95) 0%,rgba(8,5,18,0.15) 50%,transparent 70%)" }} />

        {/* Badges */}
        <div style={{ position: "absolute", top: 8, left: 8, display: "flex", gap: 5 }}>
          {p.trending && <span style={{ background: "linear-gradient(135deg,#f97316,#ef4444)", color: "#fff", fontSize: 9, fontWeight: 800, padding: "2px 7px", borderRadius: 50, letterSpacing: "0.05em" }}>🔥 TRENDING</span>}
          {p.featured && <span style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "#fff", fontSize: 9, fontWeight: 800, padding: "2px 7px", borderRadius: 50 }}>✦ FEATURED</span>}
        </div>

        {/* Admin buttons */}
        {isAdmin && (
          <div style={{ position: "absolute", top: 8, right: 8, display: "flex", gap: 5 }}>
            <button onClick={e => { e.stopPropagation(); onEdit(p); }} style={{ background: "rgba(79,70,229,0.88)", border: "none", color: "#fff", borderRadius: 7, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><Ic.Edit /></button>
            <button onClick={e => { e.stopPropagation(); onDelete(p.id); }} style={{ background: "rgba(239,68,68,0.88)", border: "none", color: "#fff", borderRadius: 7, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><Ic.Trash /></button>
          </div>
        )}

        {/* Like */}
        <button onClick={e => { e.stopPropagation(); onLike(p.id); }} style={{ position: "absolute", bottom: 9, right: 9, background: liked ? "rgba(239,68,68,0.88)" : "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", borderRadius: 50, width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", backdropFilter: "blur(6px)", transition: "all 0.2s", transform: liked ? "scale(1.15)" : "scale(1)" }}>
          <Ic.Heart f={liked} />
        </button>
      </div>

      {/* Info */}
      <div style={{ padding: "11px 12px 13px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
          <span style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: "0.09em", color: "#a78bfa", textTransform: "uppercase" }}>{p.category}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 3, color: "rgba(255,255,255,0.28)", fontSize: 10 }}><Ic.Eye /> {(p.views || 0).toLocaleString()}</span>
        </div>
        <h3 onClick={() => onOpen(p)} style={{ margin: "0 0 5px", fontSize: 13.5, fontWeight: 700, color: "#f1f0f7", lineHeight: 1.3 }}>{p.title}</h3>
        <p style={{ margin: "0 0 9px", fontSize: 11, color: "rgba(255,255,255,0.36)", lineHeight: 1.5, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{p.prompt}</p>
        {p.tags?.length > 0 && (
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 9 }}>
            {p.tags.slice(0, 3).map(t => <span key={t} style={{ background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.2)", color: "#c4b5fd", fontSize: 9.5, padding: "2px 7px", borderRadius: 50, fontWeight: 600 }}>#{t}</span>)}
          </div>
        )}
        <button onClick={copy} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 5, background: copied ? "rgba(34,197,94,0.14)" : "rgba(168,85,247,0.11)", border: `1px solid ${copied ? "rgba(34,197,94,0.42)" : "rgba(168,85,247,0.28)"}`, color: copied ? "#4ade80" : "#c4b5fd", padding: "7px 0", borderRadius: 9, fontSize: 11, fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}>
          <Ic.Copy /> {copied ? "✓ Copied!" : "Copy Prompt"}
        </button>
      </div>
    </div>
  );
}

// ─── DETAIL MODAL ─────────────────────────────────────────────────────────────
function DetailModal({ p, onClose, liked, onLike }) {
  const [c1, setC1] = useState(false);
  const [c2, setC2] = useState(false);
  const cp = (txt, set) => { navigator.clipboard.writeText(txt); set(true); setTimeout(() => set(false), 2000); };
  if (!p) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.9)", backdropFilter: "blur(18px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, animation: "fadeIn 0.2s ease" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "linear-gradient(145deg,rgba(18,12,35,0.99),rgba(10,8,20,0.99))", border: "1px solid rgba(168,85,247,0.2)", borderRadius: 24, overflow: "hidden", width: "100%", maxWidth: 800, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 0 80px rgba(124,58,237,0.2)", animation: "slideUp 0.3s cubic-bezier(.22,.68,0,1.2)" }}>
        {/* Header image */}
        <div style={{ position: "relative", maxHeight: 340, overflow: "hidden" }}>
          <img src={p.image} alt={p.title} style={{ width: "100%", objectFit: "cover", display: "block", maxHeight: 340 }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(18,12,35,1) 0%,transparent 55%)" }} />
          <button onClick={onClose} style={{ position: "absolute", top: 13, right: 13, background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", borderRadius: 50, width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><Ic.X /></button>
          <div style={{ position: "absolute", bottom: 16, left: 20, display: "flex", gap: 6 }}>
            {p.trending && <span style={{ background: "linear-gradient(135deg,#f97316,#ef4444)", color: "#fff", fontSize: 9.5, fontWeight: 800, padding: "3px 9px", borderRadius: 50 }}>🔥 TRENDING</span>}
            <span style={{ background: "rgba(168,85,247,0.3)", color: "#c4b5fd", fontSize: 9.5, fontWeight: 700, padding: "3px 9px", borderRadius: 50, border: "1px solid rgba(168,85,247,0.35)" }}>{p.category}</span>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: "20px 24px 26px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, flexWrap: "wrap", gap: 10 }}>
            <div>
              <h2 style={{ margin: "0 0 5px", fontSize: 20, fontWeight: 800, color: "#f1f0f7" }}>{p.title}</h2>
              <div style={{ display: "flex", gap: 12, fontSize: 11.5, color: "rgba(255,255,255,0.33)", flexWrap: "wrap" }}>
                <span>🤖 {p.model}</span><span>📐 {p.resolution}</span><span><Ic.Eye /> {(p.views || 0).toLocaleString()}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 7 }}>
              <button onClick={() => onLike(p.id)} style={{ background: liked ? "rgba(239,68,68,0.15)" : "rgba(255,255,255,0.06)", border: `1px solid ${liked ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.1)"}`, color: liked ? "#f87171" : "rgba(255,255,255,0.5)", padding: "7px 12px", borderRadius: 9, cursor: "pointer", fontSize: 11.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}><Ic.Heart f={liked} /> {liked ? "Liked" : "Like"}</button>
              <a href={p.image} download style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)", padding: "7px 12px", borderRadius: 9, fontSize: 11.5, display: "flex", alignItems: "center", gap: 4, textDecoration: "none" }}><Ic.Download /> Save</a>
            </div>
          </div>

          {p.tags?.length > 0 && (
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 16 }}>
              {p.tags.map(t => <span key={t} style={{ background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.2)", color: "#c4b5fd", fontSize: 10, padding: "2px 9px", borderRadius: 50, fontWeight: 600 }}>#{t}</span>)}
            </div>
          )}

          {/* Prompt */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
              <span style={{ fontSize: 10.5, fontWeight: 800, color: "#a78bfa", textTransform: "uppercase", letterSpacing: "0.09em" }}>✦ Prompt</span>
              <button onClick={() => cp(p.prompt, setC1)} style={{ background: c1 ? "rgba(34,197,94,0.15)" : "rgba(168,85,247,0.1)", border: `1px solid ${c1 ? "rgba(34,197,94,0.38)" : "rgba(168,85,247,0.26)"}`, color: c1 ? "#4ade80" : "#c4b5fd", padding: "5px 11px", borderRadius: 8, cursor: "pointer", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}><Ic.Copy /> {c1 ? "Copied!" : "Copy"}</button>
            </div>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 11, padding: "13px 14px", fontSize: 12.5, color: "rgba(255,255,255,0.68)", lineHeight: 1.72, fontFamily: "'Courier New',monospace" }}>{p.prompt}</div>
          </div>

          {/* Negative */}
          {p.negative && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
                <span style={{ fontSize: 10.5, fontWeight: 800, color: "#f87171", textTransform: "uppercase", letterSpacing: "0.09em" }}>✦ Negative Prompt</span>
                <button onClick={() => cp(p.negative, setC2)} style={{ background: c2 ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.08)", border: `1px solid ${c2 ? "rgba(34,197,94,0.38)" : "rgba(239,68,68,0.2)"}`, color: c2 ? "#4ade80" : "#fca5a5", padding: "5px 11px", borderRadius: 8, cursor: "pointer", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}><Ic.Copy /> {c2 ? "Copied!" : "Copy"}</button>
              </div>
              <div style={{ background: "rgba(239,68,68,0.03)", border: "1px solid rgba(239,68,68,0.09)", borderRadius: 11, padding: "12px 14px", fontSize: 12.5, color: "rgba(255,255,255,0.42)", lineHeight: 1.65, fontFamily: "'Courier New',monospace" }}>{p.negative}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── EMPTY STATE ─────────────────────────────────────────────────────────────
function Empty({ isAdmin, onAdd, isFav }) {
  return (
    <div style={{ textAlign: "center", padding: "70px 20px", animation: "fadeIn 0.4s ease" }}>
      <div style={{ width: 68, height: 68, borderRadius: 18, background: "rgba(168,85,247,0.07)", border: "1px solid rgba(168,85,247,0.14)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px", color: "rgba(168,85,247,0.45)" }}><Ic.ImgPlaceholder /></div>
      {isFav ? (
        <>
          <h3 style={{ margin: "0 0 7px", fontSize: 17, fontWeight: 700, color: "rgba(255,255,255,0.45)" }}>Belum ada favorit</h3>
          <p style={{ margin: 0, fontSize: 12.5, color: "rgba(255,255,255,0.22)" }}>Like prompt untuk menyimpannya di sini</p>
        </>
      ) : (
        <>
          <h3 style={{ margin: "0 0 7px", fontSize: 17, fontWeight: 700, color: "rgba(255,255,255,0.45)" }}>Gallery masih kosong</h3>
          <p style={{ margin: "0 0 18px", fontSize: 12.5, color: "rgba(255,255,255,0.22)" }}>
            {isAdmin ? "Login sebagai admin dan mulai tambah prompt!" : "Belum ada prompt yang dipublish."}
          </p>
          {isAdmin && (
            <button onClick={onAdd} style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "#fff", border: "none", padding: "11px 22px", borderRadius: 11, fontSize: 13, fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6, boxShadow: "0 0 18px rgba(124,58,237,0.32)" }}>
              <Ic.Plus /> Tambah Prompt Pertama
            </button>
          )}
        </>
      )}
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [prompts, setPrompts] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
  });
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [liked, setLiked] = useState(new Set());
  const [toast, setToast] = useState(null);
  const [view, setView] = useState("gallery");

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts)); } catch {}
  }, [prompts]);

  const showToast = useCallback(msg => setToast(msg), []);

  const toggleLike = id => {
    setLiked(prev => {
      const n = new Set(prev);
      if (n.has(id)) { n.delete(id); showToast("Dihapus dari favorit"); }
      else { n.add(id); showToast("♥ Ditambah ke favorit"); }
      return n;
    });
  };

  const savePrompt = p => {
    setPrompts(prev => prev.find(x => x.id === p.id) ? prev.map(x => x.id === p.id ? p : x) : [p, ...prev]);
    showToast(editTarget ? "✦ Prompt diperbarui!" : "✦ Prompt dipublish!");
    setEditTarget(null);
  };

  const deletePrompt = id => {
    if (!confirm("Yakin mau hapus prompt ini?")) return;
    setPrompts(prev => prev.filter(p => p.id !== id));
    showToast("Prompt dihapus");
  };

  const filtered = prompts.filter(p => {
    if (view === "favorites" && !liked.has(p.id)) return false;
    if (category !== "All" && p.category !== category) return false;
    if (search) {
      const q = search.toLowerCase();
      return p.title.toLowerCase().includes(q) || p.prompt.toLowerCase().includes(q) || (p.tags || []).some(t => t.toLowerCase().includes(q)) || p.category.toLowerCase().includes(q);
    }
    return true;
  });

  const col1 = filtered.filter((_, i) => i % 2 === 0);
  const col2 = filtered.filter((_, i) => i % 2 !== 0);

  return (
    <div style={{ minHeight: "100vh", background: "#080512", color: "#f1f0f7", fontFamily: "'Segoe UI',system-ui,sans-serif" }}>
      <style>{`
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes slideUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeUp{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}
        @keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-thumb{background:rgba(168,85,247,0.32);border-radius:2px}
        input::placeholder,textarea::placeholder{color:rgba(255,255,255,0.2)}
        select option{background:#140c30;color:#f1f0f7}
      `}</style>
      <Particles />

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(8,5,18,0.9)", backdropFilter: "blur(22px)", borderBottom: "1px solid rgba(255,255,255,0.052)", padding: "0 18px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 27, height: 27, borderRadius: 7, background: "linear-gradient(135deg,#7c3aed,#4f46e5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: "#fff", fontWeight: 900 }}>✦</div>
          <span style={{ fontWeight: 800, fontSize: 14.5, letterSpacing: "-0.02em" }}>PromptVault</span>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <button onClick={() => setView("gallery")} style={{ background: view === "gallery" ? "rgba(168,85,247,0.17)" : "transparent", border: "1px solid", borderColor: view === "gallery" ? "rgba(168,85,247,0.35)" : "transparent", color: view === "gallery" ? "#c4b5fd" : "rgba(255,255,255,0.35)", padding: "5px 11px", borderRadius: 7, cursor: "pointer", fontSize: 11.5, fontWeight: 600 }}>Gallery</button>
          <button onClick={() => setView("favorites")} style={{ background: view === "favorites" ? "rgba(239,68,68,0.13)" : "transparent", border: "1px solid", borderColor: view === "favorites" ? "rgba(239,68,68,0.26)" : "transparent", color: view === "favorites" ? "#f87171" : "rgba(255,255,255,0.35)", padding: "5px 11px", borderRadius: 7, cursor: "pointer", fontSize: 11.5, fontWeight: 600 }}>
            ♥{liked.size > 0 ? ` ${liked.size}` : ""}
          </button>
          {isAdmin ? (
            <>
              <button onClick={() => { setEditTarget(null); setShowAdd(true); }} style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "#fff", border: "none", padding: "6px 13px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 4, boxShadow: "0 0 16px rgba(124,58,237,0.32)" }}>
                <Ic.Plus /> Add
              </button>
              <button onClick={() => { setIsAdmin(false); showToast("Logged out"); }} style={{ background: "rgba(255,255,255,0.055)", border: "1px solid rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.4)", padding: "5px 9px", borderRadius: 7, cursor: "pointer", fontSize: 11, display: "flex", alignItems: "center", gap: 3 }}>
                <Ic.LogOut /> Exit
              </button>
            </>
          ) : (
            <button onClick={() => setShowLogin(true)} style={{ background: "rgba(255,255,255,0.055)", border: "1px solid rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.4)", padding: "5px 12px", borderRadius: 7, cursor: "pointer", fontSize: 11.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
              <Ic.Shield /> Admin
            </button>
          )}
        </div>
      </nav>

      {/* Admin banner */}
      {isAdmin && (
        <div style={{ background: "rgba(124,58,237,0.12)", borderBottom: "1px solid rgba(124,58,237,0.22)", padding: "8px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: "#c4b5fd", display: "flex", alignItems: "center", gap: 5 }}><Ic.Shield /> Admin Mode — Kamu bisa tambah, edit &amp; hapus prompt</span>
          <span style={{ fontSize: 11, color: "rgba(168,85,247,0.5)" }}>{prompts.length} prompt</span>
        </div>
      )}

      {/* HERO */}
      <div style={{ position: "relative", textAlign: "center", padding: "80px 20px 52px", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <div style={{ position: "absolute", top: "-15%", left: "50%", transform: "translateX(-50%)", width: "65%", height: 400, background: "radial-gradient(ellipse,rgba(124,58,237,0.13) 0%,transparent 70%)", filter: "blur(48px)" }} />
          <div style={{ position: "absolute", top: "15%", left: "7%", width: 240, height: 240, background: "radial-gradient(circle,rgba(79,70,229,0.09) 0%,transparent 70%)", filter: "blur(35px)", animation: "float 7s ease-in-out infinite" }} />
          <div style={{ position: "absolute", top: "25%", right: "5%", width: 160, height: 160, background: "radial-gradient(circle,rgba(236,72,153,0.07) 0%,transparent 70%)", filter: "blur(32px)", animation: "float 9s ease-in-out infinite reverse" }} />
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(168,85,247,0.09)", border: "1px solid rgba(168,85,247,0.2)", borderRadius: 50, padding: "5px 14px", marginBottom: 20, fontSize: 10.5, fontWeight: 700, color: "#c4b5fd", letterSpacing: "0.08em" }}>
            <Ic.Sparkles /> AI PROMPT GALLERY
          </div>
          <h1 style={{ margin: "0 0 13px", lineHeight: 1.07, fontSize: "clamp(30px, 6vw, 68px)", fontWeight: 900, background: "linear-gradient(135deg,#f8fafc 0%,#c4b5fd 40%,#818cf8 70%,#f8fafc 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontFamily: "'Georgia',serif", letterSpacing: "-0.02em" }}>
            Discover Viral<br />AI Prompts
          </h1>
          <p style={{ margin: "0 auto 28px", maxWidth: 400, fontSize: 14.5, color: "rgba(255,255,255,0.36)", lineHeight: 1.7 }}>
            Curated prompts for creators who demand cinematic perfection.
          </p>
          <div style={{ display: "flex", maxWidth: 440, margin: "0 auto", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(168,85,247,0.26)", borderRadius: 50, overflow: "hidden", backdropFilter: "blur(12px)" }}>
            <div style={{ display: "flex", alignItems: "center", paddingLeft: 15, color: "rgba(255,255,255,0.28)" }}><Ic.Search /></div>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari prompt, style, kategori..." style={{ flex: 1, background: "transparent", border: "none", outline: "none", padding: "12px 13px", color: "#f1f0f7", fontSize: 13 }} />
            {search && <button onClick={() => setSearch("")} style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.32)", padding: "0 13px", cursor: "pointer" }}>✕</button>}
          </div>
        </div>
      </div>

      {/* CATEGORIES */}
      <div style={{ padding: "0 14px 16px", overflowX: "auto" }}>
        <div style={{ display: "flex", gap: 6, minWidth: "max-content" }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)} style={{ background: category === c ? "linear-gradient(135deg,rgba(124,58,237,0.4),rgba(79,70,229,0.4))" : "rgba(255,255,255,0.04)", border: `1px solid ${category === c ? "rgba(124,58,237,0.42)" : "rgba(255,255,255,0.07)"}`, color: category === c ? "#c4b5fd" : "rgba(255,255,255,0.36)", padding: "5px 13px", borderRadius: 50, cursor: "pointer", fontSize: 11, fontWeight: 600, whiteSpace: "nowrap", transition: "all 0.18s" }}>{c}</button>
          ))}
        </div>
      </div>

      {/* Count bar */}
      <div style={{ padding: "0 18px 12px" }}>
        <span style={{ fontSize: 10.5, fontWeight: 700, color: "rgba(255,255,255,0.22)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          {view === "favorites" ? `♥ ${filtered.length} favorit` : `✦ ${filtered.length} prompt`}
        </span>
      </div>

      {/* MASONRY */}
      <div style={{ padding: "0 10px 80px", maxWidth: 1080, margin: "0 auto" }}>
        {filtered.length === 0 ? (
          <Empty isAdmin={isAdmin} onAdd={() => setShowAdd(true)} isFav={view === "favorites"} />
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 0 }}>
            <div>{col1.map(p => <Card key={p.id} p={p} onOpen={setSelected} onLike={toggleLike} liked={liked.has(p.id)} isAdmin={isAdmin} onDelete={deletePrompt} onEdit={ep => { setEditTarget(ep); setShowAdd(true); }} />)}</div>
            <div style={{ marginTop: 26 }}>{col2.map(p => <Card key={p.id} p={p} onOpen={setSelected} onLike={toggleLike} liked={liked.has(p.id)} isAdmin={isAdmin} onDelete={deletePrompt} onEdit={ep => { setEditTarget(ep); setShowAdd(true); }} />)}</div>
          </div>
        )}
      </div>

      {/* MODALS */}
      {selected && <DetailModal p={selected} onClose={() => setSelected(null)} liked={liked.has(selected.id)} onLike={toggleLike} />}
      {showLogin && <AdminLogin onLogin={() => { setIsAdmin(true); setShowLogin(false); showToast("✦ Welcome, Admin!"); }} onClose={() => setShowLogin(false)} />}
      {showAdd && <AdminModal onClose={() => { setShowAdd(false); setEditTarget(null); }} onSave={savePrompt} existing={editTarget} />}
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
