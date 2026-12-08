
/* =========================================
   ALCHEConnect - Shared Activity Catalog

   Preserves Member 1's homepage activities
   while integrating Member 2's dataset.
========================================= */

const HOME_ACTIVITIES = [

    {
        id: "robotics-ai-lab",
        title: "Robotics & AI Lab",
        category: "Tech & Innovation",
        badgeClass: "badge-tech",

        description:
            "Build   autonomous  line-followers,   explore  C++ / sensor  basics,  and  prototype  campus  bots.",

        schedule: "Thu, 4:30 PM – 6:30 PM",
        venue: "Lab Block 204"
    },

    {
        id: "campus-debate-club",
        title: "Campus Debate & Oratory",
        category: "Culture & Arts",
        badgeClass: "badge-culture",

        description:
            "Practice   structured  arguments,   creative  storytelling,   and  public  speaking  in  a  friendly  space.",

        schedule: "Tue, 5:00 PM – 6:45 PM",
        venue: "Auditorium B"
    },

    {
        id: "sunset-trail-run",
        title: "Sunset Trail & Wellness Crew",
        category: "Wellness & Outdoors",
        badgeClass: "badge-wellness",

        description:
            "Join   relaxed  campus  walks,   weekend  trails,   and  stress-reset  stretching  after  classes.",

        schedule: "Sat, 4:15 PM – 5:45 PM",
        venue: "North Track Gate"
    },

    {
        id: "product-design-guild",
        title: "UX & Product Design Guild",
        category: "Tech & Innovation",
        badgeClass: "badge-tech",

        description:
            "Sketch   wireframes,  test  accessible  interfaces,  and  collaborate  on  student  app  concepts.",

        schedule: "Wed, 3:30 PM – 5:00 PM",
        venue: "Design Studio 102"
    },

    {
        id: "acoustic-open-mic",
        title: "Acoustic & Open Mic Collective",
        category: "Culture & Arts",
        badgeClass: "badge-culture",

        description:
            "Perform   live  music,  spoken-word  poetry,  and  acoustic  sessions  at  monthly  campus  nights.",

        schedule: "Fri, 5:30 PM – 7:30 PM",
        venue: "Arts Pavilion"
    },

    {
        id: "eco-campus-action",
        title: "Green Campus & Coastal Action",
        category: "Wellness & Outdoors",
        badgeClass: "badge-wellness",

        description:
            "Organize   tree-planting  mornings,  recycling  drives,  and  weekend  coastal  cleanups.",

        schedule: "Sat, 8:30 AM – 11:00 AM",
        venue: "Main Courtyard Gate"
    }

];


/* =========================================
   Combine both datasets without duplicate IDs.

   Member 2's dataset takes priority when
   an activity exists in both datasets.
========================================= */

const CATALOG = [

    ...ACTIVITIES,

    ...HOME_ACTIVITIES.filter(homeActivity => {

        return !ACTIVITIES.some(member2Activity => {

            return member2Activity.id === homeActivity.id;

        });

    })

];
