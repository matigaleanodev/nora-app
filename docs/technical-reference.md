# Nora — Technical reference

[Español](technical-reference.es.md) · [README](../README.md)

## Local data

| Key                    | Content                                           |
| ---------------------- | ------------------------------------------------- |
| `customers.v1`         | Customers and their addresses                     |
| `estimates.v1`         | Estimates with items and customer snapshot        |
| `business-profile.v1`  | Provider profile and logo reference               |
| `estimate-recovery.v1` | Incomplete estimate forms and interrupted editors |
| `visits.v1`            | Agenda visits and follow-ups                      |

A schema change requires an explicit migration. Unsaved forms survive tab changes during the session, and going back asks before discarding edits.

## Contracts and limits

**Estimates.** Prices are nonnegative integer cents. Quantities are positive, up to 1,000,000, with up to three decimals; subtotals round half-up and totals sum the rounded subtotals. There is no currency conversion, tax or discount. Estimate status is local tracking only.

**PDF.** Provider data is read at export time. A uniquely named copy stays in `cache/estimate-pdfs` and copies older than 24 hours are removed on later exports. Sharing does not choose a recipient, confirm delivery or change the estimate status.

**Logo.** JPG, PNG or WebP up to 5 MB, copied to the private `business-logos` directory; the gallery original is never modified.

**Contact actions.** `tel:`, `https://wa.me`, `mailto:` and a Google Maps search link.

**Agenda and reminders.** Only pending visits with a future reminder are scheduled. Reminders are scheduled for 08:00 on visits without a time and 30 minutes before otherwise; Android may delay delivery. The native notification identifier is the visit UUID, so rescheduling replaces the previous one; operations on reminders run one at a time and are reconciled on startup, when opening the agenda and after a restore. Notification permission is requested when the first reminder is scheduled; without it, visits are saved without a reminder. Tapping a reminder opens the visit, waiting for any save in progress and respecting unsaved edits. Device calendar sync and estimate-validity reminders are not implemented. Expo Go SDK 57 supports these local reminders; only remote push is unavailable there.

**Backup.** Each `copia-nora-YYYY-MM-DD-<identifier>.json` file uses format version 1 and supports the five keys above and an optional base64 logo. The 40 MiB limit applies to export and import. Before restoring, Nora validates the format, records, logo and uniqueness of IDs and estimate numbers. The logo requires a business profile, is limited to 5 MiB and 16 megapixels, and must work in the PDF. After confirmation, a transaction replaces the local data and Nora rebuilds reminders. The logo path and reminder marker are specific to each installation.
