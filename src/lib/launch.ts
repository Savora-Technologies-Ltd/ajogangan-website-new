/** 12 midnight on New Year's Day 2027 in Nigeria (UTC+1). Set LAUNCH_AT to another ISO time to move it or to test. */
export const opensAt = Date.parse(process.env.LAUNCH_AT || "2027-01-01T00:00:00+01:00");

/** When the cloth on the countdown starts to be woven. It is finished as the site opens. */
export const startedAt = Date.parse("2026-12-30T00:00:00+01:00");

/** Vercel's preview copies show the whole site, so the team can check it before the public can.
    Branches with "countdown" in their name show the countdown instead, to preview that. */
const showAll = process.env.VERCEL_ENV === "preview" && !process.env.VERCEL_GIT_COMMIT_REF?.includes("countdown");

export const isOpen = () => showAll || Date.now() >= opensAt;
