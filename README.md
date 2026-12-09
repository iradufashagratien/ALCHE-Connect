 ALCHEConnect – STUDENT ACTIVITIES DISCOVERY PORTAL

1. Project Overview

ALCHEConnect is a student-friendly, browser-based campus discovery portal designed to help incoming and current university students discover extracurricular activities, explore student communities, and express interest in clubs, workshops, sports, and social events.

The platform serves as an interactive digital noticeboard and personal activity planner. Students can browse available activities, search using keywords, filter and sort activities, view detailed information, save their favourites, and complete a registration-interest form.

The project focuses on creating an accessible, responsive, and user-friendly experience using fundamental front-end web development technologies.

 Project Objectives

- Make campus activities easier for students to discover.
- Encourage student participation in extracurricular activities.
- Provide an organised platform for browsing clubs, workshops, sports, and social events.
- Demonstrate practical applications of HTML, CSS, JavaScript, and Regular Expressions.
- Apply responsive design and accessibility principles.
- Develop collaborative software development skills through Git and GitHub.

2. Project Scope and Limitations

ALCHEConnect is a front-end-only project. It operates entirely within the user's browser and does not require a backend server or database.

The project follows these principles:

- No backend infrastructure.
- No database integration.
- No real authentication or login system.
- No payment processing.
- Fictional activity information and sample student details are used for demonstration.
- Browser storage (`localStorage`) can be used to retain shortlisted activities.
- Registration-interest submissions are validated locally and display an on-screen confirmation.

Important:The registration form demonstrates client-side validation. It does not submit student information to the university or create an actual university registration.

3. Website Features and Pages

The portal is organised into six interconnected pages.

3.1 Home Page – index.html

The Home page introduces ALCHEConnect and communicates its purpose to visitors.

Key features include:
- A welcoming headline and introduction.
- Navigation to the main sections of the website.
- Featured campus activities.
- Calls to action directing users to explore activities.
- A consistent website layout and visual identity.

 3.2 Explore Page – explore.html

The Explore page acts as the main activity discovery section.

Expected functionality includes:
- Displaying fictional campus activities.
- Keyword-based search.
- Category filtering.
- Sorting activities.
- Dynamically displaying activity information.
- Providing access to individual activity details.

The search functionality is designed to support case-insensitive queries and special characters without causing regular expression errors.

 3.3 Details Page – details.html

The Details page provides more information about an activity selected from the Explore page.

Expected information includes:
- Activity title and description.
- Category.
- Meeting schedule.
- Campus location.
- An option to save or remove an activity from the shortlist.
- A link to register interest.

 3.4 Register Interest Page – register.html

The Register Interest page allows students to enter sample details and check whether their information follows the required input patterns.

The form contains four fields:

1. Full Name
2. Institutional Email
3. Student ID
4. Cohort

Validation rules implemented:

 Field 
 Validation requirement 
Example of valid input
Full Name 
Letters only, with spaces permitted between names.
James Kiongo 
Institutional Email
Must contain a valid username followed by `@alustudent.com`
james@alustudent.com
Student ID
 Must contain exactly 10 digits. 
1234567890
Cohort 
Must contain February or October followed by a four-digit year. 
Feb2026 or OCT2027 




The form uses JavaScript and Regular Expressions to validate the entries.

Form behaviour:

- Empty fields trigger clear error messages.
- Invalid entries are rejected.
- Error messages explain the expected format.
- Invalid submissions are prevented.
- Valid entries produce an on-screen confirmation message.
- The form does not send information to a backend or university system.

3.5 My Activities Page – my-activities.html

This page provides a personal shortlist of activities saved by the user.

Expected functionality includes:
- Displaying saved activities.
- Removing activities from the shortlist.
- Updating the saved-activities counter.
- Showing a helpful empty-state message when no activities have been saved.
- Retaining saved choices through browser `localStorage`.

3.6 About / Contact Page – about.html

This page introduces the project and the people behind its development.

It should include:
- Project information.
- Team member names and responsibilities.
- Acknowledgements and sources.
- Tutorials and AI tools used.
- Relevant contact information.

 4. Technologies Used

Technology
Purpose
 HTML5
