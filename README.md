Tasksphere

A simple React + Node.js (JSON-Server) based Employee Task Assignment System.  
This project simulates a role-based task management app with two roles: **Admin** and **Employee**.  

- Admin can manage employees, allocate/deallocate tasks, view logs, and respond to requests.  
- Employees can view assigned tasks, mark completion, update elapsed date/reason, and raise requests.  

>  Built with React + Material UI (Frontend) and JSON-Server (Backend).



Features

Admin
- Login with Admin credentials.
- Search employees by name/ID.
- View Employee Details (tasks, status, effort count).
- Allocate/Deallocate tasks.
- View and resolve employee requests.
- View activity logs (all admin actions recorded).
- Filter employees by:
  - Availability (date range).
  - Task type.

Employee
- Login with Employee credentials.
- View personal dashboard with assigned tasks.
- Mark tasks as completed.
- Update elapsed date & reason for delay.
- Raise requests to admin.



Tech Stack

- Frontend: React (Vite) + Material UI
- Backend: JSON-Server (REST API with `db.json`)
- State Management: React Hooks (`useState`, `useEffect`)
- Routing: React Router v6



## 📂 Project Structure

