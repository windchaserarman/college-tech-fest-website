# College Tech Fest & Team Project Planning Management System

## 📌 Project Overview

The **College Tech Fest & Team Project Planning Management System** is a web-based application developed using PHP and MySQL. The main purpose of this project is to manage college technical festivals, organize events, handle student registrations, and plan team-based project activities.

The system provides a centralized platform where administrators, event coordinators, team leaders, students, and volunteers can manage their activities efficiently.

It also helps project teams organize their work by creating projects, assigning tasks, setting deadlines, tracking progress, and monitoring completed activities.

---

## 🎯 Project Objectives

1. Manage college technical festivals.
2. Organize technical and non-technical events.
3. Manage student registrations and participation.
4. Create and manage project teams.
5. Assign tasks to team members.
6. Set project deadlines and milestones.
7. Monitor team activities and project progress.
8. Manage event schedules and venues.
9. Manage volunteers and their responsibilities.
10. Publish event results and announcements.
11. Generate reports for administrators.
12. Reduce manual paperwork and improve management efficiency.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| PHP | Backend Development |
| MySQL | Database Management |
| HTML5 | Webpage Structure |
| CSS3 | Website Styling |
| JavaScript | Frontend Interactions |
| Bootstrap 5 | Responsive UI Design |
| XAMPP | Local Server Environment |
| phpMyAdmin | Database Management |

---

## 👥 User Roles

### 1. Administrator
- Manage the complete application.
- Create, update and delete festivals.
- Manage technical and non-technical events.
- Manage student and coordinator accounts.
- Assign event coordinators.
- Monitor registrations.
- Manage volunteers.
- Publish announcements and results.
- View reports and dashboard statistics.

### 2. Event Coordinator
- Manage assigned events.
- View registered participants.
- Manage event schedules.
- Assign volunteers.
- Update event information.
- Manage event results.
- Coordinate event activities.

### 3. Team Leader
- Create project teams.
- Add team members.
- Create and manage projects.
- Assign tasks to members.
- Set deadlines and priorities.
- Monitor team performance.
- Track project milestones.

### 4. Team Member
- View assigned projects.
- View assigned tasks.
- Update task status.
- Submit task completion details.
- Track deadlines.
- View project progress.

### 5. Student / Participant
- Register and log in.
- Browse available technical events.
- Register for competitions.
- View registration status.
- Check event schedules.
- View announcements and results.

### 6. Volunteer
- View assigned events.
- Check assigned responsibilities.
- Update volunteer task status.
- Assist event coordinators during activities.

---

# 📦 Main Project Modules

## Module 1: User Authentication and Management

Activities:
- User registration.
- User login and logout.
- Password hashing.
- Role-based access control.
- User profile management.
- Session management.

## Module 2: College Tech Fest Management

Activities:
- Create new technical festivals.
- Enter festival name and description.
- Set starting and ending dates.
- Add festival venue.
- Update festival details.
- Manage upcoming and completed festivals.

## Module 3: Event Management

Activities:
- Create technical events.
- Create coding competitions.
- Create hackathons.
- Organize workshops and seminars.
- Set event date and time.
- Assign event venues.
- Set participant limits.
- Assign event coordinators.

## Module 4: Student Registration Management

Activities:
- Display available events.
- Allow students to register.
- Store participant details.
- Prevent duplicate registrations.
- Maintain registration records.
- Display registered events.
- Track participation status.

## Module 5: Team Project Planning

Activities:
- Create project teams.
- Add team leaders and members.
- Create project details.
- Define project objectives.
- Set project start dates.
- Set project deadlines.
- Divide projects into milestones.
- Monitor project progress.

## Module 6: Task and Activity Management

Activities:
- Create project tasks.
- Assign tasks to team members.
- Set task priorities.
- Set task start dates and deadlines.
- Update task status.
- Monitor pending activities.
- Track completed activities.
- Identify overdue tasks.

### Task Status

- Pending
- In Progress
- Completed
- Overdue

### Example Project Activities

| Activity | Description |
|---|---|
| Requirement Analysis | Collect project requirements |
| Project Planning | Prepare project timeline |
| Database Design | Create database tables |
| UI/UX Design | Design website interfaces |
| Frontend Development | Develop website pages |
| Backend Development | Implement PHP functionality |
| Database Integration | Connect PHP with MySQL |
| Testing | Test application functionality |
| Documentation | Prepare project documentation |
| Final Submission | Submit completed project |

## Module 7: Event Scheduling and Venue Management

Activities:
- Create event schedules.
- Add event starting and ending times.
- Manage multiple venues.
- Assign venues to events.
- Check venue availability.
- Display daily event schedules.
- Prevent scheduling conflicts.

## Module 8: Volunteer Management

Activities:
- Add volunteers.
- Assign volunteers to events.
- Allocate duties and responsibilities.
- Track volunteer assignments.
- Update volunteer work status.

## Module 9: Results and Announcements

Activities:
- Publish important announcements.
- Display event updates.
- Declare competition winners.
- Publish first, second and third positions.
- Maintain participant results.
- Display final event results.