Website structure and semantic content.
CSS3 
Styling, layouts, responsiveness, and visual presentation.
JavaScript 
Interactive features and client-side functionality.
Regular Expressions (Regex)
 Input validation, search patterns, and text processing.
 localStorage 
 Retaining shortlisted activities in the browser
Git 
Tracking changes and managing versions
Github and Github pages
Collaborative development and source-code hosting and hosting and publishing the website. 
Visual Studio Code 
 Code editing and project development.



The project uses standard front-end technologies without frameworks such as React, Vue, or Angular.

5. Regular Expressions and Text Processing

Regular Expressions are an important component of the project. They provide pattern-based techniques for searching, checking, and processing text.

The project guide identifies four main areas:

 5.1 Case-Insensitive Search

Search queries should return matching activities regardless of whether the user enters uppercase, lowercase, or mixed-case characters.

For example:
- robotics
- ROBOTICS
- Robotics

These searches should produce equivalent results.

5.2 Safe Keyword Highlighting

Matching search terms should be visually highlighted in activity titles or descriptions.

Search input must be handled safely so that special characters are treated as plain text rather than interpreted as unintended regular-expression instructions or HTML.

 5.3 Whitespace Normalisation

Activity descriptions may contain accidental extra spaces, tabs, or inconsistent spacing.

Text normalisation helps collapse repeated whitespace into single spaces, improving readability and consistency.

 5.4 Form Input Validation

Regular Expressions are used to verify that the information entered into the registration form follows the required patterns.

The validation process checks the Full Name, Institutional Email, Student ID, and Cohort before allowing a successful local confirmation.

6. Registration Validation and Quality Assurance

The registration form uses client-side JavaScript validation.

The validation process follows these steps:

1. The user enters information into the registration fields.
2. JavaScript retrieves and checks each field.
3. Empty fields are identified.
4. Regular Expressions check whether the supplied values match the required formats.
5. Error messages are displayed for invalid entries.
6. Submission is prevented if at least one field is invalid.
7. An on-screen confirmation appears only when all fields are valid.

Test Scenarios

The following examples can be used to demonstrate the registration validation.

Field 
Test input
Expected result
Full Name
James Kiongo
Valid
Full Name
James123 
Invalid
Full Name
James@Kiongo 
Invalid
 Email 
james@alustudent.com
Valid
 Email 
 james@gmail.com 
Invalid
 Email 
 jamesalustudent.com
Invalid
Student ID
1234567890 
Valid
Student ID
12345AB890 
Invalid
Student ID
123456789
Invalid
Cohort
Feb2026
Valid
Cohort
OCT2027
Valid
Cohort
March2026
Invalid
Cohort
 Feb26 
Invalid
All fields 
One or more fields empty
Invalid



The test checklist should also document:
- Normal test cases.
- Invalid test cases.
- Edge cases.
- Actual observed results.
- Whether each test passed or failed.

See docs/test-checklist.md for the detailed testing record.

 7. Project Structure

The project is organised into separate HTML, CSS, JavaScript, and documentation files to support easier development and collaboration.

The following is the intended project organisation. File locations should reflect the actual repository:

ALCHEConnect/
│
├── index.html
├── explore.html
├── details.html
├── register.html
├── my-activities.html
├── about.html
│
├── css/
│   └── home.css
│
├── register.js
│
├── js/
│   ├── data.js
│   ├── regex-utils.js
│   ├── storage.js
│   └── app.js
│
├── images/
│
├── docs/
│   ├── site-map-wireframes.md
│   ├── design-rationale.md
│   └── test-checklist.md
│
└── README.md

 8. User Experience, Accessibility and Responsiveness

ALCHEConnect aims to provide a straightforward experience across different screen sizes.

The design and implementation should consider:

- Semantic HTML elements.
- Clear navigation.
- Consistent page layouts.
- Responsive layouts for desktop, tablet, and mobile devices.
- CSS Flexbox and Grid where appropriate.
- Clearly labelled form inputs.
- Visible keyboard focus indicators.
- Readable text and sufficient colour contrast.
- Clear validation and error messages.
- Reduced-motion preferences.
- Avoiding unnecessary horizontal scrolling on smaller screens.

9. Installation and Running the Project

ALCHEConnect does not require server-side installation or a database.

 Prerequisites

