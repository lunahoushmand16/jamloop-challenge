# JamLoop – Bug Report and Exploratory Findings

## 1. Test Environment

- **Application:** JamLoop Campaign Management
- **Environment:** Local development
- **URL:** http://localhost:3000
- **Testing Method:** Manual exploratory testing

---

## 2. Defect Summary

| ID | Description | Severity | Status |
|---|---|---|---|
| BUG-01 | Start and End dates reversed during editing | High | Reproduced |
| BUG-02 | Past dates accepted through manual input | High | Reproduced |
| BUG-03 | Invalid budget values accepted | High | Reproduced |
| BUG-04 | Insufficient geography validation | Medium | Requires clarification |
| BUG-05 | Postal code validation not country-specific | Medium | Requires clarification |
| BUG-06 | Missing age boundary in targeting options | Low | Requires clarification |

---

## 3. Confirmed Defects

---

### BUG-01 — Start and End Dates Reversed During Editing

| Severity | Priority | Status |
|---|---|---|
| High | P1 | Reproduced |

**Steps to Reproduce:**

1. Log in with valid credentials.
2. Create a campaign with valid Start and End dates.
3. Navigate to the campaign list.
4. Open the campaign for editing.
5. Observe the date fields.
6. Save the campaign and return to the campaign list.

**Expected Result:**

Start and End dates remain consistent throughout the editing workflow.

**Actual Result:**

Start and End dates are reversed in the edit form and saved incorrectly after submission.

**Impact:**

Incorrect campaign scheduling and compromised data integrity.

---

### BUG-02 — Past Dates Accepted Through Manual Input

| Severity | Priority | Status |
|---|---|---|
| High | P1 | Reproduced |

**Steps to Reproduce:**

1. Open the Create Campaign form.
2. Complete the required fields.
3. Manually enter Start and End dates in the past, with the End date after the Start date.
4. Submit the campaign.

**Expected Result:**

Past dates should be rejected, consistent with the calendar picker restrictions.

**Actual Result:**

The campaign is successfully created with past dates. This behavior was also reproduced in the Edit Campaign workflow.

**Impact:**

Inconsistent date validation and potentially invalid campaign scheduling.

---

### BUG-03 — Invalid Budget Values Accepted

| Severity | Priority | Status |
|---|---|---|
| High | P1 | Reproduced |

**Steps to Reproduce:**

1. Open the Create Campaign form.
2. Complete the other required fields with valid data.
3. Enter `abc` in the Budget field.
4. Submit the campaign.
5. Repeat with `-100`.

**Expected Result:**

Non-numeric and negative budget values should be rejected.

**Actual Result:**

Campaigns are successfully created with both invalid budget values.

**Impact:**

Invalid financial data and unreliable campaign budgeting.

---

## 4. Potential Defects — Business Clarification Required

The following behaviors were identified during exploratory testing. However, formal business requirements are needed to determine whether they are defects or intended functionality.

---

### BUG-04 — Insufficient Geography Validation

| Severity | Priority | Status |
|---|---|---|
| Medium | P2 | Requires clarification |

**Actual Behavior:**

Invalid country and city values, including numeric values, can be saved.

**Proposed Expected Behavior:**

Geography fields should accept valid location data and maintain consistency between country, state, city, and postal code.

**Impact:**

Potentially incorrect geographic targeting.

**Clarification Required:**

What geographic validation rules and supported locations are required?

---

### BUG-05 — Postal Code Validation Not Country-Specific

| Severity | Priority | Status |
|---|---|---|
| Medium | P2 | Requires clarification |

**Actual Behavior:**

The ZIP code field accepts only five numeric characters regardless of the country.

**Proposed Expected Behavior:**

Postal code validation should follow the selected country's postal code format.

**Impact:**

Valid international postal codes cannot be entered.

**Clarification Required:**

Whether international campaign targeting is supported.

---

### BUG-06 — Missing Age Boundary

| Severity | Priority | Status |
|---|---|---|
| Low | P3 | Requires clarification |

**Actual Behavior:**

The first age range is `< 5 yrs`, followed by `6 yrs - 12 yrs`, leaving age 5 uncovered.

**Proposed Expected Behavior:**

Age ranges should provide continuous coverage, for example, `< 6 yrs` followed by `6 yrs - 12 yrs`.

**Impact:**

Incomplete demographic targeting options.

**Clarification Required:**

Whether age ranges are intended to provide continuous coverage.

---

## BUG-07: Forgot Password link is not functional

- Severity: Medium
- Priority: P1 (High)
- Status: Open

### Steps to Reproduce
1. Open the application.
2. Navigate to the Sign In form.
3. Click the Forgot Password link.

### Actual Result
The link does not initiate password recovery.

### Expected Result
The link should initiate a password recovery process.

### Impact
Users who forget their passwords cannot recover access
to their accounts. This impacts account accessibility
and production readiness.

### Automation Status
Deferred due to the known defect and assessment
time constraints.

---

## 5. Suggested UX and Functional Improvements

These recommendations are not classified as confirmed defects.

| ID | Recommendation |
|---|---|
| UX-01 | Add required-field indicators. |
| UX-02 | Add removal icons to selected dropdown items. |
| UX-03 | Improve dropdown interaction and closing behavior. |
| UX-04 | Provide geography autocomplete or controlled selections. |
| UX-05 | Add Cancel or Back buttons to campaign forms. |
| UX-06 | Consider a dedicated campaign details view. |
| UX-07 | Consider campaign
| UX-08 | Disable the Sign In button until both username and password fields are populated. |
| UX-09 | Provide sign-up functionality for new users. |
| UX-10 | Add campaign sorting by Start Date. |