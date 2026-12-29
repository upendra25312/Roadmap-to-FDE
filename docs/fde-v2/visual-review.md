# UI and visual review

Screenshots are kept locally in `.playwright-mcp/v2/` (not committed).

**Compared with the baseline** (18 existing pages at 390 and 1440 px): the differences are the new "Your path" menu item and, at 390 px on the home page, an image that had not loaded in the baseline shot.

**Looked at by eye:** overview and assess (1440 and 390), roles and job postings (390), certifications and interview practice (1440), assess in dark mode with answers (390). Projects page and tablet widths were covered by tests only.

**Fixed:** wide screen-reader text pushed the overview sideways; long select options pushed the assess page sideways.

**Accepted for now**
- On phones the seven page links take five rows.
- The pathway matrix scrolls sideways inside its own box on phones.
- The skills transfer, certification mapping and vendor comparison are lists and tables, not drawings.
