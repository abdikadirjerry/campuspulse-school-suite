import crypto from 'node:crypto';

export function buildStudentRecord(input = {}) {
  const fullName = String(input.fullName || '').trim();
  const gradeLevel = String(input.gradeLevel || 'Grade 10').trim();
  const guardianPhone = String(input.guardianPhone || '').trim();
  const attendancePct = Math.min(100, Math.max(0, Number(input.attendancePct ?? 95)));

  return {
    studentId: `STU-${crypto.randomInt(1000, 9999)}`,
    fullName,
    gradeLevel,
    guardianPhone,
    attendancePct,
    status: 'ACTIVE',
    enrolledAt: new Date().toISOString().slice(0, 10),
  };
}

export function buildClassRecord(input = {}) {
  const title = String(input.title || '').trim();
  const subject = String(input.subject || 'General Studies').trim();
  const teacherName = String(input.teacherName || '').trim();
  const room = String(input.room || 'Room B-101').trim();
  const capacity = Math.max(5, Number(input.capacity ?? 30));

  return {
    classId: `CLS-${crypto.randomInt(1000, 9999)}`,
    title,
    subject,
    teacherName,
    room,
    capacity,
  };
}

export function summarizeCampus(students = [], classes = []) {
  const avgAttendance =
    students.length === 0
      ? 0
      : Math.round(
          (students.reduce((acc, s) => acc + Number(s.attendancePct || 0), 0) / students.length) * 10
        ) / 10;

  const totalSeats = classes.reduce((acc, c) => acc + Number(c.capacity || 0), 0);

  return {
    totalStudents: students.length,
    totalClasses: classes.length,
    totalSeats,
    avgAttendance,
  };
}
