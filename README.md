# District Calendar of Activities 2027

Live page: https://mcglenn07.github.io/calendar-2027/

## How to add or change an activity

1. Open `events.js` (on GitHub: click the file, then the pencil icon).
2. Copy an existing `{ ... }` block and edit it.
   - `date`: `"2027-MM-DD"`, or `null` if only the month is known (then set `month: 1-12`).
   - `status`: `"confirmed"`, `"tentative"` or `"tbd"`.
   - `org`: the organization running it (e.g. `"Missionary Work"`). A filter button appears for each organization.
3. Update `CALENDAR_UPDATED` at the top.
4. Commit. The live page updates in about 1 minute.