## Module 10: Dashboard and Reports

Activities:
- Display total users.
- Display total festivals.
- Display total events.
- Display total registrations.
- Display total project teams.
- Display pending and completed tasks.
- Generate event reports.
- Generate project progress reports.
- Monitor overall system activities.

---

# 📁 Project Folder Structure

```text
college-techfest-management/
│
├── index.php
├── login.php
├── register.php
├── logout.php
│
├── config/
│   └── database.php
│
├── includes/
│   ├── header.php
│   ├── footer.php
│   ├── navbar.php
│   ├── sidebar.php
│   └── auth.php
│
├── admin/
│   ├── dashboard.php
│   ├── users.php
│   ├── festivals.php
│   ├── events.php
│   ├── registrations.php
│   ├── teams.php
│   ├── volunteers.php
│   ├── schedules.php
│   ├── announcements.php
│   └── reports.php
│
├── coordinator/
│   ├── dashboard.php
│   ├── manage_events.php
│   ├── participants.php
│   ├── volunteers.php
│   └── results.php
│
├── team/
│   ├── dashboard.php
│   ├── projects.php
│   ├── members.php
│   ├── tasks.php
│   └── milestones.php
│
├── student/
│   ├── dashboard.php
│   ├── events.php
│   ├── register_event.php
│   ├── my_registrations.php
│   └── results.php
│
├── volunteer/
│   ├── dashboard.php
│   └── assigned_tasks.php
│
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│
├── database/
│   └── college_techfest.sql
│
├── uploads/
│   ├── event_images/
│   └── submissions/
│
└── README.md
```

---

# 🗄️ Database Design

**Database Name:** `college_techfest`

The project uses MySQL to store user information, festival details, event registrations, project details, team activities, schedules, and results.

## Database Tables

| No. | Table Name | Description |
|---|---|---|
| 1 | users | Stores user accounts and roles |
| 2 | festivals | Stores college festival information |
| 3 | events | Stores technical event details |
| 4 | registrations | Stores student registrations |
| 5 | teams | Stores project team information |
| 6 | team_members | Stores team member details |
| 7 | projects | Stores project information |
| 8 | tasks | Stores assigned project tasks |
| 9 | milestones | Stores project milestones |
| 10 | venues | Stores event venue details |
| 11 | schedules | Stores event schedules |
| 12 | volunteers | Stores volunteer information |
| 13 | announcements | Stores announcements |
| 14 | results | Stores event results and winners |

## Database Relationships

- One festival can contain multiple events.
- One event can have multiple student registrations.
- One student can register for multiple events.
- One team can contain multiple members.
- One team can manage multiple projects.
- One project can contain multiple tasks.
- One project can have multiple milestones.
- One event can have multiple schedules.
- One event can have multiple volunteers.
- One event can have multiple result records.

---

# ⚙️ Installation and Setup

### Step 1: Install XAMPP

Download and install XAMPP on your computer.

### Step 2: Start Services

Open XAMPP Control Panel and start:

- Apache
- MySQL

### Step 3: Clone Repository

```bash
git clone https://github.com/your-username/college-techfest-management.git
```

### Step 4: Move Project

Copy the project folder into:

```text
C:\xampp\htdocs\
```

### Step 5: Create Database

1. Open phpMyAdmin.
2. Create a database named `college_techfest`.
3. Import the SQL file from `database/college_techfest.sql`.

### Step 6: Configure Database

Open `config/database.php` and configure your MySQL credentials.

### Step 7: Run Project

Open your browser and visit:

```text
http://localhost/college-techfest-management/
```

---

# 🔐 Security Features

- Secure password hashing.
- Password verification.
- Prepared SQL statements using PDO.
- Role-based access control.
- Session-based authentication.
- Input validation.
- SQL injection prevention.
- File upload validation.
- Protected administrative pages.

---

# 🧪 Testing

The following functionalities should be tested:

- User registration and login.
- Role-based dashboard access.
- Festival creation and updating.
- Event creation and deletion.
- Student event registration.
- Duplicate registration prevention.
- Team creation and management.
- Task assignment and status updates.
- Project deadline tracking.
- Event schedule management.
- Volunteer assignments.
- Results and announcements.

---

# 🚀 Future Enhancements

- Email notifications.
- QR code-based attendance.
- Online payment integration.
- Automatic certificate generation.
- Real-time event notifications.
- Advanced project analytics.
- Event feedback and reviews.
- Mobile application integration.

---

# 🎯 Expected Outcome

The College Tech Fest & Team Project Planning Management System aims to simplify the management of college technical festivals and project-based activities.

It provides a centralized platform for managing events, student registrations, project teams, task assignments, deadlines, volunteers, schedules and results.

The application reduces manual work, improves communication, increases transparency and makes college event and project management more organized and efficient.

---

## 👨‍💻 Project Information

**Project Name:** College Tech Fest & Team Project Planning Management System

**Backend:** PHP

**Database:** MySQL

**Frontend:** HTML, CSS, JavaScript, Bootstrap 5

**Development Environment:** XAMPP

**Project Type:** Web-Based Management System

**Status:** Under Development