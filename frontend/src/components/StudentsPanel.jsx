'use client';

import { useState } from 'react';
import { schoolApi } from '../lib/schoolApi';

export function StudentsPanel({ students, token, onRefresh }) {
  const [fullName, setFullName] = useState('');
  const [gradeLevel, setGradeLevel] = useState('Grade 10');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [msg, setMsg] = useState('');

  async function handleEnroll(e) {
    e.preventDefault();
    setMsg('');
    try {
      await schoolApi.createStudent({ fullName, gradeLevel, guardianPhone }, token);
      setFullName('');
      setGuardianPhone('');
      await onRefresh();
    } catch (err) {
      setMsg(err.message);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <form onSubmit={handleEnroll} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-bold text-slate-900">Enroll Student (JWT Required)</h2>
        <input
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Student full name"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          value={gradeLevel}
          onChange={(e) => setGradeLevel(e.target.value)}
          placeholder="Grade level"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          value={guardianPhone}
          onChange={(e) => setGuardianPhone(e.target.value)}
          placeholder="Guardian phone"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <button type="submit" className="w-full rounded-lg bg-teal-700 py-2 text-sm font-semibold text-white hover:bg-teal-800">
          Add Student
        </button>
        {msg && <p className="text-xs text-rose-600">{msg}</p>}
      </form>

      <div className="space-y-2.5 lg:col-span-2">
        {students.map((s) => (
          <div key={s.studentId} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
            <div>
              <span className="font-mono text-xs font-bold text-teal-800">{s.studentId}</span>
              <span className="ml-2 font-semibold text-slate-900">{s.fullName}</span>
              <p className="text-xs text-slate-500">{s.gradeLevel} • Guardian: {s.guardianPhone || 'N/A'}</p>
            </div>
            <span className="font-mono text-sm font-bold text-teal-700">{s.attendancePct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
