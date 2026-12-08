# crossbeam-site26-assets

Images, video, CSS and JS for the redesigned crossbeam.com (the "site26" pages built in Webflow),
served through jsDelivr:

    https://cdn.jsdelivr.net/gh/taiesha-crossbeam/crossbeam-site26-assets@<commit>/site26/<path>

Started Dec 8, 2026 because `crossbeam-web-assets` passed jsDelivr's 50 MiB package limit,
which made images on the live site fail to load. New redesign assets go here, not there.

**Keep this repo under 50 MiB of files.** jsDelivr refuses uncached files from any version
over that size. The `size-guard` check fails when the repo passes 47 MiB.
Big media (long videos) do not belong here.
