# CampusPulse School API
- Base URL: http://127.0.0.1:4135/api/school
- Auth: POST /auth/login (issues JWT signed with bcrypt password verification)
- Students: GET /students, POST /students (Bearer JWT required on write)
- Classes: GET /classes, POST /classes (Bearer JWT required on write)
