# Offshift Training Log

A static, machine-only workout tracker for an example four-on, four-off rotation. It includes two full-body sessions, a lighter machine day, optional cardio, an example nutrition plan, daily check-ins, and JSON backup/restore.

## Use the site

Open [Offshift Training Log](https://tk-alajmi.github.io/OffshiftTracker/). Training and nutrition values shown in the plan are examples, not user records. The tracker has no server, accounts, analytics, external scripts, or API keys. Your entries stay in the browser; they are not stored in this repository. Treat any exported backup as private.

## Developer notes

The static site is in `docs/`. Run locally with `python3 -m http.server 8000 --directory docs`. Run regression tests with `node --test test.mjs`.
