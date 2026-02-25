'use client';
import { useState, useEffect, useCallback } from "react";

const CORE_VALUES = [
  { id: "difference", label: "Make a Difference", emoji: "🌟", color: "#FF6B6B", bg: "#FFF0F0" },
  { id: "honest",     label: "Be Honest",          emoji: "💎", color: "#0EA5E9", bg: "#F0F9FF" },
  { id: "optimism",   label: "Choose Optimism",     emoji: "☀️", color: "#F59E0B", bg: "#FFFBEB" },
  { id: "practical",  label: "Get Practical",       emoji: "🔧", color: "#8B5CF6", bg: "#F5F3FF" },
  { id: "learning",   label: "Keep Learning",       emoji: "📚", color: "#10B981", bg: "#ECFDF5" },
  { id: "bighearted", label: "Live Big Hearted",    emoji: "❤️", color: "#EC4899", bg: "#FDF2F8" },
];

const AWARD_REASONS = [
  { id: "ramp",      label: "Kept Ramp up to date",                        points: 1, icon: "📋", category: "task" },
  { id: "midyear",   label: "Mid-year review on time",                      points: 2, icon: "📅", category: "task" },
  { id: "session",   label: "Designed or facilitated a great session",      points: 3, icon: "✨", category: "task" },
  { id: "adaptive",  label: "Adaptive leadership — handled the unforeseen", points: 4, icon: "🎯", category: "task" },
  { id: "truth",     label: "Spoke truth compellingly",                     points: 4, icon: "💬", category: "task" },
  { id: "shoutout",  label: "General shoutout / recognition",               points: 2, icon: "📣", category: "shoutout" },
  { id: "nonsense",  label: "Just because / nonsense reasons",              points: 1, icon: "🎲", category: "fun" },
];

