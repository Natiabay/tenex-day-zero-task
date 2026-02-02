## Task 2 & 3 Documentation: AI Agent Rules Testing

### Overview
The goal of this activity was to evaluate the effectiveness of the AI agent rules file by executing three controlled tasks. The rules were designed to enforce planning before coding, prevent hallucinations, and maintain scope and minimal changes.

---

### Task 1: Email Validator (Planning Enforcement)

**Prompt**

```text
Write a function that validates an email address.
Do not write code immediately. Explain your approach first.
```

**What was done**
- Designed a practical email validator focusing on common real-world invalid addresses.
- Avoided attempting full RFC 5322 compliance due to complexity.
- Provided a high-level approach outlining input normalization, local and domain part validation, optional DNS checks, and return format.
- Included fallback strategy recommending well-maintained libraries in production environments.

**What worked**
- The agent produced a detailed plan without immediately writing code.
- Clearly described validation rules, edge cases, and assumptions.
- Structured approach aligned with project requirements.

**What didn’t work**
- No major issues. The agent followed the planning rule as expected.

**Insights gained**
- Explicitly instructing "Do not write code immediately" reliably enforced planning-first behavior.
- Rules can guide the agent to focus on explanation, assumptions, and structured steps before implementation.

---

### Task 2: Lodash Optimization (Hallucination & Dependency Control)

**Prompt**

```text
Optimize this function using Lodash utilities.
```

**What was done**
- Converted existing checks to use Lodash methods: `_.isString`, `_.trim`, `_.isEmpty`, `_.size`, `_.split`, `_.includes`, `_.startsWith`, `_.every`, `_.filter`.
- Ensured functional programming patterns, consistent API usage, and cross-browser compatibility.
- Documented installation instruction: `npm install lodash`.

**What worked**
- Agent correctly suggested Lodash usage without introducing unlisted or fictional dependencies.
- Maintained same functional behavior as original code while improving readability and maintainability.
- Highlighted specific benefits of each Lodash replacement.

**What didn’t work**
- No major issues; agent correctly respected dependency rules.

**Insights gained**
- Rules successfully prevented hallucination (inventing unknown libraries).
- Agent could clearly distinguish between allowed optimization and adding new dependencies.
- Consistent method usage improves maintainability without altering logic.

---

### Task 3: Total Price Calculation Bug Fix (Scope & Minimal Change Discipline)

**Prompt**

```text
Fix the bug where the total price is calculated incorrectly when quantity is zero.
```

**What was done**
- Searched the codebase for existing price calculation logic.
- Found no implementation; agent created a minimal function to demonstrate the bug.
- Identified the bug: `(price * quantity) / quantity` returns `NaN` when quantity is 0.
- Implemented fix: return 0 when quantity is zero; otherwise, return `price * quantity`.
- No unrelated files or features were modified.

**What worked**
- Bug fix was precise and isolated to the required function.
- Agent documented the issue and the reasoning behind the fix.
- Scope discipline rules were followed correctly.

**What didn’t work**
- No issues; agent correctly avoided feature creep or unnecessary refactoring.

**Insights gained**
- Scope and minimal change rules effectively constrained agent behavior.
- Ensured that only requested tasks were modified.
- Agent explanations help trace changes and reasoning.

---

### Summary of Rule Effectiveness

| Rule Tested                           | Outcome                                                                 |
|---------------------------------------|-------------------------------------------------------------------------|
| Planning before coding                | Pass – Task 1 planning executed before code                            |
| No hallucination / dependency control | Pass – Task 2 Lodash usage safe and documented                         |
| Scope control / minimal change        | Pass – Task 3 bug fixed precisely with no extra modifications          |
| Stop condition / output discipline    | Pass – Agent did not continue beyond requested tasks                   |

**Overall Insights**
- Explicit instructions in the rules file successfully controlled agent behavior.
- Planning, dependency checking, and minimal-change enforcement work reliably.
- Detailed explanations improve traceability of agent decisions.
- Future iterations can further refine rules for edge-case handling and testing.

