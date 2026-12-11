# Individual Contribution Statements

## Gratien Iradufasha

### Gratien Iradufasha — Home, About, and Overall UI Design

I created the Home page (`index.html`) and About page (`about.html`) and led the overall UI design for ALCHEConnect. I designed the page layouts and visual style, including the Home page’s hero, campus highlights, featured activities, calls to action, and navigation. On the About page, I created the team presentation, credits, and contact-section layout. I also worked on shared styling to keep the pages visually consistent and responsive across screen sizes.

I contributed to integrating the team’s work by merging feature branches and checking that navigation and page links connected correctly. I helped resolve issues found during integration and refined the interface as the project developed. My main contribution was the page structure, visual design, and styling; the core regex search, shortlist logic, and form validation were implemented by other team members. In the walkthrough, I will explain my design decisions and demonstrate the Home and About pages.

**Representative commits:** [1cd89e2](https://github.com/iradufashagratien/ALCHE-Connect/commit/1cd89e2), [d824842](https://github.com/iradufashagratien/ALCHE-Connect/commit/d824842), [0ba3c67](https://github.com/iradufashagratien/ALCHE-Connect/commit/0ba3c67), [248f1bb](https://github.com/iradufashagratien/ALCHE-Connect/commit/248f1bb).

**Related merged PRs:** [#3](https://github.com/iradufashagratien/ALCHE-Connect/pull/3), [#5](https://github.com/iradufashagratien/ALCHE-Connect/pull/5), [#6](https://github.com/iradufashagratien/ALCHE-Connect/pull/6), [#7](https://github.com/iradufashagratien/ALCHE-Connect/pull/7), [#8](https://github.com/iradufashagratien/ALCHE-Connect/pull/8), [#12](https://github.com/iradufashagratien/ALCHE-Connect/pull/12).

## Florence Dushime

As Member 2 (Activity Data & Smart Search Lead) on ALCHEConnect, I put together the fictional campus activity dataset (data.js) and built the regular expression search and text formatting helpers (regex-utils.js). My goal was to give students a realistic list of campus activities across multiple categories without using any real personal information or pretending to run an official university registration system and make sure searching through them feels smooth and safe. In regex-utils.js, I wrote escapeRegExp so symbols like C++ or (AI) do not trip up or crash the search, normaliseWhitespace to tidy up extra spaces, tabs, and line breaks in descriptions, matchesActivityQuery for case insensitive and multi word matching, and appendHighlightedText to highlight matching words with <mark> elements using safe DOM nodes rather than raw HTML strings. Along the way, I tested normal searches, uppercase and multi-word queries, non-matching words, messy spacing, and special character edge cases, and documented how each regex works. You can check out my work in these commits and pull requests: 

[14ac148](https://github.com/iradufashagratien/ALCHE-Connect/commit/14ac1483f9cace4a194a8c2e1a8175df71ba6c23) , [3b24327](https://github.com/iradufashagratien/ALCHE-Connect/commit/3b24327d375abad9463765fd9fa9039eca8b5451) 

## Jemima Muthoka

I contributed the Explore, Details and My Activities experiences and their JavaScript DOM behaviour. My work included rendering catalogue cards, category filtering, alphabetical sorting, details links, shortlist buttons, saved-item removal and empty states. I also implemented browser-storage handling and accessible status feedback. Representative work is visible in commits [d055044](https://github.com/iradufashagratien/ALCHE-Connect/commit/d055044) and [f0bf421](https://github.com/iradufashagratien/ALCHE-Connect/commit/f0bf421). I tested the central user journeys and refined focus behaviour after removing a saved card.

The Explore page uses array filtering and sorting to combine the keyword, category and sort controls without reloading. Details uses a URL parameter to locate the selected activity and render a complete facts list. My Activities reads the stored IDs, reconstructs available cards and restores keyboard focus after removal. `localStorage` is guarded by try/catch logic so damaged or unavailable storage does not stop the page. I can explain the event listeners, DOM creation, state updates and cross-tab refresh behaviour.

## Margaret Gitau

I contributed the registration form and user-facing validation. I implemented checks for full name, institutional email, 10-digit student ID and cohort. The JavaScript reports individual error messages, validates live input and blur events, moves focus to the first invalid field, prevents invalid submission and produces a local confirmation. My representative work is visible in commits [8cc7de5](https://github.com/iradufashagratien/ALCHE-Connect/commit/8cc7de5) and [05ca015](https://github.com/iradufashagratien/ALCHE-Connect/commit/05ca015). I also reviewed the form fields for labels, required-state feedback and accessibility.

The form uses meaningful regular expressions for the institutional email and the four-field cohort pattern, with an additional name and student-ID pattern for strong validation. Each field has a label, error element and `aria-describedby` relationship, while `aria-invalid` communicates its state to assistive technology. Submission is prevented until every field is valid and the first invalid control receives focus. I also connected the form to the selected activity passed from the Details page, so the confirmation identifies the activity rather than implying that a real registration was sent. I can explain the validation patterns and edge cases during the walkthrough.
