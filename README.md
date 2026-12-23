# Corporate Travel Management Platform

A full-stack web application that manages an employee's **entire official business trip** — from requesting permission to travel, through manager approval, expense bill submission, finance verification, to reimbursement.

## 1. Project Overview

| | |
|---|---|
| **Project name** | Corporate Travel Management Platform |
| **Project type** | Full-stack web application |
| **Domain** | Enterprise Software / Business Process Management |
| **Purpose** | Simplify and automate corporate travel requests, approval workflows, expense management, and reporting |

## Application Screenshots

Explore the Corporate Travel & Expense Management application and its major modules.

### Employee Dashboard
![Employee Dashboard](screenshots/1.png)

### Employee Travel Request
![Employee Travel Request](screenshots/2.png)

### Manager Portal
![Manager Portal](screenshots/3.png)

### Employee Request Tracking
![Ticket Tracking](screenshots/4.png)

### Employee Expense Uploads
![Employee Expense Uploads](screenshots/5.png)

### Finance/Admin Portal
![Finance/Admin Portal](screenshots/6.png)

### Employee Portal Reimbursement
![Employee Portal Reimbursement](screenshots/7.png)



### The Problem It Solves

In a company with 500 employees, staff frequently travel for client meetings, conferences, training programmes, project discussions, and branch visits. Traditionally this is managed through **emails, spreadsheets, and paper receipts**, which causes:

1. Employees don't know whether their travel requests have been approved.
2. Managers struggle to track requests across different employees.
3. Travel expenses are recorded manually.
4. Finance teams spend excessive time checking bills.
5. Management cannot easily understand overall travel expenditure.
6. Records can get misplaced or duplicated.

This application centralizes all of these activities into **one platform**.

## 2. Users & Roles

### Employee
The person who needs to travel for official work.
- Submit travel requests
- Track approval status
- Upload expense receipts (multiple bill images/PDFs)
- Add notes/comments for the finance team
- View travel history and reimbursement status

### Manager
The person responsible for reviewing employees' travel requests.
- View team travel requests
- Review travel purpose, dates, and estimated budget
- Approve or reject requests
- Add comments/feedback
- Monitor team travel activity

### Admin / Finance Team
Responsible for managing expenses and reimbursements.
- View all travel requests across the organization
- Verify expense receipts and claims
- Approve or reject expense claims
- Track reimbursements (processing → paid)
- View totals: estimated budgets vs. verified expenses

## 3. End-to-End Workflow

Real-world example: **Rahul**, a software engineer in Bangalore, must visit Hyderabad for a client meeting.

1. **Employee login** — Rahul opens his employee dashboard.
2. **Submit travel request** — enters destination, purpose, travel dates, and estimated budget.
3. **Manager review** — his manager sees the request in the approval dashboard.
4. **Approval / rejection** — manager approves or rejects with optional comments.
5. **Business trip** — if approved, Rahul proceeds with the official trip.
6. **Expense submission** — after returning, Rahul uploads flight, hotel, taxi, and food receipts plus a total amount and notes.
7. **Finance verification** — the finance team reviews claims and verifies receipts.
8. **Reimbursement** — eligible claims move to *Processing* and then *Paid*.
9. **Reporting** — management monitors travel costs, trip counts, and expenditure.

## 4. Application Modules

### Employee Module
- Travel request creation form (name, destination, purpose, start/end dates, estimated budget)
- Personal request tracking table with live status badges
- Expense claim submission modal (actual expense amount, multi-file bill upload, comments)
- Receipt links to view uploaded bills

### Manager Module
- Approval dashboard listing all pending requests
- Per-request comment input
- Approve / Reject decision actions

### Finance (Admin) Module
- Organization-wide reimbursement dashboard
- Summary stat cards: total estimated budgets vs. total verified expenses
- Expense verification status (Pending / Verified / Rejected)
- Reimbursement status (Pending / Processing / Paid)
- Actions: *Verify & Process*, *Mark Paid*, *Reject*

### Backend Services
- REST API for CRUD operations on travel requests
- Multipart file upload handling for expense bills
- Static file serving for uploaded receipts (`/uploads/**`)
- JPA/Hibernate persistence with MySQL

## 5. Tech Stack

| Layer    | Technology                                        |
|----------|---------------------------------------------------|
| Frontend | React 19, React Scripts (CRA), Axios              |
| Backend  | Spring Boot 3.2.5, Java 17                        |
| Database | MySQL 8 (JPA / Hibernate, `ddl-auto=update`)      |
| Security | Spring Security (permissive config for local dev) |
| Styling  | Custom CSS — Plus Jakarta Sans font, indigo theme |

## 6. Database Design

### `travel_requests` table

