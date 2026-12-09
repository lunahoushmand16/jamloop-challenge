# JamLoop QA Automation Assessment

## 1. Overview

This assessment focuses on evaluating application quality,
identifying functional defects, and implementing a maintainable
end-to-end automation framework to support regression testing
and future releases.

Since formal business requirements were not provided, the
testing scope was defined based on exploratory testing,
observed application behavior, and risk-based prioritization.

## 2. Tools and Technologies

- Playwright
- TypeScript
- Node.js
- pnpm
- Chromium
- GitHub Actions
- Page Object Model (POM)

## 3. Testing Scope

The automation framework covers:

- Authentication and unauthorized access
- Campaign creation and editing
- Campaign data persistence
- Required-field validation
- Invalid input and date-range validation
- Publisher and device selection
- Gender selection
- Application navigation
- Basic smoke testing

Known defects and suggested improvements are documented
separately.

## 4. Framework Structure

```text
.github/
└── workflows/
    └── playwright.yml

docs/
├── automation-readme.md
├── test-plan.md
└── bug-report.md

tests/
├── pages/
│   ├── CampaignFormPage.ts
│   ├── CampaignListPage.ts
│   └── LoginPage.ts
└── specs/
    ├── auth.spec.ts
    ├── campaign.spec.ts
    ├── smoke.spec.ts
    ├── targeting.spec.ts
    └── validation.spec.ts

playwright.config.ts
```

## 5. Installation and Setup

Install project dependencies:

```bash
pnpm install --frozen-lockfile
```

Install the Chromium browser:

```bash
pnpm exec playwright install chromium
```

Playwright automatically starts the application through
the webServer configuration when needed.

The application runs at http://localhost:3000.

## 6. Running Tests

Run all tests in headless mode:

```bash
pnpm test:e2e
```

Run tests in headed mode:

```bash
pnpm test:e2e:headed
```

Open Playwright interactive UI:

```bash
pnpm test:e2e:ui
```

Run an individual test suite:

```bash
pnpm exec playwright test tests/specs/campaign.spec.ts
```

Run a specific test case:

```bash
pnpm exec playwright test --grep "TC-06"
```

Open the HTML test report:

```bash
pnpm test:e2e:report
```

## 7. Test Execution Results

| Test Suite | Total | Passed | Failed |
|---|---:|---:|---:|
| Smoke Testing | 1 | 1 | 0 |
| Authentication | 4 | 4 | 0 |
| Campaign Management | 3 | 3 | 0 |
| Form Validation | 3 | 3 | 0 |
| Targeting and Navigation | 4 | 4 | 0 |
| **Total** | **15** | **15** | **0** |

- Execution mode: Headless
- Browser: Chromium
- Workers: 1
- Execution time: 38.2 seconds
- Pass rate: 100%

These results represent the implemented automation scope,
not the overall quality of the application.

## 8. Framework Design Decisions

- Page Object Model separates locators and reusable actions
  from test scenarios.
- Role-based and label-based locators improve readability
  and reduce dependency on HTML structure.
- Playwright auto-waiting and web-first assertions are used
  to reduce timing-related failures.
- beforeEach hooks provide reusable test setup without
  introducing unnecessary abstraction.
- Unique campaign names reduce test data conflicts.
- Sequential execution reduces interference with shared
  application data.
- Retries are disabled to expose failures rather than
  automatically rerunning them.
- Screenshots, videos, and traces are retained on failure
  to support debugging.

## 9. Continuous Integration

A lightweight GitHub Actions workflow is configured to
execute regression tests on:

- Pull requests targeting the main branch.
- Pushes to the main branch, including merges.

The workflow installs dependencies, prepares Chromium,
and executes the Playwright regression suite.

This provides automated regression feedback to support
future releases.

CI execution status: Successfully verified on GitHub Actions.
- Workflow status: Passed
- Total workflow duration: 1 minute 50 seconds
- Automated test results summary: Enabled

## 10. Assumptions and Limitations

- Formal business requirements were not provided.
- Testing priorities were based on functional risk and
  observed application behavior.
- Automation focuses on critical user workflows within
  the assessment time constraints.
- Known defective scenarios were documented and deferred
  from the current automation scope.
- Testing was limited to Chromium.
- Application source code was not modified to resolve
  identified functional defects.

## 11. Future Improvements

With additional time, I would:

- Introduce custom Playwright fixtures to centralize
  authentication, Page Object initialization, and test setup.
- Centralize reusable test data.
- Expand automation coverage after known defects are resolved.
- Add API-level testing for data validation and persistence.
- Expand cross-browser testing to Firefox and WebKit.
- Configure scheduled nightly regression runs.
- Publish Playwright reports as GitHub Actions artifacts.
- Introduce isolated test data and automated cleanup to
  support reliable parallel execution.
- Add post-deployment smoke testing.

## 12. Supporting Documentation

- [Test Plan](./test-plan.md)
- [Bug Report and Recommendations](./bug-report.md)