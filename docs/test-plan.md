# JamLoop – QA Test Plan

## 1. Objective

Validate the core functionality, input validation, and data integrity of the campaign management application.

## 2. Testing Scope

- Authentication and authorization
- Campaign creation and editing
- Form and input validation
- Campaign targeting
- Data integrity and persistence
- Application navigation

## 3. Test Case Inventory

| ID | Test Case | Priority | Automation |
|---|---|---|---|
| TC-01 | Valid login | P0 | Yes |
| TC-02 | Invalid login | P0 | Yes |
| TC-03 | Unauthorized access | P0 | Yes |
| TC-04 | Logout | P0 | Yes |
| TC-05 | Create valid campaign | P0 | Yes |
| TC-06 | Edit existing campaign | P0 | Yes |
| TC-07 | Verify saved campaign data | P0 | Yes |
| TC-08 | Date consistency after editing | P0 | Deferred |
| TC-09 | Empty required fields | P1 | Yes |
| TC-10 | Whitespace-only campaign name | P1 | Yes |
| TC-11 | Past date validation | P1 | Deferred |
| TC-12 | End date before start date | P1 | Yes |
| TC-13 | Non-numeric budget | P1 | Deferred |
| TC-14 | Negative budget | P1 | Deferred |
| TC-15 | Invalid geography | P1 | Deferred |
| TC-16 | International postal codes | P1 | Deferred |
| TC-17 | Select/deselect publishers | P1 | Yes |
| TC-18 | Select/deselect devices | P1 | Yes |
| TC-19 | Age range coverage | P2 | Deferred |
| TC-20 | Gender selection | P2 | Yes |
| TC-21 | Application navigation | P2 | Yes |

### Priority Definitions

- P0: Critical business functionality
- P1: Important functionality and validation
- P2: Secondary functionality

## 4. Automation Plan

### Tools and Framework

- Playwright
- TypeScript
- Page Object Model (POM)
- Playwright HTML Reporter

### Test Suites

| Suite | Test Cases |
|---|---|
| Authentication | TC-01, TC-02, TC-03, TC-04 |
| Campaign Management | TC-05, TC-06, TC-07 |
| Form Validation | TC-09, TC-10, TC-12 |
| Campaign Targeting | TC-17, TC-18, TC-20 |
| Navigation | TC-21 |

### Planned Coverage

- Total test cases: 21
- Planned for automation: 14
- Deferred from automation: 7

## 5. Assumptions and Limitations

- Formal business requirements were not provided.
- Test coverage and expected behavior are based on exploratory testing, observed application behavior, and reasonable business assumptions.
- A risk-based approach is used to prioritize critical workflows within the assignment's time constraints.
- Known defects and findings requiring business clarification are documented separately in [bug-report.md](./bug-report.md).
- Automation of these findings is deferred until defects are resolved or requirements are clarified.
- Unexpected failures encountered during automated testing will be reported.
- Performance and comprehensive security testing are outside the current scope.