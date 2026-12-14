import test from 'node:test';
import assert from 'node:assert/strict';
import { buildClassRecord, buildStudentRecord, summarizeCampus } from '../src/engine/schoolEngine.js';

test('creates student and class records and summarizes campus metrics', () => {
  const s1 = buildStudentRecord({ fullName: 'Ayan Warsame', gradeLevel: 'Grade 10', attendancePct: 95 });
  const s2 = buildStudentRecord({ fullName: 'Omar Ali', gradeLevel: 'Grade 11', attendancePct: 85 });
  const c1 = buildClassRecord({ title: 'Physics', subject: 'Science', teacherName: 'Dr. Noor', capacity: 25 });

  const summary = summarizeCampus([s1, s2], [c1]);
  assert.equal(summary.totalStudents, 2);
  assert.equal(summary.totalClasses, 1);
  assert.equal(summary.totalSeats, 25);
  assert.equal(summary.avgAttendance, 90);
});
