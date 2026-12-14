'use client';

import { useCallback, useEffect, useState } from 'react';
import { schoolApi } from '../lib/schoolApi';
import { SchoolHeader } from '../components/SchoolShell';
import { StudentsPanel } from '../components/StudentsPanel';
import { ClassesPanel } from '../components/ClassesPanel';

export default function SchoolDashboardPage() {
  const [activeTab, setActiveTab] = useState('students');
  const [token, setToken] = useState('');
  const [user, setUser] = useState(null);
  const [storageMode, setStorageMode] = useState('connecting');
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [summary, setSummary] = useState({ totalStudents: 0, totalClasses: 0, totalSeats: 0, avgAttendance: 0 });

  const refreshAll = useCallback(async () => {
    try {
      const [health, stuRes, clsRes] = await Promise.all([
        schoolApi.getHealth(),
        schoolApi.getStudents(),
        schoolApi.getClasses(),
      ]);
      setStorageMode(health.storageMode);
      if (health.summary) setSummary(health.summary);
      setStudents(stuRes.students || []);
      setClasses(clsRes.classes || []);
    } catch (err) {
      console.error('CampusPulse sync error:', err);
    }
  }, []);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  return (
    <div className="min-h-screen bg-slate-50">
      <SchoolHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        token={token}
        setToken={setToken}
        user={user}
        setUser={setUser}
        storageMode={storageMode}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-6">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-500">Total Students</p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900">{summary.totalStudents}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-500">Active Classes</p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900">{summary.totalClasses}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-500">Total Seat Capacity</p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900">{summary.totalSeats}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-500">Avg. Attendance</p>
            <p className="mt-1 font-mono text-2xl font-bold text-teal-700">{summary.avgAttendance}%</p>
          </div>
        </section>

        {activeTab === 'students' ? (
          <StudentsPanel students={students} token={token} onRefresh={refreshAll} />
        ) : (
          <ClassesPanel classes={classes} token={token} onRefresh={refreshAll} />
        )}
      </main>
    </div>
  );
}
