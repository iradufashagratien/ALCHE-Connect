
/* =========================================
   ALCHEConnect - Member 3

   Browse, Details and Shortlist functionality
========================================= */


/* =========================================
   1. Reusable DOM helper functions
========================================= */

const byId = id => document.getElementById(id);


function node(tag, text, className) {

    const element = document.createElement(tag);

    if (text !== undefined) {
        element.textContent = text;
    }

    if (className) {
        element.className = className;
    }

    return element;

}


function link(text, href, className) {

    const element = node("a", text, className);

    element.href = href;

    return element;

}


function detailsUrl(id) {

    return "details.html?id=" + encodeURIComponent(id);

}


/* =========================================
   2. Accessible feedback
========================================= */

function announce(message) {

    const storageWarning = storageAvailable
        ? ""
        : " Browser storage unavailable; changes may not persist.";

    byId("action-status").textContent =
        message + storageWarning;

}


/* =========================================
   3. Create Save/Remove button
========================================= */

function saveButton(activity) {

    const button = node("button", "", "btn-save");

    button.type = "button";


    function sync() {

        const saved = isSaved(activity.id);

        button.textContent = saved
            ? "In My Activities ✓"
            : "+ Add to Interests";

        button.classList.toggle("is-saved", saved);

        button.setAttribute(
            "aria-pressed",
            String(saved)
        );

        button.setAttribute(
            "aria-label",
            button.textContent + ": " + activity.title
        );

    }


    sync();


    button.addEventListener("click", () => {

        const saved = toggleSaved(activity);

        sync();

        announce(
            (saved ? "Saved " : "Removed ") +
            activity.title +
            "."
        );

    });


    return button;

}


/* =========================================
   4. Dynamically create activity cards
========================================= */

function activityCard(
    activity,
    query = "",
    shortlist = false
) {

    const card = node(
        "article",
        undefined,
        "activity-card"
    );


    /* Card header */

    const top = node(
        "div",
        undefined,
        "activity-top"
    );


    const category = node(
        "span",
        activity.category,
        "badge-cat " + (activity.badgeClass || "")
    );


    const venue = node(
        "span",
        activity.venue,
        "activity-venue"
    );


    top.append(category, venue);


    /* Activity title */

    const title = node("h3");

    // Member 2's safe keyword highlighting function.
    appendHighlightedText(
        title,
        activity.title,
        query
    );


    /* Activity description */

    const description = node(
        "p",
        undefined,
        "activity-desc"
    );

    appendHighlightedText(
        description,
        activity.description || "Saved activity.",
        query
    );


    /* Meeting schedule */

    const schedule = node(
        "p",
        "Meets: " + activity.schedule,
        "activity-schedule"
    );


    /* Card buttons */

    const actions = node(
        "div",
        undefined,
        "activity-actions"
    );


    if (shortlist) {

        const removeButton = node(
            "button",
            "Remove",
            "btn-save"
        );

        removeButton.type = "button";

        removeButton.setAttribute(
            "aria-label",
            "Remove " + activity.title
        );


        removeButton.addEventListener("click", () => {

            const index = [
                ...byId("saved-grid").children
            ].indexOf(card);

            removeSaved(activity.id);

            renderSaved();


            // Restore keyboard focus after removing a card.
            const buttons = byId("saved-grid")
                .querySelectorAll("button");

            const nextButton = buttons[
                Math.min(index, buttons.length - 1)
            ];

            const emptyLink = byId("empty-saved")
                .querySelector("a");

            (nextButton || emptyLink).focus();


            announce(
                "Removed " + activity.title + "."
            );

        });


        actions.append(removeButton);

    } else {

        actions.append(saveButton(activity));

    }


    /* Details page link */

    const detailsLink = link(
        "Details",
        detailsUrl(activity.id),
        "btn-link-sm"
    );


    actions.append(detailsLink);


    /* Assemble the complete activity card */

    card.append(
        top,
        title,
        description,
        schedule,
        actions
    );


    return card;

}


/* =========================================
   5. Explore page

   Search, category filtering and sorting
========================================= */

function renderExplore() {

    const query = byId("keyword").value;

    const category = byId("category").value;

    const sort = byId("sort").value;


    /* Combine category filtering with Member 2's
       regex-powered keyword search. */

    const results = CATALOG.filter(activity => {

        const categoryMatches =
            !category ||
            activity.category === category;

        const keywordMatches =
            matchesActivityQuery(activity, query);

        return categoryMatches && keywordMatches;

    });


    /* Sort activities alphabetically */

    if (sort === "az") {

        results.sort((a, b) => {

            return a.title.localeCompare(b.title);

        });

    } else if (sort === "za") {

        results.sort((a, b) => {

            return b.title.localeCompare(a.title);

        });

    }


    /* Generate cards from the filtered results */

    const cards = results.map(activity => {

        return activityCard(activity, query);

    });


    byId("activity-grid").replaceChildren(...cards);


    /* Update results counter */

    byId("result-count").textContent =
        results.length + " activities found";


    /* Show an empty state when no results match */

    byId("empty-results").hidden =
        results.length !== 0;

}