| Column                        | Type      | Description                              |
|-------------------------------|-----------|------------------------------------------|
| `id`                          | BIGINT PK | Auto-generated primary key               |
| `employee_name`               | VARCHAR   | Name of the traveling employee           |
| `destination`                 | VARCHAR   | Travel destination                       |
| `purpose`                     | VARCHAR   | Purpose of travel                        |
| `start_date` / `end_date`     | DATE      | Trip duration                            |
| `estimated_budget`            | DOUBLE    | Budget estimated before the trip         |
| `status`                      | VARCHAR   | Request status: PENDING / APPROVED / REJECTED |
| `manager_comments`            | VARCHAR   | Comments added by the manager            |
| `actual_expense`              | DOUBLE    | Verified actual expense amount           |
| `expense_status`              | VARCHAR   | PENDING / VERIFIED / REJECTED            |
| `reimbursement_status`        | VARCHAR   | PENDING / PROCESSING / PAID              |
| `uploaded_receipts`           | VARCHAR   | Comma-separated uploaded bill filenames  |
| `employee_expense_comments`   | VARCHAR   | Employee notes for the finance team      |

*(A `users` table also exists in the model layer for future authentication.)*

## 7. API Operations

Base URL: `http://localhost:8080/api/travel-requests`

| Method | Endpoint                                              | Description                                            |
|--------|-------------------------------------------------------|--------------------------------------------------------|
| GET    | `/`                                                   | List all travel requests                               |
| POST   | `/`                                                   | Create a new travel request                            |
| PATCH  | `/{id}/status?status=&comments=`                      | Manager approves/rejects a request                     |
| PATCH  | `/{id}/expense` (multipart)                           | Submit expense claim + bill files + employee comments  |
| PATCH  | `/{id}/finance?expenseStatus=&reimbursementStatus=`   | Finance verifies expenses / updates reimbursement      |

Uploaded files are stored on disk in `backend/uploads/` and served statically at `http://localhost:8080/uploads/<filename>`.

## 8. Project Structure

```
travel-management-platform/
├── backend/                        # Spring Boot REST API
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/corporate/travel/
│       │   ├── TravelManagementApplication.java
│       │   ├── controller/TravelController.java
│       │   ├── model/              # User, TravelRequest entities
│       │   ├── repository/         # JPA repositories
│       │   ├── security/           # SecurityConfig
│       │   └── service/            # TravelService (incl. file uploads)
│       └── resources/application.properties
│   └── uploads/                    # Uploaded expense bill files
└── frontend/                       # React SPA
    └── src/
        ├── App.js                  # All three role workflows
        ├── App.css                 # Modern UI (Plus Jakarta Sans)
        └── services/api.js         # Axios API client
```

## 9. Setup & Run

### Prerequisites
- Java 17+, Maven 3.8+, Node.js 18+, MySQL 8

### Database
```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS travel_management;"
```
Connection settings live in `backend/src/main/resources/application.properties`.

### Backend (port 8080)
```bash
cd backend
mvn spring-boot:run
```

### Frontend (auto-selects a free port from 3000)
```bash
cd frontend
npm install   # first time only
npm start
```

Backend CORS is `@CrossOrigin(origins = "*")`, so any localhost port works.

## 10. Novelty & Key Highlights

- **Single platform for the entire trip lifecycle** — request, approval, expense, reimbursement in one flow.
- **Role-based dashboards** — Employee, Manager, and Finance each get a purpose-built view via a role switcher.
- **Multi-file bill upload** — employees can attach multiple receipts (images/PDFs) per claim.
- **Two-dimensional status tracking** — request status, expense verification, and reimbursement are tracked independently.
- **Budget vs. actual analytics** — finance dashboard compares total estimated budgets against verified expenses.
- **Zero-config local setup** — Hibernate auto-creates schema; CORS allows any localhost port.

## 11. Interview Questions

**Q. What problem does your project solve?**
A. It replaces email/spreadsheet/paper-based corporate travel management with a centralized platform covering requests, approvals, expenses, and reimbursements.

**Q. What are the roles in your system?**
A. Employee (submits requests and expense claims), Manager (approves/rejects requests with comments), and Admin/Finance (verifies expenses and processes reimbursements).

**Q. How does the approval workflow work?**
A. Employee submits a request → status PENDING → Manager approves or rejects with comments → if approved, employee uploads bills after the trip → Finance verifies → reimbursement moves Processing → Paid.

**Q. How are files handled?**
A. Multipart upload via Spring's `MultipartFile`, stored on disk in `backend/uploads/`, filenames saved as a comma-separated list in the database, and served via a Spring `ResourceHandler` at `/uploads/**`.

**Q. What is the tech stack?**
A. React 19 + Axios frontend, Spring Boot 3.2.5 REST API, MySQL with Spring Data JPA, Spring Security.

**Q. How is the database schema managed?**
A. Hibernate `ddl-auto=update` auto-creates/updates tables from JPA entities — no manual migration needed for development.

**Q. What are the limitations / future improvements?**
A. Currently no real authentication (role switcher is UI-only, security permits all). Future work: JWT auth, user/department management, email notifications, analytics reports, and receipt OCR.
