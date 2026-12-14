import 'dotenv/config';
import { connectSchoolStorage } from '../config/database.js';

const repo = await connectSchoolStorage();
const [students, classes] = await Promise.all([repo.listStudents(), repo.listClasses()]);
console.log(
  JSON.stringify(
    {
      storageMode: repo.mode,
      dbName: repo.dbName,
      students: students.length,
      classes: classes.length,
      demoLogin: 'admin@campuspulse.edu / CampusAdmin123!',
    },
    null,
    2
  )
);
process.exit(0);