/* =========================================
   6. Details page
========================================= */

function renderDetails() {

    const panel = byId("activity-details");


    /* Retrieve the activity ID from the URL */

    const parameters = new URLSearchParams(
        location.search
    );

    const id = parameters.get("id");


    /* Find the matching activity */

    const activity = CATALOG.find(item => {

        return item.id === id;

    });


    /* Handle missing or invalid activity IDs */

    if (!activity) {

        const heading = node(
            "h1",
            "Activity not found"
        );

        heading.id = "detail-heading";


        panel.replaceChildren(

            heading,

            node(
                "p",
                "Choose an activity from the Explore page."
            ),

            link(
                "Browse activities",
                "explore.html",
                "btn-primary-sm"
            )

        );

        return;

    }


    /* Create the activity category */

    const category = node(
        "span",
        activity.category,
        "badge-cat " + activity.badgeClass
    );


    /* Create the activity heading */

    const title = node("h1", activity.title);

    title.id = "detail-heading";


    /* Normalise repeated whitespace using
       Member 2's regex function. */

    const description = node(
        "p",
        normaliseWhitespace(activity.description)
    );


    /* Create the activity information */

    const facts = node("dl");

    const information = [

        ["Schedule", activity.schedule],

        ["Venue", activity.venue],

        ["Vibe", activity.vibe],

        ["Perks", activity.perks],

        ["Tags", activity.tags?.join(", ")]

    ];


    information.forEach(([label, value]) => {

        if (value) {

            facts.append(

                node("dt", label),

                node(
                    "dd",
                    normaliseWhitespace(value)
                )

            );

        }

    });


    /* Save and registration buttons */

    const actions = node(
        "div",
        undefined,
        "activity-actions"
    );


    const registerLink = link(

        "Register Interest",

        "register.html?id=" + encodeURIComponent(id),

        "btn-primary-sm"

    );


    actions.append(
        saveButton(activity),
        registerLink
    );


    /* Display the complete activity */

    panel.replaceChildren(
        category,
        title,
        description,
        facts,
        actions
    );

}


/* =========================================
   7. My Activities page
========================================= */

function renderSaved() {

    const items = getSavedActivities();


    /* Retrieve full details for saved activities */

    const cards = items.map(item => {

        const activity = CATALOG.find(
            activity => activity.id === item.id
        ) || item;

        return activityCard(activity, "", true);

    });


    /* Display saved activity cards */

    byId("saved-grid").replaceChildren(...cards);


    /* Update the saved activities counter */

    byId("saved-count").textContent =
        items.length + " saved activities";


    /* Show empty shortlist message */

    byId("empty-saved").hidden =
        items.length !== 0;

}


/* =========================================
   8. Detect and refresh the current page
========================================= */

function refreshPage() {

    updateSavedCount();


    if (byId("activity-grid")) {

        renderExplore();

    }


    if (byId("activity-details")) {

        renderDetails();

    }


    if (byId("saved-grid")) {

        renderSaved();

    }

}


/* =========================================
   9. Mobile navigation
========================================= */

const navToggle = document.querySelector(
    ".nav-toggle"
);


navToggle.addEventListener("click", () => {

    const menu = byId("nav-menu");

    const open = menu.classList.toggle("open");

    navToggle.setAttribute(
        "aria-expanded",
        String(open)
    );

});


/* Allow keyboard users to close the menu
   using the Escape key. */

document.addEventListener("keydown", event => {

    const menu = byId("nav-menu");

    if (
        event.key === "Escape" &&
        menu.classList.contains("open")
    ) {

        menu.classList.remove("open");

        navToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        navToggle.focus();

    }

});


/* =========================================
   10. Explore page event listeners
========================================= */

if (byId("filters")) {

    /* Generate category options from the dataset */

    const categories = [

        ...new Set(
            CATALOG.map(activity => activity.category)
        )

    ].sort();


    categories.forEach(category => {

        const option = node("option", category);

        option.value = category;

        byId("category").append(option);

    });


    /* Live keyword search */

    byId("keyword").addEventListener(
        "input",
        renderExplore
    );


    /* Category filtering */

    byId("category").addEventListener(
        "change",
        renderExplore
    );


    /* Alphabetical sorting */

    byId("sort").addEventListener(
        "change",
        renderExplore
    );


    /* Prevent the search form from reloading the page */

    byId("filters").addEventListener(
        "submit",
        event => event.preventDefault()
    );


    /* Reset search, category and sorting */

    byId("filters").addEventListener(
        "reset",
        () => setTimeout(renderExplore, 0)
    );

}


/* =========================================
   11. Synchronise changes across browser tabs
========================================= */

window.addEventListener("storage", event => {

    if (
        event.key === SHORTLIST_KEY ||
        event.key === null
    ) {

        refreshPage();

    }

});


/* Refresh when returning to a previously visited page */

window.addEventListener(
    "pageshow",
    refreshPage
);


/* =========================================
   12. Initialise the current page
========================================= */

refreshPage();
