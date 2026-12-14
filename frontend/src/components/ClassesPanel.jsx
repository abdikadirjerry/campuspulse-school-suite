'use client';

import { useState } from 'react';
import { schoolApi } from '../lib/schoolApi';

export function ClassesPanel({ classes, token, onRefresh }) {
  const [title, setTitle] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [room, setRoom] = useState('Room A-102');
  const [msg, setMsg] = useState('');

  async function handleCreate(e) {
    e.preventDefault();
    setMsg('');
    try {
      await schoolApi.createClass({ title, teacherName, room }, token);
      setTitle('');
      setTeacherName('');
      await onRefresh();
    } catch (err) {
      setMsg(err.message);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <form onSubmit={handleCreate} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-bold text-slate-900">Create Class (JWT Required)</h2>
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Class title"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          required
          value={teacherName}
          onChange={(e) => setTeacherName(e.target.value)}
          placeholder="Teacher name"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          placeholder="Room"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <button type="submit" className="w-full rounded-lg bg-teal-700 py-2 text-sm font-semibold text-white hover:bg-teal-800">
          Add Class
        </button>
        {msg && <p className="text-xs text-rose-600">{msg}</p>}
      </form>

      <div className="space-y-2.5 lg:col-span-2">
        {classes.map((c) => (
          <div key={c.classId} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
            <div>
              <span className="font-mono text-xs font-bold text-teal-800">{c.classId}</span>
              <span className="ml-2 font-semibold text-slate-900">{c.title}</span>
              <p className="text-xs text-slate-500">Teacher: {c.teacherName} • {c.room}</p>
            </div>
            <span className="font-mono text-xs font-semibold text-slate-700">Cap: {c.capacity}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
