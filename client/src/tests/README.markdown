# TaskFlow - MERN Task Management Application

## Overview
TaskFlow is a full-stack MERN (MongoDB, Express.js, React, Node.js) web application designed for task management. It includes features for user authentication, task creation/editing, and category management. This repository contains the source code, automated tests, test plan, and bug reports for the QA Tester Pre-Interview Technical Assessment.

## Setup Instructions
To set up and run the TaskFlow application locally:

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd taskflow-main
   ```

2. **Backend Setup**:
   - Navigate to the backend directory (e.g., `backend/`).
   - Install dependencies:
     ```bash
     npm install
     ```
   - Start the backend server (runs on `http://localhost:5000`):
     ```bash
     npm start
     ```

3. **Frontend Setup**:
   - Navigate to the frontend directory (e.g., `frontend/`).
   - Install dependencies:
     ```bash
     npm install
     ```
   - Start the frontend development server (runs on `http://localhost:5173`):
     ```bash
     npm run dev
     ```

4. **MongoDB Setup**:
   - Ensure MongoDB is running locally or provide a MongoDB URI in the backend's environment configuration (e.g., `.env` file with `MONGO_URI`).

5. **Running Tests**:
   - Install Playwright:
     ```bash
     npx playwright install
     ```
   - Run the test suite:
     ```bash
     npx playwright test
     ```
   - Tests are located in `src/tests/` and cover authentication, task management, and category management.

## Test Suite Overview
The automated test suite, written using Playwright, validates core functionalities of TaskFlow. Tests are located in `src/tests/` and include:

- **login.spec.ts**: Tests authentication functionality at `http://localhost:5173/login`.
  - **Test Cases**:
    - Successful login with valid credentials (`testtest@gmail.com`, `12345678`) and redirection to the dashboard.
    - Error message display for invalid credentials.
    - Prevention of login with a missing password, verifying the `required` attribute.
  - **Key Elements**: Email input (`input#email`), password input (`input#password`), submit button (`button[type="submit"]`), success message (`div.bg-green-500/10`), error message (`div.bg-red-500/10`).

- **tasks.spec.ts**: Tests task management features on the dashboard (`http://localhost:5173/`).
  - **Test Cases**:
    - Successful creation of a new task with title, description, due date, priority, and category.
    - Validation error when creating a task without a title.
    - Successful update of an existing task’s title and description.
  - **Key Elements**: “Add Task” button, task form (`textbox` for title/description, `combobox` for priority/category, date input), task list (`div.flex-1.min-w-0`), validation error (`please enter a task title`).

- **categories.spec.ts**: Tests category management features.
  - **Test Cases**:
    - Successful creation of a new category with a name and color.
    - Successful update of an existing category’s name.
    - Validation error when creating a category without a name.
  - **Key Elements**: “Categories” button, “Add Category” button, category name input (`textbox`), color selector (`.bg-purple-500`), category list (`div` with category name), validation error (`Please enter a category name`).

To run individual test files:
```bash
npx playwright test src/tests/login.spec.ts
npx playwright test src/tests/tasks.spec.ts
npx playwright test src/tests/categories.spec.ts
```

## Test Plan
The test plan is documented in `TEST_PLAN.pdf`, outlining the testing strategy, scope, and defect reporting procedure for TaskFlow. It covers functional testing of authentication, task management, and category management, using Playwright for automation and manual testing for UI verification.

## Bug Reports
Defects identified during testing are documented in `BUGS.pdf`, a LaTeX-generated PDF following the defect reporting procedure in `TEST_PLAN.pdf`. Three bugs (TF-BUG-001 to TF-BUG-003) cover task filtering, authentication, and bulk actions, addressing common MERN stack issues adapted to TaskFlow:

- **TF-BUG-001**: No Task Filtering by Priority (High, Medium, Low)
  - Description: The dashboard lacks a feature to filter tasks by priority, limiting task management efficiency.
  - Attachments: Task list (`TF-BUG-001-task-list.png`) and DevTools (`TF-BUG-001-devtools.png`) screenshots.
- **TF-BUG-002**: No Password Forgotten Option in Login Form
  - Description: The login form lacks a “Forgot Password” option, preventing account recovery.
  - Attachments: Login form (`TF-BUG-002-login-form.png`) and DevTools (`TF-BUG-002-devtools.png`) screenshots.
- **TF-BUG-003**: No Multiple Task Selection for Bulk Actions
  - Description: The task list does not support multi-select for bulk actions (e.g., delete, complete).
  - Attachments: Task list (`TF-BUG-003-task-list.png`) and DevTools (`TF-BUG-003-devtools.png`) screenshots.

Attachments are stored in the `attachments/` folder and can be generated using Chrome DevTools:
- Navigate to `http://localhost:5173/` or `http://localhost:5173/login`.
- Use Ctrl+Shift+S or DevTools (“Capture screenshot”) for UI screenshots.
- Inspect DOM elements in DevTools for HTML structure screenshots.

Bug reports in `BUGS.pdf` can be imported into Azure DevOps as work items with fields for Bug ID, Title, Description, Steps to Reproduce, Actual/Expected Results, Severity, Priority, Environment, Attachments, Reported By, Date Reported, Suggested Fix, and Investigation.

## Repository Structure
```
taskflow-main/
├── attachments/
│   ├── TF-BUG-001-task-list.png
│   ├── TF-BUG-002-login-form.png
│   ├── TF-BUG-003-task-list.png
├── src/tests/
│   ├── login.spec.ts
│   ├── tasks.spec.ts
│   ├── categories.spec.ts
├── BUGS.pdf
├── TEST_PLAN.pdf
├── README.md
├── backend/
├── frontend/
```

## Submission Notes
This repository fulfills the QA Tester Pre-Interview Technical Assessment requirements:
- **Automated Tests**: Playwright tests in `src/tests/` cover authentication (`login.spec.ts`), task management (`tasks.spec.ts`), and category management (`categories.spec.ts`).
- **Test Plan**: `TEST_PLAN.pdf` details the testing strategy and defect reporting procedure.
- **Bug Reports**: `BUGS.pdf` documents three defects with attachments in `attachments/`, importable into Azure DevOps.
- **Submission Deadline**: 22/09/2025
- **Contact**: For issues or clarification, reach out to the assessment coordinator.