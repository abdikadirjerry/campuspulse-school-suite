import { MongoClient } from 'mongodb';
import { hashPassword } from '../middleware/auth.js';
import { buildClassRecord, buildStudentRecord } from '../engine/schoolEngine.js';

const DEFAULT_STAFF = [
  {
    name: 'Principal Amina Warsame',
    email: 'admin@campuspulse.edu',
    role: 'ADMIN',
    passwordHash: await hashPassword('CampusAdmin123!'),
  },
];

const SEED_STUDENTS = [
  { ...buildStudentRecord({ fullName: 'Yusuf Ahmed', gradeLevel: 'Grade 11', guardianPhone: '+252-63-4001122', attendancePct: 96.5 }), studentId: 'STU-1001' },
  { ...buildStudentRecord({ fullName: 'Hodan Ibrahim', gradeLevel: 'Grade 10', guardianPhone: '+252-63-4002233', attendancePct: 98.0 }), studentId: 'STU-1002' },
  { ...buildStudentRecord({ fullName: 'Faisal Jama', gradeLevel: 'Grade 12', guardianPhone: '+252-63-4003344', attendancePct: 91.5 }), studentId: 'STU-1003' },
];

const SEED_CLASSES = [
  { ...buildClassRecord({ title: 'Applied Mathematics', subject: 'Math', teacherName: 'Mr. Abdi Hassan', room: 'Lab M-2', capacity: 32 }), classId: 'CLS-2001' },
  { ...buildClassRecord({ title: 'Computer Systems & Logic', subject: 'Computing', teacherName: 'Ms. Sahra Farah', room: 'Lab C-1', capacity: 28 }), classId: 'CLS-2002' },
];

export async function connectSchoolStorage(
  mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017',
  dbName = process.env.MONGODB_DB || 'campuspulse_school'
) {
  try {
    const client = new MongoClient(mongoUri, { serverSelectionTimeoutMS: 1800 });
    await client.connect();
    const db = client.db(dbName);
    const staffCol = db.collection('staff_users');
    const studentsCol = db.collection('students');
    const classesCol = db.collection('classes');

    await studentsCol.createIndex({ studentId: 1 }, { unique: true });
    await classesCol.createIndex({ classId: 1 }, { unique: true });

    if ((await staffCol.countDocuments()) === 0) await staffCol.insertMany(DEFAULT_STAFF);
    if ((await studentsCol.countDocuments()) === 0) await studentsCol.insertMany(SEED_STUDENTS);
    if ((await classesCol.countDocuments()) === 0) await classesCol.insertMany(SEED_CLASSES);

    return {
      mode: 'mongodb',
      mongoUri,
      dbName,
      findStaffByEmail: (email) => staffCol.findOne({ email: String(email).toLowerCase().trim() }),
      listStudents: () => studentsCol.find({}, { projection: { _id: 0 } }).toArray(),
      async addStudent(student) {
        await studentsCol.insertOne({ ...student });
        return student;
      },
      listClasses: () => classesCol.find({}, { projection: { _id: 0 } }).toArray(),
      async addClass(cls) {
        await classesCol.insertOne({ ...cls });
        return cls;
      },
    };
  } catch {
    const staffMem = structuredClone(DEFAULT_STAFF);
    const studentsMem = structuredClone(SEED_STUDENTS);
    const classesMem = structuredClone(SEED_CLASSES);

    return {
      mode: 'memory',
      mongoUri,
      dbName,
      async findStaffByEmail(email) {
        return staffMem.find((u) => u.email === String(email).toLowerCase().trim()) || null;
      },
      async listStudents() {
        return [...studentsMem];
      },
      async addStudent(student) {
        studentsMem.unshift(student);
        return student;
      },
      async listClasses() {
        return [...classesMem];
      },
      async addClass(cls) {
        classesMem.unshift(cls);
        return cls;
      },
    };
  }
}
