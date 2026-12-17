"use client";
import { useState } from "react";

// A small sample of the keyword groups in MedBook PK's specialty matcher.
const groups: [string, string[]][] = [
  ["Cardiology", ["heart", "chest pain", "blood pressure", "palpitation", "dil ", "seene mein dard", "دل"]],
  ["Orthopaedic Surgery", ["back pain", "knee", "shoulder", "kamar", "ghutna", "ghutne", "کمر", "گھٹن"]],
  ["Neurology", ["headache", "migraine", "dizz", "sar dard", "sir dard", "sar mein dard", "سر درد", "سر میں درد"]],
  ["Dermatology", ["skin", "acne", "rash", "itch", "hair fall", "khujli", "جلد", "خارش"]],
  ["Gastroenterology", ["stomach", "acidity", "pet ", "pait", "jigar", "liver", "پیٹ"]],
  ["Ophthalmology", ["eye", "vision", "aankh", "آنکھ"]],
  ["Endocrinology", ["diabetes", "sugar", "thyroid", "شوگر"]],
  ["Psychiatry", ["depress", "anxi", "panic", "ڈپریشن"]],
];
const samples = ["kamar mein dard", "سر درد", "itchy skin rash", "dil mein dard"];

export default function SymptomDemo() {
  const [text, setText] = useState("kamar mein dard");
  // Keywords match from the start of a word, so "rash" does not match "crash".
  const t = ` ${text.toLowerCase().replace(/[^\p{L}\p{M}]+/gu, " ")} `;
  const hits = groups.filter(([, words]) => words.some((w) => t.includes(` ${w}`))).map(([s]) => s);
  const urgent = / (chest pain|seene mein dard|heart attack)/.test(t);
  return (
    <div>
      <label className="grid gap-1.5 text-sm text-muted">
        What hurts?
        <input className="field text-lg" dir="auto" value={text} maxLength={80} onChange={(e) => setText(e.target.value)} />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        {samples.map((s) => <button key={s} type="button" className="choice" aria-pressed={s === text} onClick={() => setText(s)}>{s}</button>)}
      </div>
      <p className="mt-6 min-h-20 font-display text-3xl font-semibold tracking-tight text-accent" aria-live="polite">
        {hits.length ? hits.join(", ") : "Tell me a little more"}
        {urgent && <span className="mt-1 block font-sans text-base font-medium tracking-normal text-fg">If this is happening now, call 1122.</span>}
      </p>
      <p className="text-sm text-muted">A keyword sample of the matcher, not medical advice.</p>
    </div>
  );
}
