# Individual Contribution Statements

## Gratien Iradufasha

### Gratien Iradufasha — Home, About, and Overall UI Design

I created the Home page (`index.html`) and About page (`about.html`) and led the overall UI design for ALCHEConnect. I designed the page layouts and visual style, including the Home page’s hero, campus highlights, featured activities, calls to action, and navigation. On the About page, I created the team presentation, credits, and contact-section layout. I also worked on shared styling to keep the pages visually consistent and responsive across screen sizes.

I contributed to integrating the team’s work by merging feature branches and checking that navigation and page links connected correctly. I helped resolve issues found during integration and refined the interface as the project developed. My main contribution was the page structure, visual design, and styling; the core regex search, shortlist logic, and form validation were implemented by other team members. In the walkthrough, I will explain my design decisions and demonstrate the Home and About pages.

**Representative commits:** [1cd89e2](https://github.com/iradufashagratien/ALCHE-Connect/commit/1cd89e2), [d824842](https://github.com/iradufashagratien/ALCHE-Connect/commit/d824842), [0ba3c67](https://github.com/iradufashagratien/ALCHE-Connect/commit/0ba3c67), [248f1bb](https://github.com/iradufashagratien/ALCHE-Connect/commit/248f1bb).

**Related merged PRs:** [#3](https://github.com/iradufashagratien/ALCHE-Connect/pull/3), [#5](https://github.com/iradufashagratien/ALCHE-Connect/pull/5), [#6](https://github.com/iradufashagratien/ALCHE-Connect/pull/6), [#7](https://github.com/iradufashagratien/ALCHE-Connect/pull/7), [#8](https://github.com/iradufashagratien/ALCHE-Connect/pull/8), [#12](https://github.com/iradufashagratien/ALCHE-Connect/pull/12).

## Florence Dushime

I contributed the fictional activity dataset and the regular-expression search implementation. I created activities across different categories and added search fields, tags and normalised descriptions. I implemented metacharacter escaping, case-insensitive matching, whitespace normalisation and safe highlighting without inserting raw HTML. I also contributed the explanation of how the regex features work and helped ensure that mixed-case and edge-case searches behave consistently. Representative work is visible in commits [14ac148](https://github.com/iradufashagratien/ALCHE-Connect/commit/14ac148) and [411a0c7](https://github.com/iradufashagratien/ALCHE-Connect/commit/411a0c7).

I used an array of activity objects as a single source of truth so that search, filtering and detail pages could share consistent data. My search builds on escaped, non-empty tokens and combines title, description, category and metadata in a searchable corpus. DOM highlighting avoids `innerHTML`, and repeated whitespace is collapsed before text is displayed. I also tested the logic conceptually for mixed-case terms and metacharacters such as `C++`, `(AI)`, and `UI/UX`. I can explain each regex and why escaping user input prevents an invalid or unexpected regular expression.

## Jemima Muthoka

I contributed the Explore, Details and My Activities experiences and their JavaScript DOM behaviour. My work included rendering catalogue cards, category filtering, alphabetical sorting, details links, shortlist buttons, saved-item removal and empty states. I also implemented browser-storage handling and accessible status feedback. Representative work is visible in commits [d055044](https://github.com/iradufashagratien/ALCHE-Connect/commit/d055044) and [f0bf421](https://github.com/iradufashagratien/ALCHE-Connect/commit/f0bf421). I tested the central user journeys and refined focus behaviour after removing a saved card.

The Explore page uses array filtering and sorting to combine the keyword, category and sort controls without reloading. Details uses a URL parameter to locate the selected activity and render a complete facts list. My Activities reads the stored IDs, reconstructs available cards and restores keyboard focus after removal. `localStorage` is guarded by try/catch logic so damaged or unavailable storage does not stop the page. I can explain the event listeners, DOM creation, state updates and cross-tab refresh behaviour.

## Margaret Gitau

I contributed the registration form and user-facing validation. I implemented checks for full name, institutional email, 10-digit student ID and cohort. The JavaScript reports individual error messages, validates live input and blur events, moves focus to the first invalid field, prevents invalid submission and produces a local confirmation. My representative work is visible in commits [8cc7de5](https://github.com/iradufashagratien/ALCHE-Connect/commit/8cc7de5) and [05ca015](https://github.com/iradufashagratien/ALCHE-Connect/commit/05ca015). I also reviewed the form fields for labels, required-state feedback and accessibility.

The form uses meaningful regular expressions for the institutional email and the four-field cohort pattern, with an additional name and student-ID pattern for strong validation. Each field has a label, error element and `aria-describedby` relationship, while `aria-invalid` communicates its state to assistive technology. Submission is prevented until every field is valid and the first invalid control receives focus. I also connected the form to the selected activity passed from the Details page, so the confirmation identifies the activity rather than implying that a real registration was sent. I can explain the validation patterns and edge cases during the walkthrough.
