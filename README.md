# E-Commerce Automation Test Suite

Automation test project built with Playwright (TypeScript)  
to validate critical business flows of an e-commerce application.

Target system used for this assignment:
https://www.saucedemo.com

---

# 🎯 Automation Approach

## Why UI Automation?

For this assignment, UI-level automation was prioritized.

Reasoning:

- The objective is to protect critical business flows (login, product browsing, cart).
- Revenue-impacting flows must be validated at the user interaction level.
- UI tests provide true end-to-end confidence across frontend and backend layers.

## Why not API-only?

API tests are faster and more stable but:
- They do not validate UI integration issues.
- They do not protect the real customer journey.

## Recommended Real-World Strategy (Hybrid)

In production, I would recommend:

- API tests → cover business logic (pricing, cart calculation)
- UI tests → protect core user journeys (smoke suite)
- Integration tests → validate service contracts

This assignment focuses on high-signal UI coverage.

---

# 🧰 Tools Chosen

## Playwright

Chosen because:

- Modern, reliable auto-waiting
- Built-in test runner
- Parallel execution support
- Native artifact collection (screenshots, videos, traces)
- Strong CI integration

## TypeScript

- Improves maintainability
- Provides type safety
- Better scalability for larger test suites

## Docker

- Reproducible execution
- CI-ready setup
- Eliminates “works on my machine” issues

---

# 🏗 Project Structure

tests/ → Business test flows
framework/
├── pages/ → Page Objects
├── fixtures/ → Custom fixtures
└── utils/ → Reusable helpers
data/ → Test data
docker/ → Docker configuration
playwright.config.ts


---

# 🧪 Covered Scenarios

- Login (happy path)
- Invalid login (error validation)
- Browse inventory
- Open product detail
- Add product to cart
- Verify:
  - Product name
  - Product price
  - Cart quantity badge
  - Cart content integrity
- Cart persistence within same session

---


These can be passed via:

- Shell export
- CI environment variables
- Docker Compose environment section

If not provided, default baseURL is set in `playwright.config.ts`.

---

# 🚀 How to Run Tests Locally

## Option 1 — Local Execution

Install dependencies:
npm install
npx playwright install --with-deps


Run tests:
npm test

Run in headed mode:
npx playwright test --headed

Open report:
npx playwright show-report


---

## Option 2 — Run with Docker

Build and execute:
docker compose -f docker/docker-compose.yml up --build

Reports and artifacts will be generated in:
playwright-report/

---

# 📸 Test Artifacts (On Failure)

Playwright is configured to capture:

- Screenshot on failure
- Video on failure
- Trace file (optional, if enabled)

Artifacts are stored under:
test-results/

To open trace viewer:
npx playwright show-trace path/to/trace.zip

HTML report:
playwright-report/index.html

---

# 🧾 Example Output

Successful run:
Running 3 tests using 1 worker
✓ login.spec.ts (2.3s)
✓ cart.spec.ts (3.1s)
✓ invalid-login.spec.ts (1.2s)
3 passed (6.6s)

Failure example:
1 failed, 2 passed (7.4s)
Error: expected "Swag Labs Backpack" but received "Swag Labs Bike Light"


Artifacts will include:

- Screenshot of failure state
- Recorded video
- Trace file for debugging

---

# 🔄 CI Strategy (Recommended)

Pull Request:
- Run smoke tests only
- Block merge on failure

Main branch:
- Full regression suite

Nightly:
- Extended suite / cross-browser execution

---

# 📈 Quality Philosophy

Automation is designed to:

- Protect revenue-critical flows
- Provide fast feedback
- Reduce regression risk
- Enable safe, frequent releases

Priority: reliability and signal over raw coverage.
