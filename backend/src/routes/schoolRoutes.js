import { Router } from 'express';
import { requireAuth, signStaffToken, verifyPassword } from '../middleware/auth.js';
import { buildClassRecord, buildStudentRecord, summarizeCampus } from '../engine/schoolEngine.js';

export function createSchoolRouter(repo) {
  const router = Router();

  router.get('/health', async (_req, res) => {
    const [students, classes] = await Promise.all([repo.listStudents(), repo.listClasses()]);
    res.json({
      status: 'ok',
      service: 'campuspulse-school-api',
      storageMode: repo.mode,
      summary: summarizeCampus(students, classes),
    });
  });

  router.post('/auth/login', async (req, res) => {
    const { email, password } = req.body || {};
    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required' });
      return;
    }
    const staff = await repo.findStaffByEmail(email);
    if (!staff || !(await verifyPassword(password, staff.passwordHash))) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }
    const token = signStaffToken(staff);
    res.json({
      token,
      user: { name: staff.name, email: staff.email, role: staff.role },
    });
  });

  router.get('/students', async (_req, res) => {
    const students = await repo.listStudents();
    res.json({ students });
  });

  router.post('/students', requireAuth, async (req, res) => {
    if (!req.body?.fullName) {
      res.status(400).json({ error: 'Student fullName is required' });
      return;
    }
    const student = await repo.addStudent(buildStudentRecord(req.body));
    res.status(201).json({ student });
  });

  router.get('/classes', async (_req, res) => {
    const classes = await repo.listClasses();
    res.json({ classes });
  });

  router.post('/classes', requireAuth, async (req, res) => {
    if (!req.body?.title || !req.body?.teacherName) {
      res.status(400).json({ error: 'Class title and teacherName are required' });
      return;
    }
    const cls = await repo.addClass(buildClassRecord(req.body));
    res.status(201).json({ class: cls });
  });

  return router;
}
