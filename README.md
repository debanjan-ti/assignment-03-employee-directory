# Assignment 3 — Employee Directory

A corporate employee directory application (*Hooghly Systems Pvt. Ltd.*) demonstrating React `useState()`, event handling, and conditional rendering.

## Live Demo
- **Deployment:** https://debanjan-ti.github.io/assignment-03-employee-directory/
- **Repository:** https://github.com/debanjan-ti/assignment-03-employee-directory

## Features
- **Add Employee** modal with form validation (unique Employee ID & 10-digit phone check)
- *"Same as local address"* helper checkbox for Permanent Address
- **Edit Employee** details in place using the same modal form
- **Delete Employee** with confirmation modal dialog
- Instant **Search** across name, ID, department, phone, and addresses
- **Department Filter** and live **Employee Count** KPI cards
- Switchable **Table** and **Card** views with responsive mobile layout

## Tech Stack
- React 18 (`useState`)
- Vite 6
- External CSS3

## Run Locally
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## Project Structure
```text
src/
├── components/
│   ├── Header.jsx
│   ├── Toolbar.jsx
│   ├── EmployeeList.jsx
│   ├── EmployeeFormModal.jsx
│   └── ConfirmDeleteModal.jsx
├── data/employees.js
├── styles/directory.css
├── App.jsx
└── main.jsx
```
