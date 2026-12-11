# ALCHEConnect

ALCHEConnect is a browser-based student services portal for discovering fictional campus activities, viewing activity details, registering interest locally, and managing a personal shortlist.

## Live project

- **Repository:** <https://github.com/iradufashagratien/ALCHE-Connect>
- **GitHub Pages:** <https://iradufashagratien.github.io/ALCHE-Connect/> *(expected deployment URL; confirm that Pages is enabled and the site is published)*

## Run locally

No build tools, package installation, or backend are required.

1. Clone the repository:

   ```bash
   git clone https://github.com/iradufashagratien/ALCHE-Connect.git
   cd ALCHE-Connect
   ```

2. Start a local HTTP server from the repository root:

   ```bash
   python3 -m http.server 4173
   ```

3. Open <http://localhost:4173/> in your browser.

Using an HTTP server is recommended when testing page navigation, relative asset paths, and browser storage.

## Features

- Six-page experience: Home, Explore, Details, Register Interest, My Activities, and About/Contact.
- Ten fictional activities across Technology, Culture, and Wellness categories.
- JavaScript-rendered activity cards and details.
- Case-insensitive, multi-word regular-expression search with escaped metacharacters.
- Safe keyword highlighting using DOM text nodes.
- Category filtering and alphabetical sorting.
- Personal activity shortlist stored in browser `localStorage`.
- Local registration validation and activity-specific confirmation; personal information is not transmitted or stored by the application.
- Email and 10-digit student-ID validation with accessible feedback.
- Responsive layout, keyboard navigation, skip link, visible focus styles, and reduced-motion support.

## Team roles

| Member | Contribution |
|---|---|
| Gratien Iradufasha | Home and About pages, shared navigation, overall UI design, and project integration |
| Florence Dushime | Fictional activity dataset and regular-expression search functionality |
| Jemima Muthoka | Explore, Details, and My Activities pages; activity display and shortlist functionality |
| Margaret Gitau | Register Interest form, input validation, and accessible form feedback |

See [`docs/contributions.md`](docs/contributions.md) for the individual contribution statements and representative commits.

## Repository structure

The following tree reflects the documented project files and the registration-page paths discussed by the team. Keep file and folder names exactly as they appear in the repository; update this tree if the final implementation uses different names.

```text
ALCHE-Connect/
├── index.html
├── explore.html
├── details.html
├── register.html
├── my-activities.html
├── about.html
├── register.js              # Registration form logic (repository root)
├── css/
│   └── home.css             # Shared styles (as linked by register.html)
├── js/
│   └── data.js              # Shared fictional activity dataset
├── images/                  # Images and other visual assets
└── docs/
    ├── ai-use.md
    ├── contributions.md
    ├── design-rationale.md
    ├── site-map-and-wireframes.md
    ├── sources.md
    ├── test-checklist.md
    └── wireframes.md
```

**Path reminder:** because `register.js` is in the repository root, `register.html` should reference it as `src="register.js"`, not `src="js/register.js"`. The stylesheet path shown above should be `href="css/home.css"` when that is the actual file location. Confirm the paths against the files committed to GitHub before submission.

## Project documentation and evidence

- [Design rationale](docs/design-rationale.md)
- [Site map and wireframes overview](docs/site-map-and-wireframes.md)
- [Low-fidelity wireframes](docs/wireframes.md)
- [Test checklist and results](docs/test-checklist.md)
- [Individual contribution statements](docs/contributions.md)
- [AI-use disclosure](docs/ai-use.md)
- [Sources and licences](docs/sources.md)
- **Walkthrough video:** add the public video URL before final submission.

## Data and privacy

All activities and project contact details are fictional. Registration input is validated in the browser only. The application does not send registration details to a server or persist personal registration information. The shortlist is stored locally in the user's browser using `localStorage`.

The project has no backend, authentication system, database, payment processing, or remote registration submission.

## Testing status

The checklist in [`docs/test-checklist.md`](docs/test-checklist.md) records the expected tests and their current status. Items marked **Pending browser test** must not be treated as passed. Complete the checks on the deployed site and update the table with the browser/device and final results before submission.

## Walkthrough evidence


