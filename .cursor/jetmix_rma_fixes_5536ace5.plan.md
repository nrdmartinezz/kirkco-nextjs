---
name: JetMix RMA fixes
overview: Edit the Rev01 Word return form in place, adding the client’s heading, location, model, serial, logo, and self-generated RMA changes, then publish it so the broken PDF link opens that form.
todos:
  - id: edit-docx
    content: "Update Rev01: Repair / Rebuild heading, Location circle, JetMix or Mini JetMix, optional serial, large Blaser Swisslube logo, RMA assigned on the form"
    status: pending
  - id: rma-page
    content: Publish the revised form on Kirkco so each visit gets its own RMA number and the form can be submitted
    status: pending
  - id: save-rma
    content: Allow form_type rma in submissions and include the RMA number in the notification mail
    status: pending
  - id: pdf-redirect
    content: Point the broken PDF URL at the published form
    status: pending
  - id: verify-form
    content: Check the Word file and the live form for heading, Location, both models, optional serial, generated RMA, logo size, and the PDF link
    status: pending
isProject: false
---

# JetMix RMA form fixes

[src/assets/documents/Kirkco RMA Return Form Rev01_12_7_26.docx](src/assets/documents/Kirkco%20RMA%20Return%20Form%20Rev01_12_7_26.docx) is the form to edit. Rev01 is a text-only Kirkco return form: title “Kirkco RMA Return Form,” a blank RMA line the customer must get by calling Kirkco, one free-text equipment field, and a serial field the instructions treat as required. The client notes are added to this file.

A static Word file still cannot mint a different RMA for each customer, and `https://site.kirkcocorp.com/documents/blaser-jetmix-rma-return-form.pdf` 404s. After the document is updated, the same form is published on the Kirkco site so the number is assigned per visit and that URL opens it. The Swiss Made logo stays off.

## Edits to the Word form

- **Repair / Rebuild.** Main heading becomes **Repair / Rebuild** (title case), with the existing Kirkco RMA title kept as the document name.
- **Location.** Add a circle labeled **Location** (title case) on the ship-to block. Rev01 has no circle today.
- **Two models.** Replace “Equipment type / model” with a required choice: **Blaser JetMix** or **Mini JetMix**.
- **Model S/N optional.** Serial number is not required. Rewrite the lines that say every field must be filled and that model and serial are needed before Kirkco will issue an RMA.
- **Self-generated RMA.** Remove “Contact Kirkco Service … Kirkco will issue an RMA number.” The RMA line and the ship-to line (`Attn: Jet Mix Service Dept. / RMA #`) show a number the form assigns, not a blank for the customer to request. Replace `[phone]` and `[email]` with `704-225-8876` and `sales@kirkcocorp.com`.
- **Blaser Swisslube logo.** Rev01 has no images. Place the logo in the header, large (about 2.3 inches wide). The artwork is not in this repo; it has to be added before the header can show it.

## Publish so the RMA and the PDF link work

The revised copy is the page `app/documents/blaser-jetmix-rma-return-form/page.tsx` in [kirkco-nextjs](file:///Users/nathanaeldelgado/Developer/kirkco-nextjs). On load the server assigns a number such as `RMA-20261214-A1B2`, prints it, and does not offer it as an input. Submit stores it.

Add `rma` to the `submissions.form_type` check (today only `contact`, `quote`, and `request-a-quote` in [supabase/migrations/20260925140000_content_and_submissions.sql](file:///Users/nathanaeldelgado/Developer/kirkco-nextjs/supabase/migrations/20260925140000_content_and_submissions.sql)). Extend [app/api/contact/route.ts](file:///Users/nathanaeldelgado/Developer/kirkco-nextjs/app/api/contact/route.ts) and the mail template so the notification includes the RMA number, model choice, and optional serial. Same honeypot and reCAPTCHA path as [LeadForm](file:///Users/nathanaeldelgado/Developer/kirkco-nextjs/src/components/forms/LeadForm.tsx).

In [next.config.mjs](file:///Users/nathanaeldelgado/Developer/kirkco-nextjs/next.config.mjs), redirect `/documents/blaser-jetmix-rma-return-form.pdf` to that page.

## Test

- Open the revised Word file and confirm **Repair / Rebuild**, the **Location** circle, both model choices, optional serial, the assigned-RMA wording, and the larger Blaser logo.
- In the browser, submit Blaser JetMix with serial empty, then Mini JetMix. The RMA is visible and not editable, and the stored row has that number. Submitting with no model selected is blocked.
- Request the PDF URL and confirm it opens the form instead of a 404.
