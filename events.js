// EDIT THIS FILE to add or change activities. Then commit and push.
// date: "YYYY-MM-DD" if the day is set, or null if only the month is known.
// month: 1-12 (needed when date is null)
// status: "confirmed" | "tentative" | "tbd"
// org: which organization runs it, e.g. "Missionary Work", "Relief Society". Filter buttons are made from these.
window.CALENDAR_TITLE = "District Calendar of Activities 2027";
window.CALENDAR_UPDATED = "2026-12-21";

// Colour for each organization. Avoid red: red is kept for days with more than one activity.
// A new organization without a colour here gets one picked for it automatically.
window.ORG_COLORS = {
  "Missionary Work": "#2f5d9e",
  "Youth": "#1a7f4b",
  "Young Women": "#7a4fb5",
  "Young Men": "#0e7c86"
};

window.EVENTS = [
  {
    date: "2027-01-10",
    org: "Missionary Work",
    title: "Goal Setting for 2027",
    details: "District sets its goals first. Each branch then builds its own goals and plan based on the District plan.",
    audience: "District and branch leaders",
    status: "tentative",
    note: "Top-down approach proposed. Awaiting confirmation."
  },
  {
    date: "2027-02-13",
    org: "Missionary Work",
    title: "District Ministering Day",
    details: "Same-day ministering across all branches (or half-day missions). Meet online afterwards to report and share miracles.",
    audience: "All branches",
    status: "confirmed"
  },
  {
    date: "2027-03-06",
    org: "Missionary Work",
    title: "Invite a Friend to Church: Workshop and Fireside",
    details: "Workshop and fireside on inviting friends.",
    audience: "Unit leaders",
    status: "confirmed"
  },
  {
    date: null, month: 4,
    org: "Missionary Work",
    title: "General Conference",
    details: "Fill the church with friends and members.",
    audience: "Everyone",
    status: "confirmed"
  },
  {
    date: "2027-05-22",
    org: "Missionary Work",
    title: "Missionary Prep Class Certificate Awarding",
    details: "Ages 17-26 must attend, brothers and sisters. Each unit should start the 15-week class around February or March.",
    audience: "Ages 17-26",
    status: "confirmed"
  },
  {
    date: null, month: 6,
    org: "Missionary Work",
    title: "Service Activities",
    details: "Clean-ups, brigada, and similar. District coastal clean-up or other projects are possible.",
    audience: "Everyone",
    status: "tbd",
    note: "Month not yet sure."
  },
  {
    date: "2027-07-17",
    org: "Missionary Work",
    title: "Back to Class: Love, Share, Invite",
    details: "Invite all students (elementary, high school, senior high, college). Train them to love, share and invite through workshops, seminars and games.",
    audience: "Students of all levels",
    status: "confirmed"
  },
  {
    date: "2027-08-28",
    org: "Missionary Work",
    title: "Sport Fest",
    details: "Basketball, volleyball, badminton, table tennis and more. One day, or spread over several weeks.",
    audience: "Everyone",
    status: "confirmed"
  },
  {
    date: null, month: 9,
    org: "Missionary Work",
    title: "Family Day",
    details: "Invite everyone. Visit inactive members and part-member families for the activity.",
    audience: "Everyone, especially inactive and part-member families",
    status: "confirmed"
  },
  {
    date: null, month: 10,
    org: "Missionary Work",
    title: "General Conference",
    details: "Invite friends and fill the church.",
    audience: "Everyone",
    status: "confirmed"
  },
  {
    date: null, month: 11,
    org: "Missionary Work",
    title: "Family Tree Month",
    details: "Each unit works on family trees and remembers loved ones who have passed. Hold an activity, invite non-members and introduce them to the app.",
    audience: "All units, non-member friends",
    status: "confirmed"
  },
  {
    date: "2027-12-11",
    org: "Missionary Work",
    title: "Christmas Concert or Christmas Devotional",
    details: "Format to be decided.",
    audience: "Everyone",
    status: "confirmed"
  },

  // Youth, Young Women and Young Men
  {
    date: "2027-01-09",
    org: "Young Women",
    title: "Discovering Who I Am, Becoming Who I Can Be",
    details: "",
    audience: "Young women",
    status: "confirmed"
  },
  {
    date: "2027-01-30",
    org: "Young Men",
    title: "Young Men Gathering",
    details: "Games, sports and more. Emphasize the importance of temple work and seminary.",
    audience: "Young men",
    status: "confirmed"
  },
  {
    date: "2027-02-13",
    org: "Youth",
    title: "Valentine's Day",
    details: "",
    audience: "Youth",
    status: "confirmed"
  },
  {
    date: "2027-03-06",
    org: "Young Men",
    title: "Missionary Fireside",
    details: "",
    audience: "Young men",
    status: "confirmed"
  },
  {
    date: "2027-03-13",
    org: "Young Women",
    title: "Zion Rescue",
    details: "",
    audience: "Young women",
    status: "confirmed"
  },
  {
    date: "2027-04-17",
    org: "Youth",
    title: "Youth Camp",
    details: "",
    audience: "Youth",
    status: "confirmed"
  },
  {
    date: null, month: 5,
    org: "Youth",
    title: "DYC",
    details: "",
    audience: "Youth",
    status: "tbd",
    note: "Specific date to be announced."
  },
  {
    date: null, month: 6,
    org: "Young Men",
    title: "Service to the Community (CSP)",
    details: "",
    audience: "Young men",
    status: "tbd",
    note: "June, 1st or 2nd week."
  },
  {
    date: "2027-06-12",
    org: "Young Women",
    title: "To the One Who Raised Me, to the One I May Marry",
    details: "",
    audience: "Young women",
    status: "confirmed"
  },
  {
    date: "2027-07-17",
    org: "Youth",
    title: "Back to School Party",
    details: "",
    audience: "Youth",
    status: "confirmed"
  },
  {
    date: "2027-08-21",
    org: "Young Men",
    title: "Family History Work",
    details: "",
    audience: "Young men",
    status: "confirmed"
  },
  {
    date: "2027-09-25",
    org: "Young Women",
    title: "Talent Showcase",
    details: "",
    audience: "Young women",
    status: "confirmed"
  },
  {
    date: "2027-10-02",
    org: "Youth",
    title: "Temple Trip",
    details: "",
    audience: "Youth",
    status: "confirmed"
  },
  {
    date: "2027-11-13",
    org: "Youth",
    title: "MTC Tour",
    details: "",
    audience: "Youth",
    status: "confirmed"
  },
  {
    date: "2027-11-20",
    org: "Young Women",
    title: "YW Anniversary",
    details: "",
    audience: "Young women",
    status: "confirmed"
  },
  {
    date: "2027-12-11",
    org: "Youth",
    title: "Christmas and Year-End Party",
    details: "",
    audience: "Youth",
    status: "confirmed"
  },

  // Primary
  {
    date: "2027-01-16",
    org: "Primary",
    title: "Leadership Training",
    details: "1st quarter",
    audience: "Primary",
    budget: 6000,
    status: "confirmed"
  },
  {
    date: "2027-05-22",
    org: "Primary",
    title: "Primary Day Camp",
    details: "2nd quarter",
    audience: "Primary",
    budget: 10000,
    status: "confirmed"
  },
  {
    date: "2027-09-18",
    org: "Primary",
    title: "Primary Anniversary: Light the World Service Project",
    details: "Making cards for senior citizens. 3rd quarter.",
    audience: "Primary",
    budget: 8000,
    status: "confirmed"
  },
  {
    date: "2027-11-06",
    org: "Primary",
    title: "Temple Treat",
    details: "Dress like a prophet or temple workers. 4th quarter.",
    audience: "Primary",
    budget: 10000,
    status: "confirmed"
  },
  {
    date: "2027-12-11",
    org: "Primary",
    title: "Primary Christmas Activity",
    details: "",
    audience: "Primary",
    budget: 10000,
    status: "confirmed"
  },

  // Young Single Adults
  {
    date: "2027-01-23",
    org: "YSA",
    title: "Amazing Race",
    details: "",
    audience: "YSA",
    status: "confirmed"
  },
  {
    date: "2027-02-20",
    org: "YSA",
    title: "Dating Game",
    details: "",
    audience: "YSA",
    status: "confirmed"
  },
  {
    date: "2027-02-27",
    org: "YSA",
    title: "Dance Social",
    details: "",
    audience: "YSA",
    status: "confirmed"
  },
  {
    date: "2027-03-20",
    org: "YSA",
    title: "Sportfest and Cheering Competition",
    details: "",
    audience: "YSA",
    status: "confirmed"
  },
  {
    date: "2027-04-23",
    org: "YSA",
    title: "Card Games",
    details: "",
    audience: "YSA",
    status: "tentative",
    note: "Apr 23 is a Friday. Please confirm the date."
  },
  {
    date: "2027-04-24",
    org: "YSA",
    title: "Cookfest",
    details: "",
    audience: "YSA",
    status: "confirmed"
  },
  {
    date: "2027-05-08",
    org: "YSA",
    title: "Water Activity",
    details: "",
    audience: "YSA",
    status: "confirmed"
  },
  {
    date: "2027-06-19",
    org: "YSA",
    title: "Temple Trip",
    details: "",
    audience: "YSA",
    status: "confirmed"
  },
  {
    date: "2027-07-10",
    org: "YSA",
    title: "Institute Night",
    details: "",
    audience: "YSA",
    status: "confirmed"
  },
  {
    date: "2027-08-14",
    org: "YSA",
    title: "Skills Activity",
    details: "",
    audience: "YSA",
    status: "confirmed"
  },
  {
    date: null, month: 9,
    org: "YSA",
    title: "Wellness Activity",
    details: "",
    audience: "YSA",
    status: "tbd",
    note: "Specific date to be set."
  },
  {
    date: "2027-10-23",
    org: "YSA",
    title: "YSA's Got Talent",
    details: "",
    audience: "YSA",
    status: "confirmed"
  },
  {
    date: "2027-11-06",
    org: "YSA",
    title: "Temple Trip",
    details: "",
    audience: "YSA",
    status: "confirmed"
  },
  {
    date: "2027-12-04",
    org: "YSA",
    title: "Gift Giving",
    details: "",
    audience: "YSA",
    status: "confirmed"
  },

  // Branch activities
  {
    date: "2027-01-31",
    org: "Aringay 1",
    title: "Family History Activity",
    details: "",
    audience: "Aringay 1 Branch",
    status: "confirmed"
  },
  {
    date: "2027-05-30",
    org: "Aringay 2",
    title: "Family History Activity",
    details: "",
    audience: "Aringay 2 Branch",
    status: "confirmed"
  }
];