const AVATAR_EMOJIS = ["😎","🦁","🐯","🦊","🐻","🐼","🦋","🌻","⚡","🔥","🌈","💫","🎯","🚀","🎨","🌊","🍀","🦄","🐝","🎸"];
const QUEST_THEMES = [
  "The Honest Crusade","Operation Big Hearted","The Learning Offensive",
  "Get Practical Season","Make a Difference Sprint","Choose Optimism Challenge",
];
const DEFAULT_NOOK_QUOTE = "Every child deserves a teacher who believes in their potential — and every teacher deserves a leader who believes in theirs.";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Plus Jakarta Sans', sans-serif; background: #F3F4F8; color: #1A1A2E; }
.topnav { background: white; border-bottom: 1px solid #E5E7EB; padding: 0 28px; height: 60px; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 100; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
.brand { display: flex; align-items: center; gap: 10px; }
.brand-icon { width: 34px; height: 34px; border-radius: 9px; background: linear-gradient(135deg, #FF6B6B 0%, #F59E0B 100%); display: flex; align-items: center; justify-content: center; font-size: 17px; }
.brand-name { font-weight: 800; font-size: 17px; letter-spacing: -0.3px; }
.brand-ip { font-size: 12px; color: #9CA3AF; font-weight: 500; }
.nav-pills { display: flex; align-items: center; gap: 8px; }
.quest-pill { background: #F5F3FF; border: 1px solid #DDD6FE; border-radius: 20px; padding: 5px 13px; font-size: 12px; font-weight: 700; color: #7C3AED; }
.days-pill { background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 20px; padding: 5px 13px; font-size: 12px; font-weight: 600; color: #6B7280; }
.days-num { font-weight: 800; color: #1A1A2E; }
.page-tabs { background: white; border-bottom: 1px solid #E5E7EB; padding: 0 28px; display: flex; overflow-x: auto; }
.page-tab { padding: 14px 20px; font-size: 13px; font-weight: 600; color: #6B7280; border: none; background: none; cursor: pointer; border-bottom: 2px solid transparent; transition: all 0.15s; font-family: 'Plus Jakarta Sans', sans-serif; white-space: nowrap; }
.page-tab:hover { color: #1A1A2E; }
.page-tab.active { color: #7C3AED; border-bottom-color: #7C3AED; }
.page { max-width: 1100px; margin: 0 auto; padding: 28px 24px; }
.page-narrow { max-width: 700px; margin: 0 auto; padding: 28px 24px; }
.inspire { border-radius: 20px; padding: 36px 40px; margin-bottom: 28px; background: linear-gradient(135deg, #1E1B4B 0%, #312E81 45%, #1E3A5F 100%); position: relative; overflow: hidden; display: flex; align-items: center; gap: 32px; }
.inspire::before { content:''; position:absolute; inset:0; background: radial-gradient(ellipse at 80% 40%, rgba(139,92,246,0.25) 0%, transparent 55%), radial-gradient(ellipse at 15% 85%, rgba(236,72,153,0.15) 0%, transparent 50%); }
.inspire-left { position: relative; flex: 1; }
.inspire-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: rgba(255,255,255,0.45); margin-bottom: 12px; }
.inspire-quote { font-size: clamp(15px, 2.2vw, 20px); font-weight: 700; color: white; line-height: 1.5; }
.inspire-attr { font-size: 13px; color: rgba(255,255,255,0.45); margin-top: 12px; }
.inspire-right { position: relative; flex-shrink: 0; display: flex; flex-direction: column; gap: 6px; }
.value-chip { display: flex; align-items: center; gap: 7px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.15); border-radius: 20px; padding: 5px 13px; font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.85); }
.sec-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.sec-title { font-size: 18px; font-weight: 800; }
.sec-sub { font-size: 13px; color: #6B7280; margin-top: 2px; }
.give-btn { background: linear-gradient(135deg, #7C3AED, #A855F7); color: white; border: none; border-radius: 12px; padding: 10px 20px; font-size: 14px; font-weight: 700; cursor: pointer; box-shadow: 0 4px 12px rgba(124,58,237,0.3); font-family: 'Plus Jakarta Sans', sans-serif; transition: all 0.15s; white-space: nowrap; }
.give-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(124,58,237,0.4); }
.lb-table { background: white; border-radius: 16px; border: 1px solid #E5E7EB; overflow: hidden; }
.lb-thead { display: grid; grid-template-columns: 52px 1fr 180px 90px; padding: 10px 20px; background: #F9FAFB; border-bottom: 1px solid #E5E7EB; }
.lb-th { font-size: 11px; font-weight: 700; color: #9CA3AF; text-transform: uppercase; letter-spacing: 0.7px; }
.lb-th.right { text-align: right; }
.lb-row { display: grid; grid-template-columns: 52px 1fr 180px 90px; padding: 14px 20px; align-items: center; border-bottom: 1px solid #F3F4F8; cursor: pointer; transition: background 0.12s; }
.lb-row:last-child { border-bottom: none; }
.lb-row:hover { background: #FAFBFF; }
.lb-row.rank-1 { background: linear-gradient(90deg, #FFFBEB, #FFF8F8, white); }
.lb-row.rank-2 { background: linear-gradient(90deg, #F9FAFB, white); }
.lb-row.rank-3 { background: linear-gradient(90deg, #FFF7ED, white); }
.lb-rank { font-size: 18px; width: 32px; text-align: center; }
.lb-rank-num { font-size: 14px; font-weight: 800; color: #D1D5DB; }
.lb-person { display: flex; align-items: center; gap: 12px; }
.lb-avatar { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }
.lb-name { font-weight: 700; font-size: 15px; }
.lb-role { font-size: 12px; color: #9CA3AF; }
.lb-values { display: flex; gap: 5px; flex-wrap: wrap; align-items: center; }
.vpill { display: inline-flex; align-items: center; gap: 3px; padding: 3px 9px; border-radius: 20px; font-size: 11px; font-weight: 600; }
.lb-pts-cell { text-align: right; }
.lb-pts { font-size: 26px; font-weight: 800; line-height: 1; }
.lb-pts-label { font-size: 11px; color: #9CA3AF; }
.gene-tag { font-size: 11px; background: #EF4444; color: white; padding: 2px 7px; border-radius: 20px; font-weight: 700; }
.feed-card { background: white; border-radius: 16px; padding: 0; border: 1px solid #E5E7EB; overflow: hidden; }
.feed-item { display: flex; gap: 14px; padding: 16px 20px; border-bottom: 1px solid #F3F4F8; transition: background 0.12s; }
.feed-item:last-child { border-bottom: none; }
.feed-item:hover { background: #FAFBFF; }
.feed-avatar { width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 18px; }
.feed-body { flex: 1; min-width: 0; }
.feed-names { font-size: 13px; color: #374151; margin-bottom: 4px; }
.feed-names strong { color: #1A1A2E; font-weight: 700; }
.feed-note { font-size: 14px; color: #374151; line-height: 1.5; font-style: italic; }
.feed-meta { display: flex; align-items: center; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
.pts-badge { font-size: 12px; font-weight: 800; color: white; background: #7C3AED; padding: 2px 9px; border-radius: 20px; }
.pts-badge.gene { background: #EF4444; }
.feed-time { font-size: 11px; color: #9CA3AF; margin-left: auto; }
.overlay { position: fixed; inset: 0; background: rgba(15,15,35,0.45); backdrop-filter: blur(5px); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; animation: fadeIn 0.15s; }
@keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
.modal { background: white; border-radius: 22px; width: 100%; max-width: 580px; max-height: 85vh; overflow-y: auto; animation: slideUp 0.2s; }
@keyframes slideUp { from { transform: translateY(12px); opacity:0 } to { transform: translateY(0); opacity:1 } }
.modal-header { padding: 24px 24px 0; display: flex; align-items: flex-start; gap: 16px; margin-bottom: 4px; }
.modal-avatar-lg { width: 60px; height: 60px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 28px; }
.modal-name { font-size: 22px; font-weight: 800; }
.modal-role { font-size: 13px; color: #9CA3AF; margin-top: 2px; }
.modal-pts-row { display: flex; align-items: baseline; gap: 5px; margin-top: 6px; }
.modal-big-pts { font-size: 34px; font-weight: 800; line-height: 1; }
.modal-pts-lbl { font-size: 13px; color: #9CA3AF; }
.modal-close { margin-left: auto; width: 32px; height: 32px; border-radius: 50%; background: #F3F4F8; border: none; cursor: pointer; font-size: 16px; color: #9CA3AF; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
.modal-body { padding: 20px 24px 24px; }
.modal-section { font-size: 11px; font-weight: 700; color: #9CA3AF; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 10px; margin-top: 18px; }
.modal-section:first-child { margin-top: 0; }
.value-chips { display: flex; gap: 6px; flex-wrap: wrap; }
.shoutout { padding: 14px; border-radius: 12px; border: 1.5px solid #E5E7EB; margin-bottom: 10px; }
.shoutout:last-child { margin-bottom: 0; }
.shoutout.gene-s { border-color: #FECACA; background: #FFF8F8; }
.shoutout-head { display: flex; align-items: center; gap: 8px; margin-bottom: 7px; }
.shoutout-from { font-size: 13px; font-weight: 700; color: #1A1A2E; }
.shoutout-badge { margin-left: auto; font-size: 12px; font-weight: 800; color: white; background: #7C3AED; padding: 2px 9px; border-radius: 20px; }
.shoutout.gene-s .shoutout-badge { background: #EF4444; }
.shoutout-note { font-size: 14px; color: #374151; line-height: 1.5; font-style: italic; }
.shoutout-foot { display: flex; gap: 6px; align-items: center; margin-top: 8px; flex-wrap: wrap; }
.shoutout-time { font-size: 11px; color: #9CA3AF; margin-left: auto; }
.modal-give-btn { width: 100%; padding: 13px; border-radius: 12px; border: none; background: linear-gradient(135deg, #7C3AED, #A855F7); color: white; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 14px; cursor: pointer; margin-top: 18px; transition: all 0.15s; }
.modal-give-btn:hover { opacity: 0.9; transform: translateY(-1px); }
.award-title { font-size: 18px; font-weight: 800; }
.award-sub { font-size: 13px; color: #9CA3AF; margin-top: 3px; margin-bottom: 22px; }
.form-group { margin-bottom: 16px; }
.form-label { display: block; font-size: 13px; font-weight: 600; color: #374151; margin-bottom: 6px; }
.form-select, .form-textarea { width: 100%; padding: 11px 14px; border-radius: 10px; border: 1.5px solid #E5E7EB; background: white; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; color: #1A1A2E; outline: none; transition: border-color 0.15s, box-shadow 0.15s; appearance: none; }
.form-select:focus, .form-textarea:focus { border-color: #7C3AED; box-shadow: 0 0 0 3px rgba(124,58,237,0.1); }
.form-textarea { resize: vertical; min-height: 88px; }
.reason-category { margin-bottom: 14px; }
.reason-cat-label { font-size: 11px; font-weight: 700; color: #9CA3AF; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 7px; }
.reason-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
.reason-btn { padding: 11px; border-radius: 10px; border: 1.5px solid #E5E7EB; background: white; cursor: pointer; text-align: left; transition: all 0.15s; font-family: 'Plus Jakarta Sans', sans-serif; }
.reason-btn:hover { border-color: #7C3AED; background: #F5F3FF; }
.reason-btn.sel { border-color: #7C3AED; background: #F5F3FF; }
.reason-icon { font-size: 18px; margin-bottom: 3px; }
.reason-label { font-size: 12px; font-weight: 600; color: #1A1A2E; line-height: 1.3; }
.reason-pts { font-size: 11px; color: #9CA3AF; margin-top: 2px; }
.value-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 7px; }
.value-btn { padding: 10px 6px; border-radius: 10px; border: 1.5px solid #E5E7EB; background: white; cursor: pointer; text-align: center; transition: all 0.15s; font-family: 'Plus Jakarta Sans', sans-serif; }
.value-btn:hover { border-color: #7C3AED; }
.value-btn.sel { border-width: 2px; }
.vemoji { font-size: 18px; }
.vname { font-size: 11px; font-weight: 600; color: #374151; margin-top: 3px; line-height: 1.2; }
.preview-bar { display: flex; align-items: center; justify-content: space-between; background: #F5F3FF; border: 1.5px solid #DDD6FE; border-radius: 10px; padding: 12px 16px; margin-bottom: 14px; }
.preview-pts { font-size: 26px; font-weight: 800; color: #7C3AED; }
.preview-lbl { font-size: 12px; color: #7C3AED; font-weight: 500; }
.preview-gene { font-size: 11px; color: #EF4444; font-weight: 700; margin-top: 2px; }
.submit-btn { width: 100%; padding: 14px; border-radius: 12px; border: none; background: linear-gradient(135deg, #7C3AED, #A855F7); color: white; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15px; font-weight: 700; cursor: pointer; box-shadow: 0 4px 14px rgba(124,58,237,0.3); transition: all 0.2s; }
.submit-btn:hover { transform: translateY(-1px); }
.gene-hero { background: linear-gradient(135deg, #7F1D1D, #991B1B); border-radius: 20px; padding: 32px; text-align: center; margin-bottom: 22px; position: relative; overflow: hidden; }
.gene-hero::before { content:''; position:absolute; inset:0; background: radial-gradient(ellipse at 70% 30%, rgba(251,191,36,0.2) 0%, transparent 60%); }
.gene-hero-emoji { font-size: 50px; position: relative; }
.gene-hero-title { font-size: 24px; font-weight: 800; color: white; margin-top: 8px; position: relative; }
.gene-hero-sub { font-size: 13px; color: rgba(255,255,255,0.6); margin-top: 5px; position: relative; }
.gene-card { background: white; border-radius: 16px; padding: 22px; margin-bottom: 14px; border: 1px solid #E5E7EB; }
.gene-card-title { font-size: 14px; font-weight: 700; color: #EF4444; margin-bottom: 14px; }
.wc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.wc-btn { padding: 11px 12px; border-radius: 10px; border: 1.5px solid #E5E7EB; background: white; font-size: 13px; font-family: 'Plus Jakarta Sans', sans-serif; cursor: pointer; transition: all 0.15s; text-align: left; color: #1A1A2E; font-weight: 500; }
.wc-btn:hover { border-color: #EF4444; background: #FFF8F8; }
.wc-btn.sel { border-color: #EF4444; background: #FFF0F0; font-weight: 700; color: #EF4444; }
.gene-save-btn { width: 100%; padding: 14px; border-radius: 12px; border: none; background: linear-gradient(135deg, #EF4444, #F97316); color: white; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 15px; cursor: pointer; transition: all 0.15s; }
.gene-save-btn:hover { opacity: 0.9; }
.reveal-box { border: 2px dashed #E5E7EB; border-radius: 14px; padding: 28px; text-align: center; margin-top: 16px; }
.reveal-hint { font-size: 13px; color: #9CA3AF; margin-bottom: 16px; }
.reveal-btn { padding: 12px 28px; border-radius: 12px; border: 1.5px solid #EF4444; background: white; color: #EF4444; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; cursor: pointer; font-size: 14px; transition: all 0.15s; }
.reveal-btn:hover { background: #EF4444; color: white; }
.reveal-result { animation: pop 0.35s cubic-bezier(0.34,1.56,0.64,1); }
@keyframes pop { from { transform:scale(0.7); opacity:0 } to { transform:scale(1); opacity:1 } }
.settings-card { background: white; border-radius: 16px; padding: 24px; border: 1px solid #E5E7EB; margin-bottom: 14px; }
.settings-title { font-size: 16px; font-weight: 700; margin-bottom: 18px; }
.member-row { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; flex-wrap: wrap; }
.member-avatar-btn { width: 40px; height: 40px; border-radius: 50%; border: 2px solid #E5E7EB; font-size: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center; background: white; transition: border-color 0.15s; flex-shrink: 0; }
.member-avatar-btn:hover { border-color: #7C3AED; }
.member-input { flex: 1 1 120px; min-width: 100px; padding: 9px 13px; border-radius: 9px; border: 1.5px solid #E5E7EB; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; color: #1A1A2E; outline: none; transition: border-color 0.15s; }
.member-input:focus { border-color: #7C3AED; }
.save-btn { width: 100%; padding: 13px; border-radius: 12px; border: none; background: linear-gradient(135deg, #7C3AED, #A855F7); color: white; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 14px; cursor: pointer; }
.emoji-picker { background: white; border-radius: 14px; padding: 14px; border: 1px solid #E5E7EB; box-shadow: 0 8px 24px rgba(0,0,0,0.12); position: absolute; z-index: 300; display: flex; flex-wrap: wrap; gap: 6px; max-width: 240px; animation: slideUp 0.15s; }
.emoji-opt { width: 36px; height: 36px; border-radius: 8px; border: none; background: #F3F4F8; cursor: pointer; font-size: 20px; display: flex; align-items: center; justify-content: center; transition: background 0.1s; }
.emoji-opt:hover { background: #E5E7EB; }
.toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(70px); background: #1A1A2E; color: white; padding: 12px 22px; border-radius: 30px; font-size: 14px; font-weight: 600; transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1); z-index: 999; white-space: nowrap; box-shadow: 0 8px 24px rgba(0,0,0,0.2); }
.toast.show { transform: translateX(-50%) translateY(0); }
.loading { display: flex; align-items: center; justify-content: center; min-height: 200px; font-size: 14px; color: #9CA3AF; }
@keyframes fall { to { transform: translateY(110vh) rotate(720deg); opacity:0; } }
.confetti { position: fixed; width: 8px; height: 8px; border-radius: 2px; animation: fall linear forwards; pointer-events: none; z-index: 9999; }
.empty { text-align: center; padding: 28px; color: #9CA3AF; font-size: 14px; }
@media (max-width: 640px) {
  .inspire { flex-direction: column; }
  .inspire-right { display: none; }
  .lb-thead, .lb-row { grid-template-columns: 44px 1fr 80px; }
  .lb-values { display: none; }
  .reason-grid { grid-template-columns: 1fr; }
  .value-grid { grid-template-columns: repeat(2,1fr); }
  .wc-grid { grid-template-columns: 1fr; }
  .page-tab { padding: 12px 12px; font-size: 12px; }
}
`;

function fireConfetti() {
  const cols = ["#FF6B6B","#F59E0B","#0EA5E9","#8B5CF6","#10B981","#EC4899","#FFD700"];
  for (let i = 0; i < 55; i++) {
    const el = document.createElement("div"); el.className = "confetti";
    el.style.left = Math.random() * 100 + "vw"; el.style.top = "-10px";
    el.style.background = cols[Math.floor(Math.random() * cols.length)];
    el.style.animationDuration = (1.1 + Math.random() * 2) + "s";
    el.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }
}

export default function LTQuest() {
  const [tab, setTab] = useState("home");
  const [loading, setLoading] = useState(true);
  const [members, setMembers] = useState([]);
  const [draftMembers, setDraftMembers] = useState([]);
  const [emojiPickerIdx, setEmojiPickerIdx] = useState(null);
  const [awards, setAwards] = useState([]);
  const [questName, setQuestName] = useState("The Honest Crusade");
  const [wildcardValue, setWildcardValue] = useState("bighearted");
  const [wildcardRevealed, setWildcardRevealed] = useState(false);
  const [pendingWC, setPendingWC] = useState("bighearted");
  const [newQuestName, setNewQuestName] = useState("The Honest Crusade");
  const [geneUnlocked, setGeneUnlocked] = useState(false);
  const [genePwInput, setGenePwInput] = useState("");
  const [genePwError, setGenePwError] = useState(false);
  const [nookQuote, setNookQuote] = useState(DEFAULT_NOOK_QUOTE);
  const [nookAttr, setNookAttr] = useState("Instruction Partners");
  const [nookImageUrl, setNookImageUrl] = useState("");
  const [nookType, setNookType] = useState("quote");
  const [draftQuote, setDraftQuote] = useState(DEFAULT_NOOK_QUOTE);
  const [draftAttr, setDraftAttr] = useState("Instruction Partners");
  const [draftImageUrl, setDraftImageUrl] = useState("");
  const [draftType, setDraftType] = useState("quote");
  const [detailPerson, setDetailPerson] = useState(null);
  const [showAward, setShowAward] = useState(false);
  const [awardFrom, setAwardFrom] = useState("");
  const [awardTo, setAwardTo] = useState("");
  const [awardReason, setAwardReason] = useState("");
  const [awardValue, setAwardValue] = useState("");
  const [awardNote, setAwardNote] = useState("");
  const [toastMsg, setToastMsg] = useState("");
  const [toastShow, setToastShow] = useState(false);

  const toast = (msg) => { setToastMsg(msg); setToastShow(true); setTimeout(() => setToastShow(false), 3000); };

  // ── Load all data on mount ──
  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [membersRes, awardsRes, settingsRes] = await Promise.all([
        fetch("/api/members"),
        fetch("/api/awards"),
        fetch("/api/settings"),
      ]);
      const m = await membersRes.json();
      const a = await awardsRes.json();
      const s = await settingsRes.json();

      if (Array.isArray(m) && m.length > 0) {
        setMembers(m); setDraftMembers(m);
        setAwardFrom(m[1]?.name || m[0]?.name);
      }
      if (Array.isArray(a)) setAwards(a);
      if (s.questName) { setQuestName(s.questName); setNewQuestName(s.questName); }
      if (s.wildcardValue) { setWildcardValue(s.wildcardValue); setPendingWC(s.wildcardValue); }
      if (s.wildcardRevealed !== undefined) setWildcardRevealed(s.wildcardRevealed);
      if (s.nookType) { setNookType(s.nookType); setDraftType(s.nookType); }
      if (s.nookQuote) { setNookQuote(s.nookQuote); setDraftQuote(s.nookQuote); }
      if (s.nookAttr) { setNookAttr(s.nookAttr); setDraftAttr(s.nookAttr); }
      if (s.nookImageUrl !== undefined) { setNookImageUrl(s.nookImageUrl); setDraftImageUrl(s.nookImageUrl); }
    } catch (e) {
      toast("⚠️ Could not load data. Check your connection.");
    }
    setLoading(false);
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  // Poll for new awards every 30 seconds so everyone stays in sync
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch("/api/awards");
        const a = await res.json();
        if (Array.isArray(a)) setAwards(a);
      } catch {}
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // ── Computed ──
  const totals = {};
  members.forEach(m => { totals[m.name] = 0; });
  awards.forEach(a => { if (totals[a.to] !== undefined) totals[a.to] += a.finalPoints; });

  const getMember = (name) => members.find(m => m.name === name) || { name, emoji: "👤", color: "#9CA3AF", title: "" };
  const isGene = (name) => members.length > 0 && name === members[0].name;
  const getRole = (m) => m?.title || "";

  const leaderboard = [...members].sort((a,b) => (totals[b.name]||0) - (totals[a.name]||0));
  const personAwards = (name) => awards.filter(a => a.to === name);
  const personValues = (name) => {
    const bk = {};
    awards.filter(a => a.to === name).forEach(a => { bk[a.value] = (bk[a.value]||0) + a.finalPoints; });
    return Object.entries(bk).sort((a,b) => b[1]-a[1]);
  };

  const selectedReason = AWARD_REASONS.find(r => r.id === awardReason);
  const isGeneAwarding = members.length > 0 && awardFrom === members[0].name;
  const previewPts = selectedReason ? (isGeneAwarding ? selectedReason.points * 2 : selectedReason.points) : null;

  const openAward = (toName = "") => {
    setAwardTo(toName); setAwardReason(""); setAwardValue(""); setAwardNote("");
    setShowAward(true);
  };

  const handleAward = async () => {
    if (!awardTo || !awardReason || !awardValue || !awardNote.trim()) { toast("Please fill in all fields."); return; }
    const payload = {
      from: awardFrom, to: awardTo, reason: awardReason, value: awardValue,
      note: awardNote, points: selectedReason.points,
      finalPoints: isGeneAwarding ? selectedReason.points * 2 : selectedReason.points,
      isGene: isGeneAwarding,
    };
    try {
      await fetch("/api/awards", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const res = await fetch("/api/awards");
      const a = await res.json();
      if (Array.isArray(a)) setAwards(a);
      setShowAward(false);
      fireConfetti();
      toast(`🎉 ${previewPts} pts awarded to ${awardTo}!`);
    } catch { toast("⚠️ Failed to save. Try again."); }
  };

  const saveMembers = async () => {
    try {
      await fetch("/api/members", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(draftMembers) });
      setMembers(draftMembers);
      setAwardFrom(draftMembers[1]?.name || draftMembers[0]?.name);
      toast("✅ Team saved!");
    } catch { toast("⚠️ Failed to save. Try again."); }
  };

  const saveSettings = async (updates) => {
    try {
      await fetch("/api/settings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(updates) });
    } catch { toast("⚠️ Failed to save settings."); }
  };

  const taskReasons = AWARD_REASONS.filter(r => r.category === "task");
  const otherReasons = AWARD_REASONS.filter(r => r.category !== "task");

  if (loading) return (
    <>
      <style>{css}</style>
      <div className="loading">Loading LT Quest...</div>
    </>
  );

  return (
    <>
      <style>{css}</style>
      <div className="app" onClick={() => setEmojiPickerIdx(null)}>

        <nav className="topnav">
          <div className="brand">
            <div className="brand-icon">⚡</div>
            <div>
              <div className="brand-name">LT Quest</div>
              <div className="brand-ip">Instruction Partners</div>
            </div>
          </div>
          <div className="nav-pills">
            <div className="quest-pill">🗺️ {questName}</div>
            <div className="days-pill"><span className="days-num">9</span> days left</div>
          </div>
        </nav>

        <div className="page-tabs">
          {[
            { id:"home",      label:"🏠 Home"           },
            { id:"shoutouts", label:"📣 Shoutouts"       },
            { id:"nook",      label:"🌸 Nathifa's Nook"  },
            { id:"gene",      label:"👑 Gene's Panel"    },
            { id:"settings",  label:"⚙️ Team Setup"     },
          ].map(t => (
            <button key={t.id} className={`page-tab ${tab===t.id?"active":""}`} onClick={()=>setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        {/* ── HOME ── */}
        {tab === "home" && (
          <div className="page">
            <div className="inspire">
              {nookType === "image" && nookImageUrl ? (
                <>
                  <div className="inspire-left">
                    <div className="inspire-eyebrow">From Nathifa's Nook · {questName}</div>
                    <img src={nookImageUrl} alt="Quest inspiration" style={{maxWidth:"100%",maxHeight:200,borderRadius:12,objectFit:"cover",marginTop:8}} />
                  </div>
                  <div className="inspire-right">
                    {CORE_VALUES.map(v => <div key={v.id} className="value-chip">{v.emoji} {v.label}</div>)}
                  </div>
                </>
              ) : (
                <>
                  <div className="inspire-left">
                    <div className="inspire-eyebrow">From Nathifa's Nook · {questName}</div>
                    <div className="inspire-quote">"{nookQuote}"</div>
                    {nookAttr && <div className="inspire-attr">— {nookAttr}</div>}
                  </div>
                  <div className="inspire-right">
                    {CORE_VALUES.map(v => <div key={v.id} className="value-chip">{v.emoji} {v.label}</div>)}
                  </div>
                </>
              )}
            </div>

            <div className="sec-header">
              <div>
                <div className="sec-title">🏆 Glory Board</div>
                <div className="sec-sub">Click any name to see why they earned their points</div>
              </div>
              <button className="give-btn" onClick={()=>openAward()}>⭐ Give Points</button>
            </div>

            <div className="lb-table">
              <div className="lb-thead">
                <div className="lb-th">#</div>
                <div className="lb-th">Member</div>
                <div className="lb-th">Top Values</div>
                <div className="lb-th right">Points</div>
              </div>
              {leaderboard.map((m, i) => {
                const pts = totals[m.name] || 0;
                const vals = personValues(m.name).slice(0,3);
                return (
                  <div key={m.name} className={`lb-row rank-${i+1}`} onClick={()=>setDetailPerson(m.name)}>
                    <div className="lb-rank">
                      {i===0?"🥇":i===1?"🥈":i===2?"🥉":<span className="lb-rank-num">{i+1}</span>}
                    </div>
                    <div className="lb-person">
                      <div className="lb-avatar" style={{background:m.color+"22"}}>{m.emoji}</div>
                      <div>
                        <div style={{display:"flex",alignItems:"center",gap:6}}>
                          <span className="lb-name">{m.name}</span>
                          {isGene(m.name) && <span className="gene-tag">President</span>}
                        </div>
                        <div className="lb-role">{getRole(m)}</div>
                      </div>
                    </div>
                    <div className="lb-values">
                      {vals.map(([vid]) => {
                        const v = CORE_VALUES.find(cv=>cv.id===vid);
                        return <span key={vid} className="vpill" style={{background:v?.bg,color:v?.color}}>{v?.emoji} {v?.label}</span>;
                      })}
                      {vals.length===0 && <span style={{fontSize:12,color:"#D1D5DB"}}>—</span>}
                    </div>
                    <div className="lb-pts-cell">
                      <div className="lb-pts" style={{color:pts>0?m.color:"#D1D5DB"}}>{pts}</div>
                      <div className="lb-pts-label">pts</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── SHOUTOUTS ── */}
        {tab === "shoutouts" && (
          <div className="page">
            <div className="sec-header">
              <div>
                <div className="sec-title">📣 All Shoutouts</div>
                <div className="sec-sub">{awards.length} recognitions this Quest</div>
              </div>
              <button className="give-btn" onClick={()=>openAward()}>⭐ Give Points</button>
            </div>
            <div className="feed-card">
              {awards.length===0 && <div className="empty">No shoutouts yet. Be the first!</div>}
              {awards.map(a => {
                const v = CORE_VALUES.find(cv=>cv.id===a.value);
                const r = AWARD_REASONS.find(ar=>ar.id===a.reason);
                const fromM = getMember(a.from);
                return (
                  <div key={a.id} className="feed-item">
                    <div className="feed-avatar" style={{background:fromM.color+"22"}}>{fromM.emoji}</div>
                    <div className="feed-body">
                      <div className="feed-names">
                        <strong>{a.from}</strong> <span style={{color:"#9CA3AF"}}>→</span> <strong style={{color:getMember(a.to).color}}>{a.to}</strong>
                        {a.isGene && <span style={{marginLeft:6,fontSize:11,background:"#EF4444",color:"white",padding:"2px 7px",borderRadius:20,fontWeight:700}}>Gene ×2</span>}
                      </div>
                      <div className="feed-note">"{a.note}"</div>
                      <div className="feed-meta">
                        <span className={`pts-badge ${a.isGene?"gene":""}`}>+{a.finalPoints}</span>
                        {v && <span className="vpill" style={{background:v.bg,color:v.color}}>{v.emoji} {v.label}</span>}
                        {r && <span className="vpill" style={{background:"#F9FAFB",color:"#6B7280"}}>{r.icon} {r.label}</span>}
                        <span className="feed-time">{a.time}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── NATHIFA'S NOOK ── */}
        {tab === "nook" && (
          <div className="page-narrow">
            <div className="sec-header" style={{marginBottom:20}}>
              <div>
                <div className="sec-title">🌸 Nathifa's Nook</div>
                <div className="sec-sub">Set the inspirational banner for this Quest's dashboard</div>
              </div>
            </div>
            <div style={{marginBottom:20}}>
              <div style={{fontSize:11,fontWeight:700,color:"#9CA3AF",textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:10}}>Current Banner Preview</div>
              <div className="inspire" style={{padding:"24px 28px",marginBottom:0}}>
                {nookType==="image" && nookImageUrl ? (
                  <div className="inspire-left">
                    <div className="inspire-eyebrow">From Nathifa's Nook · {questName}</div>
                    <img src={nookImageUrl} alt="" style={{maxWidth:"100%",maxHeight:160,borderRadius:10,objectFit:"cover",marginTop:8}} />
                  </div>
                ) : (
                  <div className="inspire-left">
                    <div className="inspire-eyebrow">From Nathifa's Nook · {questName}</div>
                    <div className="inspire-quote" style={{fontSize:15}}>"{nookQuote}"</div>
                    {nookAttr && <div className="inspire-attr">— {nookAttr}</div>}
                  </div>
                )}
              </div>
            </div>
            <div className="settings-card">
              <div className="settings-title">Update for This Quest</div>
              <div className="form-group">
                <label className="form-label">What would you like to show?</label>
                <div style={{display:"flex",gap:8}}>
                  {[{id:"quote",label:"💬 A quote"},{id:"image",label:"🖼️ An image"}].map(opt=>(
                    <button key={opt.id} onClick={()=>setDraftType(opt.id)} style={{flex:1,padding:"10px",borderRadius:10,border:"1.5px solid",borderColor:draftType===opt.id?"#EC4899":"#E5E7EB",background:draftType===opt.id?"#FDF2F8":"white",color:draftType===opt.id?"#EC4899":"#6B7280",fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,fontSize:13,cursor:"pointer",transition:"all 0.15s"}}>
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              {draftType==="quote" && (
                <>
                  <div className="form-group">
                    <label className="form-label">Quote or message</label>
                    <textarea className="form-textarea" style={{minHeight:100}} placeholder="Enter an inspiring quote..." value={draftQuote} onChange={e=>setDraftQuote(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Attribution (optional)</label>
                    <input className="form-select" placeholder="e.g. Toni Morrison, IP Core Belief..." value={draftAttr} onChange={e=>setDraftAttr(e.target.value)} />
                  </div>
                </>
              )}
              {draftType==="image" && (
                <div className="form-group">
                  <label className="form-label">Image URL</label>
                  <input className="form-select" placeholder="Paste an image URL (https://...)" value={draftImageUrl} onChange={e=>setDraftImageUrl(e.target.value)} />
                  <div style={{fontSize:12,color:"#9CA3AF",marginTop:6}}>Tip: Use a direct image link from Unsplash or any public image URL</div>
                </div>
              )}
              <button style={{width:"100%",padding:13,borderRadius:12,border:"none",background:"linear-gradient(135deg,#EC4899,#A855F7)",color:"white",fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,fontSize:14,cursor:"pointer",marginTop:4}}
                onClick={async ()=>{
                  setNookType(draftType); setNookQuote(draftQuote);
                  setNookAttr(draftAttr); setNookImageUrl(draftImageUrl);
                  await saveSettings({ nookType:draftType, nookQuote:draftQuote, nookAttr:draftAttr, nookImageUrl:draftImageUrl });
                  toast("🌸 Banner updated!");
                }}>
                🌸 Publish to Dashboard
              </button>
            </div>
          </div>
        )}

        {/* ── GENE LOCK SCREEN ── */}
        {tab==="gene" && !geneUnlocked && (
          <div className="page-narrow">
            <div style={{maxWidth:360,margin:"60px auto",textAlign:"center"}}>
              <div style={{fontSize:52,marginBottom:16}}>🔐</div>
              <div style={{fontSize:20,fontWeight:800,marginBottom:6}}>Gene's Panel</div>
              <div style={{fontSize:13,color:"#9CA3AF",marginBottom:24}}>Enter the password to continue</div>
              <input type="password" className="form-select" style={{textAlign:"center",fontSize:22,letterSpacing:8,marginBottom:12}} placeholder="••••"
                value={genePwInput}
                onChange={e=>{setGenePwInput(e.target.value);setGenePwError(false);}}
                onKeyDown={e=>{if(e.key==="Enter"){if(genePwInput==="1234"){setGeneUnlocked(true);setGenePwInput("");}else setGenePwError(true);}}}
              />
              {genePwError && <div style={{color:"#EF4444",fontSize:13,marginBottom:12,fontWeight:600}}>Incorrect password.</div>}
              <button className="gene-save-btn" style={{marginTop:0}} onClick={()=>{if(genePwInput==="1234"){setGeneUnlocked(true);setGenePwInput("");}else setGenePwError(true);}}>
                Unlock 👑
              </button>
            </div>
          </div>
        )}

        {/* ── GENE PANEL ── */}
        {tab==="gene" && geneUnlocked && (
          <div className="page-narrow">
            <div className="gene-hero">
              <div className="gene-hero-emoji">👑</div>
              <div className="gene-hero-title">Gene's Panel</div>
              <div className="gene-hero-sub">Set the Quest theme and the secret Wildcard Value</div>
            </div>
            <div className="gene-card">
              <div className="gene-card-title">🗺️ Quest Theme</div>
              <select className="form-select" value={newQuestName} onChange={e=>setNewQuestName(e.target.value)} style={{marginBottom:8}}>
                {QUEST_THEMES.map(t=><option key={t}>{t}</option>)}
              </select>
              <input className="member-input" style={{width:"100%",marginTop:8,padding:"11px 14px",borderRadius:10,border:"1.5px solid #E5E7EB",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:14,outline:"none"}}
                placeholder="Or type a custom theme..." value={newQuestName} onChange={e=>setNewQuestName(e.target.value)} />
            </div>
            <div className="gene-card">
              <div className="gene-card-title">🎲 Secret Wildcard Value — triple points (shh!)</div>
              <div className="wc-grid">
                {CORE_VALUES.map(v=>(
                  <button key={v.id} className={`wc-btn ${pendingWC===v.id?"sel":""}`} onClick={()=>setPendingWC(v.id)}>
                    {v.emoji} {v.label}
                  </button>
                ))}
              </div>
            </div>
            <button className="gene-save-btn" onClick={async ()=>{
              setQuestName(newQuestName); setWildcardValue(pendingWC); setWildcardRevealed(false);
              await saveSettings({ questName:newQuestName, wildcardValue:pendingWC, wildcardRevealed:false });
              toast("✅ Quest updated!");
            }}>👑 Set the Quest</button>
            <div className="reveal-box" style={{marginTop:16}}>
              <div className="reveal-hint">Reveal the Wildcard at your closing LT meeting</div>
              {wildcardRevealed ? (
                <div className="reveal-result">
                  <div style={{fontSize:50}}>{CORE_VALUES.find(v=>v.id===wildcardValue)?.emoji}</div>
                  <div style={{fontSize:22,fontWeight:800,marginTop:10}}>{CORE_VALUES.find(v=>v.id===wildcardValue)?.label}</div>
                  <div style={{fontSize:13,color:"#9CA3AF",marginTop:4}}>was the Wildcard — triple points!</div>
                </div>
              ) : (
                <button className="reveal-btn" onClick={async ()=>{
                  setWildcardRevealed(true);
                  await saveSettings({ wildcardRevealed:true });
                  fireConfetti();
                }}>🎲 Reveal the Wildcard!</button>
              )}
            </div>
            <button style={{marginTop:16,width:"100%",padding:11,borderRadius:10,border:"1.5px solid #E5E7EB",background:"white",color:"#9CA3AF",fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:600,fontSize:13,cursor:"pointer"}}
              onClick={()=>{setGeneUnlocked(false);setGenePwInput("");}}>
              🔒 Lock Panel
            </button>
          </div>
        )}

        {/* ── SETTINGS ── */}
        {tab==="settings" && (
          <div className="page-narrow">
            <div className="sec-header" style={{marginBottom:20}}>
              <div>
                <div className="sec-title">⚙️ Team Setup</div>
                <div className="sec-sub">Click the emoji to change icon · Edit name and title · Save when done</div>
              </div>
            </div>
            <div className="settings-card">
              <div className="settings-title">Leadership Team — 13 Members</div>
              {draftMembers.map((m, i) => (
                <div key={i} className="member-row" style={{position:"relative"}}>
                  <button className="member-avatar-btn" style={{background:m.color+"22"}}
                    onClick={e=>{e.stopPropagation();setEmojiPickerIdx(emojiPickerIdx===i?null:i);}}>
                    {m.emoji}
                  </button>
                  {emojiPickerIdx===i && (
                    <div className="emoji-picker" onClick={e=>e.stopPropagation()} style={{top:44,left:0}}>
                      {AVATAR_EMOJIS.map(em=>(
                        <button key={em} className="emoji-opt" onClick={()=>{
                          const u=[...draftMembers]; u[i]={...u[i],emoji:em};
                          setDraftMembers(u); setEmojiPickerIdx(null);
                        }}>{em}</button>
                      ))}
                    </div>
                  )}
                  <input className="member-input" value={m.name} placeholder="Name"
                    onChange={e=>{const u=[...draftMembers];u[i]={...u[i],name:e.target.value};setDraftMembers(u);}} />
                  <input className="member-input" value={m.title} placeholder="Title"
                    onChange={e=>{const u=[...draftMembers];u[i]={...u[i],title:e.target.value};setDraftMembers(u);}} />
                </div>
              ))}
            </div>
            <button className="save-btn" onClick={saveMembers}>Save Team</button>
          </div>
        )}

      </div>

      {/* ── PERSON DETAIL MODAL ── */}
      {detailPerson && (() => {
        const m = getMember(detailPerson);
        const pts = totals[detailPerson] || 0;
        const vals = personValues(detailPerson);
        const aList = personAwards(detailPerson);
        return (
          <div className="overlay" onClick={()=>setDetailPerson(null)}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
              <div className="modal-header">
                <div className="modal-avatar-lg" style={{background:m.color+"22"}}>{m.emoji}</div>
                <div>
                  <div className="modal-name">{detailPerson}{isGene(detailPerson)?" 👑":""}</div>
                  <div className="modal-role">{getRole(m)}</div>
                  <div className="modal-pts-row">
                    <span className="modal-big-pts" style={{color:m.color}}>{pts}</span>
                    <span className="modal-pts-lbl">points this Quest</span>
                  </div>
                </div>
                <button className="modal-close" onClick={()=>setDetailPerson(null)}>✕</button>
              </div>
              <div className="modal-body">
                {vals.length>0 && (
                  <>
                    <div className="modal-section">Earned points in</div>
                    <div className="value-chips">
                      {vals.map(([vid,vpts])=>{
                        const v=CORE_VALUES.find(cv=>cv.id===vid);
                        return <span key={vid} className="vpill" style={{background:v?.bg,color:v?.color,padding:"5px 12px",fontSize:12}}>{v?.emoji} {v?.label} · {vpts} pts</span>;
                      })}
                    </div>
                  </>
                )}
                <div className="modal-section" style={{marginTop:vals.length>0?18:0}}>Why they earned it</div>
                {aList.length===0
                  ? <div className="empty">No shoutouts yet — be the first!</div>
                  : aList.map(a=>{
                      const v=CORE_VALUES.find(cv=>cv.id===a.value);
                      const r=AWARD_REASONS.find(ar=>ar.id===a.reason);
                      return (
                        <div key={a.id} className={`shoutout ${a.isGene?"gene-s":""}`}>
                          <div className="shoutout-head">
                            <span className="shoutout-from">from {a.from}</span>
                            {a.isGene && <span style={{fontSize:11,background:"#EF4444",color:"white",padding:"2px 7px",borderRadius:20,fontWeight:700}}>Gene ×2</span>}
                            <span className="shoutout-badge">+{a.finalPoints}</span>
                          </div>
                          <div className="shoutout-note">"{a.note}"</div>
                          <div className="shoutout-foot">
                            {v && <span className="vpill" style={{background:v.bg,color:v.color}}>{v.emoji} {v.label}</span>}
                            {r && <span className="vpill" style={{background:"#F9FAFB",color:"#6B7280"}}>{r.icon} {r.label}</span>}
                            <span className="shoutout-time">{a.time}</span>
                          </div>
                        </div>
                      );
                    })
                }
                <button className="modal-give-btn" onClick={()=>{setDetailPerson(null);openAward(detailPerson);}}>
                  ⭐ Give {detailPerson} Points
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── AWARD MODAL ── */}
      {showAward && (
        <div className="overlay" onClick={()=>setShowAward(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div style={{flex:1}}>
                <div className="award-title">⭐ Give Points</div>
                <div className="award-sub">Recognize a colleague in 30 seconds</div>
              </div>
              <button className="modal-close" onClick={()=>setShowAward(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">You are</label>
                <select className="form-select" value={awardFrom} onChange={e=>setAwardFrom(e.target.value)}>
                  {members.map(m=><option key={m.name} value={m.name}>{m.emoji} {m.name}{isGene(m.name)?" 👑":""}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Awarding to</label>
                <select className="form-select" value={awardTo} onChange={e=>setAwardTo(e.target.value)}>
                  <option value="">Select a colleague...</option>
                  {members.filter(m=>m.name!==awardFrom).map(m=><option key={m.name} value={m.name}>{m.emoji} {m.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Reason</label>
                <div className="reason-category">
                  <div className="reason-cat-label">📋 Specific accomplishments</div>
                  <div className="reason-grid">
                    {taskReasons.map(r=>(
                      <button key={r.id} className={`reason-btn ${awardReason===r.id?"sel":""}`} onClick={()=>setAwardReason(r.id)}>
                        <div className="reason-icon">{r.icon}</div>
                        <div className="reason-label">{r.label}</div>
                        <div className="reason-pts">{r.points} pts{isGeneAwarding?` → ${r.points*2} (Gene ×2)`:""}</div>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="reason-category">
                  <div className="reason-cat-label">✨ Other reasons</div>
                  <div className="reason-grid">
                    {otherReasons.map(r=>(
                      <button key={r.id} className={`reason-btn ${awardReason===r.id?"sel":""}`} onClick={()=>setAwardReason(r.id)}>
                        <div className="reason-icon">{r.icon}</div>
                        <div className="reason-label">{r.label}</div>
                        <div className="reason-pts">{r.points} pts{isGeneAwarding?` → ${r.points*2} (Gene ×2)`:""}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Tag a core value</label>
                <div className="value-grid">
                  {CORE_VALUES.map(v=>(
                    <button key={v.id} className={`value-btn ${awardValue===v.id?"sel":""}`}
                      style={awardValue===v.id?{borderColor:v.color,background:v.bg}:{}}
                      onClick={()=>setAwardValue(v.id)}>
                      <div className="vemoji">{v.emoji}</div>
                      <div className="vname" style={awardValue===v.id?{color:v.color}:{}}>{v.label}</div>
                    </button>
                  ))}
                </div>
              </div>
              {previewPts!==null && (
                <div className="preview-bar">
                  <div>
                    <div className="preview-pts">{previewPts} points</div>
                    <div className="preview-lbl">will be awarded</div>
                    {isGeneAwarding && <div className="preview-gene">👑 Gene Points — double value!</div>}
                  </div>
                  <div style={{fontSize:32}}>⭐</div>
                </div>
              )}
              <div className="form-group">
                <label className="form-label">Your shoutout — what specifically did you see?</label>
                <textarea className="form-textarea" placeholder="Be specific. This is their public moment of recognition..." value={awardNote} onChange={e=>setAwardNote(e.target.value)} />
              </div>
              <button className="submit-btn" onClick={handleAward}>⭐ Award Points</button>
            </div>
          </div>
        </div>
      )}

      <div className={`toast ${toastShow?"show":""}`}>{toastMsg}</div>
    </>
  );
}
