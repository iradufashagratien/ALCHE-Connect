# Test Checklist and Results

Record the browser and device for the final walkthrough. This checklist should be completed again after GitHub Pages deployment.

| Area | Input or action | Expected result | Final status |
|---|---|---|---|
| Mixed-case search | `c++` or `DEBATE` | Finds the same activities as lowercase/mixed-case input | Pending browser test |
| Multi-word search | `coding coffee` | Matches activities containing every search word | Pending browser test |
| Metacharacter search | `C++`, `(AI)`, `UI/UX`, `?` | No page crash; metacharacters match where applicable | Pending browser test |
| Safe highlighting | Search for `(AI)` or `C++` | Matching text appears in `<mark>` elements and is not injected as HTML | Pending browser test |
| Whitespace | Inspect descriptions containing repeated spaces | Displayed description has a single space between words | Pass - implementation uses `\s+` normalisation |
| Category filter | Choose Technology, Culture or Wellness | Only matching cards remain | Pending browser test |
| Sorting | Choose A-Z and Z-A | Card order changes alphabetically | Pending browser test |
| Empty result | Search `zzzzzz` | Empty state appears and result count is zero | Pending browser test |
| Clear filters | Activate reset | Search, category and sort reset | Pending browser test |
| Details | Open `details.html?id=robotics-ai-lab` | Correct title, description, facts and actions appear | Pending browser test |
| Invalid details ID | Open `details.html?id=missing` | Not-found state and link to Explore appear | Pending browser test |
| Shortlist add/remove | Use add and remove buttons | Card count updates; item appears/disappears | Pending browser test |
| Shortlist persistence | Refresh the browser | Saved items remain in `localStorage` | Pending browser test |
| Student ID valid | `1234567890` | No student-ID error | Pending browser test |
| Student ID invalid | `123`, `123456789A`, `12345678901` | Specific 10-digit error appears | Pending browser test |
| Email valid | `james@alustudent.com` | No email error | Pending browser test |
| Email invalid | `james@gmail.com`, `james@`, `@alustudent.com` | Institutional-email error appears | Pending browser test |
| Name valid | `James Kiongo` | No name error | Pending browser test |
| Name invalid | `James123` or one-character input | Specific name error appears | Pending browser test |
| Cohort valid | `Feb2026`, `October2027`, `OCT2027` | No cohort error | Pending browser test |
| Cohort invalid | `2026`, `March2026` | Specific cohort error appears | Pending browser test |
| Selected activity | Open Register Interest from a details page | Activity title, category, schedule and venue appear | Pending browser test |
| Valid submission | Complete all fields with valid values | Success names the selected activity and states that no data was sent | Pending browser test |
| Invalid submission | Submit one or more invalid fields | Submission stops and focus moves to the first invalid field | Pending browser test |
| Mobile navigation | Use menu at 960px and below | Menu opens/closes, Escape closes and focus returns | Pending browser test |
| Responsive layout | Test 1280px, 960px, 768px and 375px widths | No overflow; content remains usable | Pending browser test |
| Reduced motion | Enable `prefers-reduced-motion` | Animations/transitions are disabled | Pending browser test |
| Keyboard | Navigate with Tab and activate controls with Enter/Space | Controls are reachable and usable | Pending browser test |
| Team images | Open About page | All four team portraits load with alt text | Pending browser test |
| Contact form | Submit valid/invalid values | Specific errors or local confirmation appear; no external submission occurs | Pending browser test |

## Edge cases covered by implementation

- **Regex metacharacters:** `escapeRegExp()` escapes `.*+?^${}()|[]\` before creating a search expression.
- **Empty search:** zero tokens cause all activities to match.
- **Duplicate search words:** query tokens are deduplicated case-insensitively.
- **Corrupted localStorage:** stored JSON is caught and a safe empty/fallback shortlist is used.
- **Invalid activity ID:** the details page displays a not-found state.
- **Missing selected activity:** the registration page displays “No activity selected” and a link to Explore.
