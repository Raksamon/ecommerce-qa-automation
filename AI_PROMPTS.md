# AI_PROMPTS.md

This document records how AI tools were used during this assignment.

AI was used to accelerate scaffolding and brainstorming,
but architectural ownership, validation, and final decisions
remained human-driven.

---

# 1️⃣ Automation Strategy Design

## Prompt Used

"Design a risk-based automation strategy for protecting critical business flows in an e-commerce application. Focus on what to automate first for fast and safe releases."

## How AI Accelerated Work

- Helped structure thinking around business risk
- Suggested prioritizing login and cart flows
- Reinforced test pyramid and CI tiering concepts

## What Was Rejected

- Suggestion to automate full checkout flow immediately
- Suggestion to maximize coverage instead of focusing on critical path

Reason: The assignment was time-boxed.
Priority was high-signal coverage, not broad coverage.

## Validation Performed

- Reviewed assignment objective (“protect critical flows”)
- Ensured scenarios aligned with revenue-impacting paths
- Confirmed scope was realistic within time constraint

---

# 2️⃣ Framework Structure & Architecture

## Prompt Used

"Generate an enterprise-level Playwright folder structure with separation of concerns for UI automation."

## How AI Accelerated Work

- Produced initial scaffolding ideas
- Suggested separation of tests, pages, fixtures, and utilities
- Helped draft Docker-based execution structure

## What Was Rejected

- Overly complex abstraction layers
- Unnecessary base classes
- Deep inheritance hierarchy

Reason: Over-engineering reduces clarity and maintainability
for a small but scalable assignment.

## Validation Performed

- Verified clean separation between:
  - Business tests
  - Framework layer
  - Test data
- Ensured no circular dependencies
- Confirmed ease of future extension

---

# 3️⃣ Page Object Implementation

## Prompt Used

"Generate Playwright Page Object examples for SauceDemo login and cart using stable selectors."

## How AI Accelerated Work

- Generated initial boilerplate for:
  - Login page
  - Inventory page
  - Cart page
- Suggested locator strategies

## What Was Rejected

- Use of brittle CSS chains
- Hard-coded timeouts (waitForTimeout)
- Generic XPath selectors
- Overuse of text-based selectors

Reason: Stable automation requires deterministic selectors and no hard waits.

## Validation Performed

- Manual inspection of DOM in browser
- Verified selectors use:
  - id
  - stable class names
  - semantic attributes
- Executed tests multiple times locally
- Verified no flakiness

---

# 4️⃣ Docker Configuration

## Prompt Used

"Create a reproducible Docker setup for Playwright test execution."

## How AI Accelerated Work

- Provided base Playwright image reference
- Drafted docker-compose template

## What Was Rejected

- Installing dependencies via npm install instead of npm ci
- Missing volume mapping for report artifacts

Reason: Deterministic builds and artifact visibility are critical in CI environments.

## Validation Performed

- Built container from scratch
- Executed test suite inside container
- Confirmed consistent results across runs
- Verified report generation

---

# 5️⃣ Test Assertions & Validation Logic

## Prompt Used

"Suggest assertions to validate add-to-cart functionality beyond checking the cart badge."

## How AI Accelerated Work

- Suggested validating:
  - Product name
  - Product price
  - Cart item list content

## What Was Rejected

- Assertion only on cart badge count
- Overly granular UI styling validations

Reason: Badge-only validation is weak; UI styling is not business-critical.

## Validation Performed

- Cross-checked cart page content
- Ensured assertions validate business integrity (name + price match)

---

# How AI Accelerated the Overall Assignment

AI helped by:

- Speeding up boilerplate code generation
- Drafting documentation
- Structuring strategic thinking
- Suggesting test design patterns

Estimated time saved: ~40–50%

However, AI did not:

- Make architectural decisions
- Validate selector stability
- Determine final test scope
- Execute or debug tests

All generated content was reviewed, refined, and executed manually.

---

# How Correctness Was Validated

1. Multiple local test executions
2. Docker-based clean execution
3. Review of generated HTML report
4. Verification of artifacts on failure
5. Manual DOM inspection for locator stability

No AI-generated code was accepted without execution validation.

---

# Final Reflection

AI was used as a productivity accelerator, not a replacement for engineering judgment.

The final solution reflects:

- Risk-based prioritization
- Maintainable framework design
- CI-ready automation
- Clear ownership and validation process
