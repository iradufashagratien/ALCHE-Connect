
/* =========================================
   ALCHEConnect - Member 3
   Shortlist and localStorage management
========================================= */


/* Same storage key as Member 1's homepage */
const SHORTLIST_KEY = "alcheconnect_shortlist_v1";


/* Temporary storage if localStorage is unavailable */
let fallbackShortlist = [];

let storageAvailable = true;


/* =========================================
   1. Retrieve saved activities
========================================= */

function getSavedActivities() {

    if (!storageAvailable) {
        return fallbackShortlist.slice();
    }

    try {

        const value = JSON.parse(
            localStorage.getItem(SHORTLIST_KEY) || "[]"
        );

        const seen = new Set();

        // Reject invalid entries and duplicate IDs.
        return Array.isArray(value)
            ? value.filter(item => {

                if (
                    !item ||
                    typeof item.id !== "string" ||
                    seen.has(item.id)
                ) {
                    return false;
                }

                seen.add(item.id);

                return true;

            })
            : [];

    } catch {

        // Prevent corrupted storage from crashing the page.
        return fallbackShortlist.slice();

    }

}


/* =========================================
   2. Check whether an activity is saved
========================================= */

function isSaved(id) {

    return getSavedActivities().some(
        item => item.id === id
    );

}


/* =========================================
   3. Write activities to localStorage
========================================= */

function writeSavedActivities(items) {

    fallbackShortlist = items.slice();

    try {

        localStorage.setItem(
            SHORTLIST_KEY,
            JSON.stringify(items)
        );

        storageAvailable = true;

    } catch {

        storageAvailable = false;

    }

    updateSavedCount();

}


/* =========================================
   4. Add or remove an activity
========================================= */

function toggleSaved(activity) {

    const items = getSavedActivities();

    const exists = items.some(
        item => item.id === activity.id
    );

    if (exists) {

        // Remove the activity if it already exists.
        const updatedItems = items.filter(
            item => item.id !== activity.id
        );

        writeSavedActivities(updatedItems);

    } else {

        // Store only the required activity information.
        const newActivity = {
            id: activity.id,
            title: activity.title,
            category: activity.category,
            schedule: activity.schedule,
            venue: activity.venue
        };

        writeSavedActivities([
            ...items,
            newActivity
        ]);

    }

    return !exists;

}


/* =========================================
   5. Remove an activity by ID
========================================= */

function removeSaved(id) {

    const updatedItems = getSavedActivities().filter(
        item => item.id !== id
    );

    writeSavedActivities(updatedItems);

}


/* =========================================
   6. Update the navigation counter
========================================= */

function updateSavedCount() {

    const count = getSavedActivities().length;

    const counters = document.querySelectorAll(
        ".interest-count-value"
    );

    counters.forEach(element => {

        element.textContent = String(count);

    });

}
