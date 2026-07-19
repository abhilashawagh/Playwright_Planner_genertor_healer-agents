# Project 15 - MCP Planner, Generator, and Healer Agents

This project is a simple Playwright test automation example built around the Make Appointment flow of the CURA Healthcare app.

The goal of this project is to show how a test plan can be turned into real automated test cases using:
- Page objects
- Test modules
- Test data
- Playwright spec files

## Project Structure

```text
Project15.MCP_planner_generator_healer agents/
├── Test Plan/
│   └── make-appointment-test-plan.md
│       └── Contains the business test plan and expected scenarios
├── src/
│   ├── pages/
│   │   ├── CuraLoginPage.ts
│   │   └── CuraAppointmentPage.ts
│   │       └── Holds UI locators and simple page actions
│   ├── modules/
│   │   └── CuraAppointmentModule.ts
│   │       └── Contains the workflow logic for login and booking
│   ├── testdata/
│   │   └── curaAppointmentData.ts
│   │       └── Stores test input values like username and appointment details
│   └── tests/
│       └── cura-appointment.spec.ts
│           └── Contains the actual Playwright test cases
└── README.md
```

## Simple Flow Diagram

```text
Test Plan
   │
   ▼
Test Cases
   │
   ▼
Module Layer
   │
   ▼
Page Layer
   │
   ▼
Browser App
```

## What each folder does

### 1. Test Plan
This folder contains the test plan written in simple language.
It describes:
- what needs to be tested
- the steps to follow
- the expected results

### 2. src/pages
This folder contains page classes.
Each page class is responsible for:
- finding elements on the screen
- performing basic actions like typing, clicking, and selecting

Example:
- CuraLoginPage handles login form actions
- CuraAppointmentPage handles appointment form actions

### 3. src/modules
This folder contains modules.
Modules connect page actions into a full business flow.

Example:
- CuraAppointmentModule handles:
  - login
  - booking an appointment

### 4. src/testdata
This folder stores reusable test data.
It keeps values like:
- username
- password
- facility name
- visit date
- comment

### 5. src/tests
This folder contains the actual Playwright test cases.
These tests use the module and page layers to run the scenarios.

## Example Test Cases
The project currently includes tests for:
- successful login
- booking an appointment
- verifying the confirmation message

## How to Run the Tests
If Playwright is installed, you can run the test file with:

```bash
npx playwright test src/tests/cura-appointment.spec.ts
```

## Summary
Project 15 is a beginner-friendly Playwright project that follows a clean structure:
- Test plan first
- Page objects for UI actions
- Modules for business flows
- Tests for execution

This makes the project easy to understand, extend, and maintain.
