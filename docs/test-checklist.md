| Area | Input or action | Expected result | Final status |
|---|---|---|---|
| Regex search and highlighting | Search `C++ (AI)` on Explore | One matching card appears: “Byte & Whisker Robotics + (AI) Lab”; both terms are highlighted and the page does not crash. | Pass |
| Text normalisation | Open the robotics activity details and inspect its description | Repeated spaces display as single spaces. | Pass |
| Category filtering and sorting | Choose a category, then select A–Z and Z–A | Only activities in that category appear; changing sort reverses the alphabetical order. | Pass |
| Shortlist | Add an activity, refresh the page, then remove it | The activity remains saved after refresh; removing it updates the shortlist count. | Pass |
| Invalid registration details | From an activity’s Details page, open Register Interest; enter an invalid email and a student ID shorter than 10 digits | Specific email and student-ID errors appear; the form does not confirm submission. | Pass |
| Valid local registration | Use fictional valid values, then submit from the selected activity’s registration page | Confirmation names the selected activity and says no details were sent or submitted. | Pass |
| Mobile and keyboard access | View at a narrow screen width and navigate with Tab | Layout remains usable, focus is visible, and controls can be reached with the keyboard. | Pass |
