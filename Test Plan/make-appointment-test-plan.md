# Make Appointment - Success Test Plan

## Objective
Verify that a logged-in user can successfully create an appointment from the CURA Healthcare Service application and see the confirmation message.

## Application Under Test
URL: https://katalon-demo-cura.herokuapp.com/

## Preconditions
- The application is accessible.
- The user is able to reach the login page.
- Valid demo credentials are available:
  - Username: John Doe
  - Password: ThisIsNotAPassword

## Test Data
- Facility: Tokyo CURA Healthcare Center
- Apply for hospital readmission: No
- Healthcare Program: Medicare
- Visit Date: 28/09/2025
- Comment: Routine checkup

## Test Scenarios

### 1. Successful Login
**Steps**
1. Open the application URL.
2. Click Make Appointment.
3. Enter username John Doe.
4. Enter password ThisIsNotAPassword.
5. Click Login.

**Expected Result**
- User is successfully logged in.
- The appointment form is displayed with the title Make Appointment.

### 2. Submit a Valid Appointment
**Steps**
1. On the Make Appointment page, confirm the default facility is Tokyo CURA Healthcare Center.
2. Leave the hospital readmission checkbox unchecked.
3. Confirm the Medicare radio option is selected.
4. Enter Visit Date as 28/09/2025.
5. Enter Comment as Routine checkup.
6. Click Book Appointment.

**Expected Result**
- The user is redirected to the appointment confirmation screen.
- The confirmation page displays the appointment details.

### 3. Verify Confirmation Message
**Steps**
1. Review the confirmation screen after booking.

**Expected Result**
The confirmation message should include:
- Facility: Tokyo CURA Healthcare Center
- Apply for hospital readmission: No
- Healthcare Program: Medicare
- Visit date: 28th september 2025

## Expected Test Cases

| Test Case ID | Scenario | Expected Result |
|---|---|---|
| TC01 | Login with valid credentials | User logs in successfully and reaches the appointment form |
| TC02 | Access Make Appointment page after login | Make Appointment form is visible |
| TC03 | Fill appointment form with valid values | All fields accept input and the form is ready for submission |
| TC04 | Submit appointment with valid data | Appointment is booked successfully |
| TC05 | Verify confirmation content | Confirmation page shows the expected facility, readmission value, healthcare program, and visit date |

## Notes
- The success message should be validated exactly against the displayed confirmation text.
- If the application enforces a future-date rule, use a valid future date during execution, but the confirmation content should still match the selected values.
