'use client';

import { useState } from 'react';
import { GraduationCap, KeyRound, LogOut, Users, BookOpen } from 'lucide-react';
import { schoolApi } from '../lib/schoolApi';

export function SchoolHeader({ activeTab, setActiveTab, token, setToken, user, setUser, storageMode }) {
  const [email, setEmail] = useState('admin@campuspulse.edu');
  const [password, setPassword] = useState('CampusAdmin123!');
  const [authError, setAuthError] = useState('');

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError('');
    try {
      const data = await schoolApi.login(email, password);
      setToken(data.token);
      setUser(data.user);
    } catch (err) {
      setAuthError(err.message);
    }
  }

  return (
    <header className="border-b border-teal-900/15 bg-teal-800 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600">
            <GraduationCap className="h-5 w-5 text-teal-100" />
          </div>
          <div>
            <h1 className="text-base font-bold">CampusPulse School</h1>
            <p className="text-xs text-teal-200">Store: {storageMode}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('students')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold ${
              activeTab === 'students' ? 'bg-white text-teal-900' : 'bg-teal-900/50 text-teal-100'
            }`}
          >
            <Users className="h-4 w-4" /> Students
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('classes')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold ${
              activeTab === 'classes' ? 'bg-white text-teal-900' : 'bg-teal-900/50 text-teal-100'
            }`}
          >
            <BookOpen className="h-4 w-4" /> Classes
          </button>
        </div>

        {token ? (
          <div className="flex items-center gap-2 text-xs">
            <span className="rounded-lg bg-teal-900/70 px-3 py-1.5">{user?.name || 'Staff'}</span>
            <button
              type="button"
              onClick={() => {
                setToken('');
                setUser(null);
              }}
              className="flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 font-semibold text-white"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="flex flex-wrap items-center gap-2 text-xs">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border border-teal-600 bg-teal-950/60 px-2.5 py-1.5 text-white"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-lg border border-teal-600 bg-teal-950/60 px-2.5 py-1.5 text-white"
            />
            <button type="submit" className="flex items-center gap-1 rounded-lg bg-emerald-400 px-3 py-1.5 font-semibold text-slate-950">
              <KeyRound className="h-3.5 w-3.5" /> JWT Login
            </button>
            {authError && <span className="text-rose-200">{authError}</span>}
          </form>
        )}
      </div>
    </header>
  );
}