- A modern web browser.
- Visual Studio Code or another code editor.
- Git installed on your computer.
- Access to the project GitHub repository.

Steps

Step 1: Clone the repository

git clone <repository-url>

Step 2: Navigate into the project directory

cd ALCHEConnect

Step 3: Open the project in Visual Studio Code

code .

Step 4: Run the website

Open `index.html` using the VS Code Live Server extension, or open the HTML file directly in a browser.

Navigate through the website using the navigation links.

10. Git and GitHub Collaboration

Git and GitHub are used to manage source-code changes and support collaboration among the four team members.

The team follows a feature-branch workflow:

1. Each team member works on an assigned feature.
2. Each member creates or switches to their own Git branch.
3. Changes are committed with meaningful commit messages.
4. Members push their work to their respective remote branches.
5. Pull requests are created for review.
6. Approved changes are merged into the main branch.
7. The integrated project is tested before deployment.

Team members should avoid pushing directly to the main branch.


11. Team Roles and Contributions

The project is developed collaboratively by four team members, with each person responsible for a defined area.

Member
Role
Main Responsibilities
 Member 1
 UI, Layout & Accessibility Lead
 Shared navigation, header, footer, Home and About pages, styling, accessibility, and responsive layouts. |
| Member 2
Activity Data & Smart Search/Text Lead
Fictional activity data, search functionality, safe keyword highlighting, and whitespace normalisation.
 Member 3
Browse, Details & Shortlist Lead
Explore page, Details page, My Activities page, and shortlist storage functionality.
Member 4 
Form Validation, QA Testing & Docs Lead 
 Registration form, validation logic, test checklist, README coordination, documentation, and contribution to deployment.



Each member should provide an individual contribution statement explaining their work and linking to relevant Git commits or pull requests.

12. Documentation

The project includes supporting documentation to explain its structure, design decisions, and testing process.

Document
Purpose
README.md
Project overview, setup instructions, technologies, features, team roles, and acknowledgements. 
docs/site-map-wireframes.md
Website navigation structure and page layout plans.
docs/design-rationale.md
 Explanation of design decisions and user experience considerations.
docs/test-checklist.md
Records normal, invalid, and edge-case tests and their results.




13. Deployment

The website is intended to be published using GitHub Pages.

Deployment steps:

1. Ensure all required project files are committed and pushed to GitHub.
2. Merge approved feature branches into `main`.
3. Open the repository on GitHub.
4. Navigate to Settings → Pages.
5. Select the appropriate deployment source and `main` branch.
6. Select the root folder if the website's `index.html` is in the repository root.
7. Save the settings.
8. Wait for GitHub Pages to publish the website.
9. Open the published URL and test the pages, navigation, forms, and interactive features.

GitHub Repository: -https://github.com/iradufashagratien/ALCHE-Connect/tree/member4-forms

 14. AI Tools, Learning Resources and Acknowledgements

AI tools and online learning resources may be used to support brainstorming, debugging, understanding programming concepts, and improving documentation.

All tools and external resources used by the team should be acknowledged transparently.

AI Tool such as ChatGPT and Claude were used to debug and helping to understand the project better.

AI-generated suggestions should be reviewed, understood, tested, and adapted by the team. Team members remain responsible for the code and final project implementation.


 15. Known Limitations and Future Improvements

Current Limitations

- The website does not have a backend or database.
- Registration confirmations are local to the browser.
- There is no real student authentication.
- Activity information is fictional and intended for demonstration.
- Saved activities are stored locally in the browser and are not synchronised between devices.

Possible Future Improvements

- Integrating a secure backend and database.
- Introducing university-approved student authentication.
- Allowing authorised administrators to manage campus activities.
- Adding real-time activity updates.
- Introducing notifications for upcoming events.
- Improving personalisation and activity recommendations.

These improvements are possible future extensions and are not part of the current browser-only project.


Before submission, the team should verify that:


Project:  ALCHEConnect – Student Activities Discovery Portal  
Course:  Front-End Web Development  
Institution: Africa Leadership College of Higher Education (ALCHE), Mauritius  
Development approach: Collaborative, browser-based front-end development  
Repository:  https://github.com/iradufashagratien/ALCHE-Connect/tree/member4-forms


