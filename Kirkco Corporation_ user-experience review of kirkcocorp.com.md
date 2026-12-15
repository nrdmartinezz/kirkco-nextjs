# Kirkco Corporation: user-experience review of kirkcocorp.com

Review date: 15 December 2026. Desktop (1440 px) and mobile (390 px) walkthrough of the live site, plus an automated crawl of all 207 sitemap URLs. Heuristic review only. No interviews, no analytics data, no form submissions.

## The short version

The site is strongest where the visitor first arrives and weakest where the visitor has to commit. The hero, the navigation and the category pages are clear and well built. After that, every persona runs into the same four problems:

1. **Product pages have nothing to evaluate.** No spec table, no datasheet, no model comparison. UltraMix is one paragraph (1,815 characters of text on the whole page) and Eldo-Mix contains "metering ration accuracy", "insure", a 100:100 to 100.5 ratio and model text repeated twice.
2. **The best proof is invisible.** 35 application write-ups, 29 of them labelled NDA-protected, sit at the bottom of five category pages. None is linked from the homepage, the navigation or any product page. There are no client logos, testimonials or certifications.
3. **The forms ask for the wrong things first.** The quote form has eight required fields, including street, city, state and ZIP, and a US-only state list. It asks nothing about the material, ratio, volume or timeline. There is no required-field marker, no privacy notice and no reply-time promise. The form that asks for the application (the quote page copy) and the form that collects data (the address block) do not match.
4. **Support is not where a plant manager looks.** "Support" in the menu opens brand pages (ABNOX, Walther). Repair, training and installation sit under "Resources". There is no urgent-repair path, no turnaround information, and the contact form has no field for a serial number or downtime.
5. **Mobile has visible bugs.** The homepage industries carousel lets text bleed outside the card and clips it on both sides. The chat bubble covers the "Add" button on the quote page and the model chips on product pages. The top tagline is truncated.
6. **There is no measurement layer.** No Google Analytics, Google Tag Manager or session-recording tag was found in the page source, so no one can say which pages lose visitors. The sitemap uses a different domain than the pages actually serve from, and the canonical tag points at a third combination.

The site's first job is to make a technical buyer confident enough to send a detailed RFQ and to make a maintenance manager confident enough to call. Right now the pages that do that job are the thinnest.

**What to do first (next 4 weeks, mostly low effort; a 20-product spec-table pilot is the one larger item):** fix the mobile bugs, add a search icon and a real Support section to the navigation, add a spec table and datasheet links to the top 20 product pages, remove the US-address-first form in favour of a four-step RFQ, add the case-study hub, and install analytics. **Then (5–10 weeks):** rebuild the product template, RFQ stepper and Services & Support hub. **Later:** guided finder, international support, parts search and the resources hub. Section 9 sequences all of this against effort and impact.

## 1. What Kirkco sells, and who visits

Kirkco Corporation has operated since 1985 from Monroe, North Carolina. It began as an importer and distributor of adhesive, sealant and lubricant metering, mixing and dispensing equipment, and now positions itself as a vendor-agnostic systems integrator: it designs and integrates complete material-handling systems, sells partner-brand equipment (DOPAG, ABNOX, Walther Systemtechnik, Graco), and supports the installed base through installation, training, repair and rebuild.

The site has 207 URLs in its sitemap:

| Group | Count |
| --- | --- |
| Equipment pages: 48 category and sub-category pages, plus 35 application write-ups | 83 |
| Product pages (65) plus model variants (25) | 90 |
| Industry pages (16 groups, 25 pages) | 25 |
| Service pages (installation, training, rebuild and repair, resin dispensing) | 4 |
| Home, contact, about, ABNOX, Walther | 5 |

Six equipment families are offered: Adhesives & Sealants, Composites, Lubrication, Paint & Coatings, Process Control and Polyurethane. The homepage shows four of the six. Paint & Coatings and Process Control appear only in the navigation and the equipment hub.

The people who buy this kind of equipment fall into four roles that behave very differently: the process engineer who writes the specification, the maintenance manager who keeps machines running, the procurement lead who runs the RFQ, and the R&amp;D engineer who buys a lab-scale unit. The personas in Section 2 are built from those roles, the company's own offer, and what the live site says. They are assumptions to validate, not interview results.

## 2. Four personas

![Four personas for kirkcocorp.com](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL3BlcnNvbmFz.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDNCbGNuTnZibUZ6LnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQD8NlJNTW7y6UYQr4Cc8xAGrATqdyN8xtHVbpmJm6z1OQIgSWsyEjHOQxWuCSCHMOd9RYN8fDqtC0WJURpeskq-7v8_)

| | Dana Whitfield | Marcus Bell | Elena Ruiz | Jonas Keller |
| --- | --- | --- | --- | --- |
| Role | Senior process engineer | Maintenance and reliability manager | Strategic buyer / procurement lead | R&amp;D engineer |
| Company | Automotive Tier-1 supplier, Detroit | Structural panel and composites maker, Greenville SC | Aerospace components maker, Wichita KS | Electronics and filter startup, Charlotte NC |
| Job | Specify a 2K dispenser with known ratio, flow and shot size; shortlist two systems | Get a down PU line running; book a rebuild with known cost and turnaround | Run one RFQ, collect documentation, verify the supplier | Find lab-scale 2K dispensing and get a recommendation and rough cost |
| Success | A spec sheet she can defend to validation | Knows who fixes it, when it ships, what it costs | One clean RFQ and a PDF pack for the audit file | Someone tells him which box to buy for 200 g a day |
| Main device | Desktop | Phone on the plant floor | Desktop | Laptop in the lab |
| What breaks today | No specs, datasheets or comparison on product pages | No urgent path; form has no serial or urgency | Address-first form; no prices, docs or proof | Lab units hidden as variant chips; no guide or pricing |

Persona detail (goals, needs, current frustrations, representative quotes and what success looks like) is in the image above. The scores in Sections 4 and 5 are analyst ratings of how each persona would feel at each stage of the current site. They are not survey data.

## 3. Journey maps

Each map follows the same five stages: Discover, Explore, Evaluate, Decide and contact, Follow-up and support. Rows show the goal, the actions, the touchpoints, the emotion score (1–5), the pain at that stage and the opportunity.

![Journey map: Dana Whitfield](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2pvdXJuZXktUDE.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJwdmRYSnVaWGt0VURFLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQC0RLUC5G8hA-TWF65BvA6VzPVA80ZDt8Eb~rzULEJjbQIgfSR47aJX~POkK37PB~kH56sYwJSJPzrBHF-M90iLxlk_)

Dana's journey is the cleanest example of the pattern. The mega-menu works (4/5) and she reaches the Two Component page in three clicks. Her confidence collapses at Evaluate (2/5) because the product page gives her nothing to evaluate. It recovers slightly at the quote step (3/5) because Add to Quote gives clear feedback, and drops again at Follow-up (2/5) because the site says nothing about what happens next.

![Journey map: Marcus Bell](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2pvdXJuZXktUDI.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJwdmRYSnVaWGt0VURJLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIBDxshsMTz5B-~dDRbS4RJo2kRAMy6BWlibEQzwiOlHNAiAa5KpLm9CPt3Z8TH0-OQJk6F9j0OzusipIjVfneq3~7Q__)

Marcus starts at 2/5 and only reaches 3/5 at Evaluate, where the rebuild page tells him the evaluation fee and that no work starts without his authorisation. That is the site's best piece of service content. Everything around it (nav label, form, hours, status) is missing.

![Journey map: Elena Ruiz](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2pvdXJuZXktUDM.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJwdmRYSnVaWGt0VURNLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQDY-5t~s8JyK-8RxuhJuPbZCQK-Xbg0pSr4YXzfd7CayQIgRvhb0HUsDq4rhK1RpptdiZiY2h5CoFILgtb0tpoV~Qo_)

Elena's journey never rises above 3/5. She can find products, but she cannot collect prices, datasheets or certifications, and the RFQ form asks for her address before her application.

![Journey map: Jonas Keller](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2pvdXJuZXktUDQ.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJwdmRYSnVaWGt0VURRLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIA6X5UIKnVlYvcKAeQP~HedwdW5FQCoxcfI~5~0s0Qn1AiA4W9uBQX7pcZuTf0FBFSiBa4p0dq5~nIypeQ48aNl0zg__)

Jonas never gets a confident moment. The site has no lab or small-batch entry point, so he browses variants of a bigger product and then meets a quote form written for a plant.

The full row-by-row content of all four maps is in the images. The table below is the summary a stakeholder can read in one minute.

| Stage | What every persona needs | Where the site fails | Emotion (avg of four) |
| --- | --- | --- | --- |
| Discover | A clear first screen that matches what they searched for | Four of six categories shown; jargon hero; two competing CTAs | 2.75 |
| Explore | A path from material, application or industry to the right category | Menu labels are mislabelled (Support, Resources); no industry index | 2.75 |
| Evaluate | Specs, documents, comparison, proof | Product pages have none of these; proof is buried | 2.25 |
| Decide and contact | A form that asks about the application; a reply-time promise | Address-first form; three inconsistent contact forms; no SLA | 2.50 |
| Follow-up and support | What happens next; a way to track service | No reference number, status page, rate card or resources hub | 2.00 |

## 4. Emotion maps

![Emotion map across the five-stage journey](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2Vtb3Rpb24tbWFw.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWdGIzUnBiMjR0YldGdy5wbmciLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIAIUL4of5mdGp3RA7jvKaqP-s7I~BG~rRN6~JOo9ys4nAiAdsvaebyLVWYOrx7kN4DCp8ezl2FJ-NKUA6SkaZmVDEA__)

The chart and heatmap above are the evidence for the statements in Sections 6 and 7. Two things stand out.

**Only one cell is green.** Dana at Explore (4/5) is the single confident moment across four personas and five stages. It comes from the Products &amp; Systems mega-menu and the breadcrumb trail. That pattern is worth protecting when the rest of the navigation changes.

**The drop is in the same place for most personas.** From Discover to Evaluate, Dana, Elena and Jonas each lose one or two points; Dana falls from 4 at Explore to 2 at Evaluate. Marcus starts at 2 and only reaches 3 at Evaluate because the rebuild page explains the evaluation fee. Jonas and Elena never get above 3 after Discover. Follow-up is the lowest stage (2.00) and no persona scores above 3 at any point after Explore.

Individual strips are below. Each shows the emotion word, the score and the pain at each stage.

![Emotion map: Dana](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2Vtb3Rpb24tUDE.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWdGIzUnBiMjR0VURFLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIE3d-In8FI3HJpVFWPTFEazTUbRmBvXXRd8mcwPacqwpAiA0DvCtzh1QR0vMTolP78K7COz27UoQPB2~ZGz5zbpcng__)
![Emotion map: Marcus](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2Vtb3Rpb24tUDI.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWdGIzUnBiMjR0VURJLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQC7zVw2izCLhM3VOEcmKQfyzfP-xMzEd96fMpQWK3lbfQIgLn6RYfX-19AbufXl-a8KAXQt0HM9XRughhLGsg5AWJU_)
![Emotion map: Elena](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2Vtb3Rpb24tUDM.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWdGIzUnBiMjR0VURNLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQDsCtoq5MNWRRg~XTEydvHE5FUaUnQXrPJuz7ErRPYp0wIgAW4VTgs-kOxjkWIxVyl-bKYk3oFLN9eg80WBflHvQ1E_)
![Emotion map: Jonas](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2Vtb3Rpb24tUDQ.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWdGIzUnBiMjR0VURRLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIAo9VGzL2~NUXM6E6CZ22mLFbjKiruPbzQIaL6Wh4BvNAiBiLv41TTrpz5XKx~4aucmx45DhTfcLlMLu-NvXSXgl~g__)

### What the emotion data says about working versus not working

| Part of the site | Evidence | Verdict |
| --- | --- | --- |
| Hero, headline and "Get a quote" button | Dana 3, Marcus 2, Elena 3, Jonas 3 at Discover. The headline is clear; the supporting copy is jargon. | Works, then dilutes |
| Products &amp; Systems mega-menu and breadcrumbs | Dana 4 at Explore. Two-level menu, current-page chevron, breadcrumb trail on product pages. | Working. Protect it |
| Mobile menu | Drill-down sheets with 6 categories and 25 industry links; clear hierarchy. | Working |
| Category pages (overview, product groups, FAQ) | Useful grouping (mixing valves, progressive cavity, shot metering) and 8 well-written FAQs on the Two Component page. | Working, too long |
| Product pages | 1,815 characters for UltraMix; no spec table; inconsistent templates; typos; duplicated model text. | Not working |
| Case studies | 35 write-ups on five category pages; 29 labelled NDA. Strong content, orphaned. | Content works, delivery fails |
| About page | Six engineering disciplines, six-step "How Kirkco engineers a system", history timeline. Good trust material, buried on one page. | Working, under-used |
| Quote page | Add to Quote gives a clear "In quote (1)" state and header badge. Form asks for US address, not application. | Mixed |
| Contact page | Two forms with different fields, no hours, no response time, jargon intro. | Not working |
| Service pages (repair, install, training) | Evaluation fee and "no work before authorisation" are clear. No turnaround, rate card link or booking. Dated copy. | Partly working |
| Mobile experience | Carousel clipping, chat overlap, truncated tagline, long pages. | Not working |
| Trust signals | Partner names, years in business, ±1% ratio claim, NDA label. No logos, testimonials, certifications, references, privacy policy. | Partly working |

## 5. Roadblocks

Priority is P0 (blocks the RFQ or the service request), P1 (loses visitors before they commit), P2 (housekeeping and polish). Persona initials show who is hit. Evidence is from the walkthrough on 15 December 2026.

| ID | Roadblock | Evidence | Who |
| --- | --- | --- | --- |
| R1 | Product pages have no specifications, documents or comparison | UltraMix: one paragraph, flow range "5 to 5000 gr / sec". Eldo-Mix: "metering ration accuracy", "insure", ratio "100:100 and 100.5", model text repeated. Templates differ (Graco 8900 has Features / Applications / Materials; UltraMix does not). Pixelated product photo. | Dana, Elena, Jonas |
| R2 | No price or lead-time guidance anywhere except the rebuild evaluation fee | No "from" prices, no typical range, no "how pricing works" page, no lead-time line. | Elena, Jonas |
| R3 | 35 case studies are orphaned | Applications appear on five category pages. Eldo-Mix product page links to zero applications. None on homepage, nav or industry pages. | Dana, Elena |
| R4 | NDA warning reads as a deterrent | Equipment hub: "Do not submit protected customer drawings, formulations, or confidential machine details through a public form until an approved NDA and secure information path are in place." Sits beside Request a quote. No NDA flow explained. | Dana, Elena |
| R5 | No global search; search is title-only | Search lives in the footer, Resources menu and equipment sidebar. No icon in the header. "epoxy" returns 5 products, no category. "metering valve" returns drum pumps. No filters, facets, thumbnails or result count. | Elena, Jonas |
| R6 | No industries index; Industries menu overflows | 25 industry links in a single dropdown that runs past the viewport. No landing page. Industry pages are reachable only from the menu. | Elena, Jonas |
| R7 | Navigation labels do not match content | Support opens ABNOX and Walther pages. Resources contains Search, the four service pages and Request a Quote; Request a Quote also appears in the Support dropdown. The header logo still carries the old tagline "Adhesive, Sealant, &amp; Lubricant Dispensing Solutions" while the site positions Kirkco as a systems integrator. Homepage shows 4 of 6 categories. Equipment hub lists categories twice ("System families" and "Material specific platforms"). Footer has no address, industries, privacy or LinkedIn. | All |
| R8 | Mobile bugs | Homepage industries carousel: text bleeds outside the card at the left edge and is clipped at the right; "Learn more" arrows clipped by rounded corners; 5 dots for 20+ industries. Chat bubble covers the Add button on the quote page and the model chips on product pages. Top tagline truncated ("Precision metering, mixing, controlling, an..."). Product CTA sits about 1,600 px down. | All |
| R9 | Copy is long, jargon-heavy and duplicated | Homepage 8,245 px tall; Adhesives &amp; Sealants category 13,334 px desktop and 22,627 px mobile; Two Component 10,514 px. Paragraphs of 100–170 words. Phrases like "NDA-safe, application-specific architectures" and "material handling ecosystems". "Certified System Rebuild from ground up" appears twice. | Dana, Jonas |
| R10 | Quote form asks for the wrong things first | Eight required fields (name, company email, company, street, city, state, ZIP, message). US-only state list. No material, ratio, flow, volume, timeline or attachment. No required markers. Native browser validation only: each form has eight required fields, and after an empty submit the browser flagged them with no inline error text. No privacy notice or policy link. | Dana, Elena |
| R11 | Quote list is hard to build | Default list is 8 products; search by name only. Adding from a category page requires opening each product. No item count or "continue" action on mobile. | Elena, Dana |
| R12 | Three contact paths with different fields | Contact page: name, email, phone, message. Footer modal "Request a quote": full company address form. Chat: unknown response model. No routing by intent (new project, repair, parts, training). No hours, no response-time promise. | All |
| R13 | Chat widget overlaps content | Floating bubble covers tap targets on mobile (quote page and product page confirmed). Response time and offline behaviour are not stated. | Marcus, Jonas |
| R14 | No international path | "US company address" with a US-only state dropdown. Site mentions European customers in a case study. No export or shipping information. | Elena, Dana |
| R15 | Support has no urgent path | No after-hours or weekend contact. No turnaround times. "A copy of our standard service rate is available for your review" is stated but not linked. Training needs machine type, number and project number to schedule, but no form collects them. | Marcus |
| R16 | Service copy is dated and punitive | Installation page: "If the customer is not ready at the scheduled time ... it is a chargeable weekday." Repeated "charged basis" and "Contact Us For ..." buttons. Duplicated headings on the rebuild page. Body text is 14 px and eyebrow labels are 11 px. | Marcus |
| R17 | SEO and legal housekeeping | Sitemap lists 207 apex URLs that all 301-redirect to www; canonical is the apex without www; homepage title still reads "Meter Mix Dispensing / 1K &amp; 2K Systems / Polyurethane Machines". No privacy policy (404), no blog (404), no terms. No analytics or consent tooling in the page source. 35 application pages are in the sitemap but not linked from products, nav or the homepage. | All |
| R18 | Performance and page weight | Time to first byte 1.5–1.8 s; HTML 86–196 KB; first contentful paint 2.16 s; 42 requests and at least 418 KB on first load (sandbox test, not a field measurement). The quote, search and polyurethane pages kept making requests and never reached network-idle within 45 seconds. | All |

## 6. Small wins

These are already working and should survive any redesign.

1. **Products &amp; Systems mega-menu.** Two-level, chevron on the active category, all six families. It is the only 4/5 moment in the emotion data.
2. **Breadcrumbs and the sidebar "Resources" chevron.** Users always know where they are.
3. **Mobile menu.** Clean drill-down with 44 px targets, Search and Get a Quote visible.
4. **Add to Quote feedback.** The button becomes "In quote (1)", a "Review quote" button appears and the header badge counts items. Quote items persist across pages.
5. **"Explore Systems" anchor.** Jumps straight to the system-options section of a category page.
6. **Phone number and email in the top bar, header, menus and footer.** Phone is reachable from any screen on mobile.
7. **FAQ accordions with real answers.** The Two Component page explains static, dynamic-static and dynamic mixing, and which metering technology suits which material. The rebuild page explains the evaluation fee and authorisation.
8. **The case-study library.** 35 write-ups with named results (flow rate, cost parity with offshore production, zero defects). It is the most valuable content on the site.
9. **About page structure.** Six disciplines, six-step process, history, lifecycle support. It answers "who are you" better than the homepage does.
10. **Rebuild transparency.** One-hour evaluation for components, two hours for systems, credited against the repair, written estimate before work, genuine factory parts.
11. **Quote-list search by name.** Typing "graco" returns Graco 8900 and Graco Hydra Cat immediately.
12. **Brand pages.** ABNOX and Walther each have a page that states the official US partner relationship.
13. **Consistent visual system and technical hygiene.** Single H1 per page, meta description on every page, alt text on every image, every form input has a label.
14. **A clear hero.** "Engineered dispensing and metering systems" is easy to understand, and one primary CTA keeps the first screen simple.

## 7. Design ideas that come out of the roadblocks

Each idea names the roadblocks it removes, the personas it serves, the effort and the expected impact. Effort is S (under a week), M (one to three weeks) or L (four weeks or more) for one designer and one developer. Impact is judged against the RFQ and service-request funnel.

| ID | Idea | Removes | Personas | Effort | Impact |
| --- | --- | --- | --- | --- | --- |
| D1 | Global search in the header (Cmd-K), with facets for category, material, industry and application, thumbnails and result counts | R5, R6 | Elena, Jonas, Dana | M | High |
| D2 | "Find my system" guided finder: material, process, scale, then a shortlist that can be sent to an engineer | R1, R5, R6 | Jonas, Dana | M | Medium |
| D3 | Industries index page plus cross-links between industry, application and product pages | R6, R7 | Elena, Jonas | S | Medium |
| D4 | Navigation and footer restructure: Products, Industries, Applications, Services &amp; Support, About; brands under Products; Search in the header; full footer with address, privacy, terms, LinkedIn | R7, R12, R17 | All | S | High |
| D5 | Single catalog view on the equipment hub with filter chips and product counts | R7, R9 | Dana, Elena | S | Medium |
| D6 | Product page template: at-a-glance spec table, documents, model comparison, related applications, lead time, service availability, one consistent template | R1, R2, R3 | Dana, Elena, Jonas | L | Very high |
| D7 | Applications and case-study hub with filters, NDA badge and a downloadable pack | R3, R4 | Dana, Elena | M | High |
| D8 | Proof strip and trust page: partner logos, certifications, references, testimonial quotes where available, ±1% ratio evidence | R3, R17 | Elena, Dana | S | High |
| D9 | NDA-safe path: replace the warning with "Start under NDA", explain the three steps, add an NDA option to the RFQ | R4, R10 | Dana, Elena | S | High |
| D10 | "How pricing works" page and lead-time indicators (from, typical, by request) | R2 | Elena, Jonas | S | Medium |
| D11 | Four-step RFQ: what you need, application, equipment, contact; country selector; required markers; privacy consent; reply-time promise | R10, R11, R14 | Dana, Elena | L | Very high |
| D12 | Quote list UX: item count, continue to RFQ, add-search by name or material, quantity and notes, share or print | R11 | Elena, Dana | M | Medium |
| D13 | Contact hub with intent routing (engineer, repair, parts, training, general), hours, response promise and privacy notice | R12 | All | S | High |
| D14 | International support: country and region field, address only when shipping is needed | R14 | Elena, Dana | S | Medium |
| D15 | Services &amp; Support hub: urgent repair path, request form with model, serial and downtime, price and turnaround table, rate-card download, training booking, parts search | R15, R16, R7 | Marcus | L | High |
| D16 | Mobile fixes: carousel clipping, chat placement, sticky CTA bar, no truncated text, shorter pages | R8, R13 | All | S | High |
| D17 | Content rework: shorter copy, one template voice, remove typos and duplicated text, rewrite service pages in plain language | R9, R16 | All | M | Medium |
| D18 | Analytics, consent, canonical and sitemap alignment, performance work, image replacement | R17, R18 | All | M | Medium |

### What to build first

| Phase | Weeks | Ships | Why first |
| --- | --- | --- | --- |
| 1 | 1–4 | D4, D8, D9, D16, D17 (product and service copy), D6 for the 20 most-quoted products, D12, D13 | Low effort, visible, and each removes a P0 roadblock |
| 2 | 5–10 | D6 (all products), D7, D11, D15, D1 | Highest value, needs content and development |
| 3 | 11+ | D2, D3, D5, D10, D14, D18, resources hub and parts search | Dependencies on Phase 2; validate with analytics first |

D17 (content) runs alongside every phase. D18 should start in Phase 1 because the measurement plan in Section 10 depends on it.

### What the ideas do to the personas

| Persona | Before (today) | After (proposed) |
| --- | --- | --- |
| Dana | Product page gives no data; form asks for address | Spec table, datasheet and comparison on the page; RFQ asks for material and ratio, with her answers prefilled from the finder |
| Marcus | Support opens brand pages; form has no serial field | "Machine down?" path, repair request with model, serial and downtime, price and turnaround table |
| Elena | No prices, documents or proof; RFQ form is address-first | Case-study hub, documents and certifications, RFQ with attachments, line items and a stated reply time |
| Jonas | Lab units hidden in variant chips; quote form written for plants | Lab and small-batch entry, how-to-choose guide, short "ask an engineer" form, price ranges |

## 8. The new user journey

![Today versus proposed](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL3RvZGF5LXZzLXByb3Bvc2Vk.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDNSdlpHRjVMWFp6TFhCeWIzQnZjMlZrLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQC34S8qKIt3wvdh-Z2mD4CIZEbp0u2~XKOTfTw8QKJnBAIgYRMAwneVlolQl2Ea3k5TlMH~ISt6TmXZFSL~GewVd8c_)

The diagram compares the five stages as they are today with the proposed journey. Every stage after Explore gets a new component. The wireframes in Section 9 show those components.

### Per-persona journey, proposed

| Stage | Dana (engineer) | Marcus (service) | Elena (procurement) | Jonas (R&amp;D) |
| --- | --- | --- | --- | --- |
| Discover | Searches; homepage shows 6 categories, proof strip and search | Searches "repair"; "Machine down?" path on homepage and in Services &amp; Support | Arrives from referral; trust strip with partners and years | Finds "Lab &amp; small batch" tile |
| Explore | Uses facets or Find my system; reaches Two Component in fewer clicks | Lands on Services &amp; Support hub; urgent path first | Uses Applications hub filters; browses case studies | Reads the how-to-choose guide; FAQ hub |
| Evaluate | Spec table, datasheets, compare models, similar applications | Price and turnaround table; request form with serial and urgency | Downloads datasheets, certifications and the case-study pack | Sees price ranges, spec table and sample-dispensing offer |
| Decide and contact | RFQ with material, ratio and volume; NDA option; 1-day reply promise | Sends a repair request with photos; or calls; hours are shown | RFQ with line items, attachments, country selector and privacy | Short "ask an engineer" form, chat with hours |
| Follow-up and support | Confirmation with reference, next steps and named engineer | Confirmation with reference; status updates; rate-card PDF | Auto-acknowledgement with rep name and timeline; document pack | Resources hub, guides and videos |

## 9. Wireframes for the proposed journey

These are low-fidelity wireframes: structure, hierarchy and behaviour only. They are not visual designs, and they are not mockups. The numbers in the blue circles match the "What is new here" list beside each frame.

**Placeholders to confirm with Kirkco.** Every price ("$X", "from $X"), turnaround ("10–15 business days"), date ("Date TBC") and lead time ("x weeks") in the wireframes is a placeholder. They show where information goes, not what the numbers are.

### W1. Homepage

![Wireframe W1: homepage](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL3dpcmVmcmFtZS1XMQ.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDNkcGNtVm1jbUZ0WlMxWE1RLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIBaiuSBDrLd17dgfslwtGtm7Way7gX09I-DLaV1E2W-IAiAcSk2AMCRiEJEGgXHcgy2C7hWoigb~lgFPz-umFPkQ2w__)

Adds a search button and one primary quote CTA, a proof strip, a four-way intent router (by material, application, industry or service), spec snapshots on product cards, featured case studies, a "what happens when you contact us" block and a "Machine down?" band. Roadblocks R5, R6, R7 and R9.

### W2. Find my system

![Wireframe W2: guided finder](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL3dpcmVmcmFtZS1XMg.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDNkcGNtVm1jbUZ0WlMxWE1nLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIEGON-jieTdKtsTWUwlpKBxyzy1-VRaDrCRG5WqYJUjyAiAR3s48edELv77hlMM6kvdKBQ9JZEx91W6YG3Zb0ThM-g__)

Three questions (material, process, scale) followed by a shortlist. "Not sure" is a valid answer, and the answers prefill the RFQ so the visitor does not retype them. Roadblocks R1, R5, R6 and R10.

### W3. Product page template

![Wireframe W3: product page](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL3dpcmVmcmFtZS1XMw.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDNkcGNtVm1jbUZ0WlMxWE13LnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQDOapTsZ-bid5PWw5dKC1VmObONpKeyY0AuYWpiwacoyQIgekoF5kr5TVMeQ0En6BxzVA5FUTW5ChZe6gvrRHNG3sA_)

An at-a-glance spec table above the fold, a model comparison table, document downloads (data sheet, manual, parts list, CAD under NDA), related applications, a lead-time line and a human contact strip. Replaces the paragraph-plus-button page. Roadblocks R1, R2, R3, R4 and R18.

### W4. Request a quote

![Wireframe W4: RFQ stepper](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL3dpcmVmcmFtZS1XNA.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDNkcGNtVm1jbUZ0WlMxWE5BLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIG1THqEKoiFb2147lbdFR9DvxeEtvlP8Zqv0li0porL~AiBI8eFzX1m~WerhOac1h9Bf9P1BxN63hbglotblyrqWkg__)

Intent first, then application, equipment and contact. Only material is required in Step 2. A country selector replaces the US-only state list. The right rail shows the quote list, the expectations and a phone number. Roadblocks R10, R11, R12 and R14.

### W5. Services and Support

![Wireframe W5: services hub](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL3dpcmVmcmFtZS1XNQ.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDNkcGNtVm1jbUZ0WlMxWE5RLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQDZwAHQ4qM~dECSmvjEeMC3ehRl0bmwKsP3WMJkZqEPeAIgeJV94qNBJPMoa-W2Ub8aWAOSiYxi7QPAfQsJ829lgU8_)

Urgent path first, then four service tiles, a repair request form (model, serial, downtime, urgency, photo), a price and turnaround table with the rate-card download, a training schedule and a parts search. Roadblocks R7, R15 and R16.

### W6. Applications and case studies hub

![Wireframe W6: applications hub](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL3dpcmVmcmFtZS1XNg.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDNkcGNtVm1jbUZ0WlMxWE5nLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIDtnpjzmF3j274-6nn1FKEYN96qrueEPKSdSOO1uJXk8AiB-jxpTHD6j--zrk-2zUjCpJtoVSTmRu7WT0LAIwdfKdQ__)

Filters for industry, material, process and scale; cards with an NDA badge; an "How NDA sharing works" explainer; a case-study pack download. Turns the warning box into a welcome. Roadblocks R3 and R4.

### M1 and M2. Mobile homepage and product page

![Wireframe M1: mobile homepage](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL3dpcmVmcmFtZS1NMQ.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDNkcGNtVm1jbUZ0WlMxTk1RLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQDpD0Ij4MEGCz7ezwotTIUcy9P4lWsbG3rfuPIRHpd22QIgJKUoiQRBGV~ZxMZIMQo-F7juSidZzPbzu2uI3QksloQ_)

A sticky bottom bar with one primary action, chat as a button in the bar, carousels that snap and show a peek, no clipped text and no truncated tagline.

![Wireframe M2: mobile product page](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL3dpcmVmcmFtZS1NMg.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDNkcGNtVm1jbUZ0WlMxTk1nLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQDn6HeYpqNOqb9lJnWITtmD37jS7CVze5~~YnzxRfU46QIgHolLjbYU5ksWalXOT~uuNeL~9gSDT~nMLMYH0a7h3h8_)

A sticky "Add to quote" and data-sheet bar, collapsible spec table, horizontal model chips and a chat button that never sits over a control.

## 10. Measurement plan

No analytics tooling was found on the site, so there is no baseline. The first task is to install consent-aware measurement, then use the plan below to judge each change.

| Question | Metric | Event to track | Where |
| --- | --- | --- | --- |
| Are people finding things? | Search success rate; results with a click; facet usage | `search_submit`, `search_result_click`, `facet_apply` | Header search, W1, W2 |
| Do they reach the right product? | Product-page views per session; time to product page | `product_view`, `finder_complete` | W2, W3 |
| Can they evaluate? | Datasheet downloads per product view; compare usage; add-to-quote rate | `datasheet_download`, `compare_open`, `add_to_quote` | W3 |
| Do they start the RFQ? | RFQ start rate per session; drop-off per step | `rfq_start`, `rfq_step_complete`, `rfq_abandon` | W4 |
| Do they finish? | RFQ submission rate; median time to submit | `rfq_submit`, `service_request_submit` | W4, W5 |
| Is the right intent being routed? | Share of submissions by intent (new system, repair, training, parts) | `rfq_submit` (with `intent` parameter) | W4, W5 |
| Does support reach Marcus? | Phone clicks and repair requests from the urgent path; time to first reply | `phone_click`, `repair_request` | W5 |
| Are people coming back? | Return visits; resource downloads; newsletter sign-ups | `resource_download`, `newsletter_signup` | Resources hub |
| Did anything break? | Form errors per field; 4xx and 5xx errors; page load time (LCP, TTFB) | `form_error`, server logs, RUM | All |
| Business outcome | Qualified RFQs per month; RFQ-to-quote-to-order conversion; response-time SLA | CRM (HubSpot) pipeline | Sales |

Targets to set with the business: RFQ completion rate (baseline unknown, target to be set after four weeks of data), median time to RFQ under five minutes, share of RFQs with application data above 60%, and reply-time SLA under one business day. Run the redesign as a staged release: ship Phase 1, measure for four weeks, then Phase 2. Use qualitative tests alongside: five-second tests on the homepage, five task-based tests per persona on the product template and RFQ, and short calls with three existing customers (Dana, Marcus and Elena type) to validate the personas.

## 11. What was and was not tested

**Tested:** desktop 1440 and mobile 390 walkthroughs of 17 key pages; screenshots of every page; crawl of all 207 sitemap URLs for status, meta description and H1; search with five terms; navigation dropdowns on desktop and mobile; the quote flow from product to quote page; Add to Quote feedback; empty-form validation (no submission was sent); mobile menu; response times; image alt text, form labels, heading structure; analytics and tracking scripts in the page source; case-study inventory across category pages.

**Not tested:** real users or interviews; analytics or conversion data; form submissions (so confirmation emails, spam handling and CRM delivery are unknown); the 404 page; screen-reader use; colour contrast measurements; real devices and mobile networks; load behaviour under traffic; international shipping, pricing or lead-time facts. Persona emotion scores are analyst judgments. All prices, turnaround times and lead times in the wireframes are placeholders to be confirmed with Kirkco.

## 12. Open questions for Kirkco

1. What are typical lead times, price bands and turnaround times for repair, rebuild and installation? The site never says, and the personas need it.
2. Who are three to five reference customers who would agree to be named or quoted? No logos or testimonials exist today.
3. What happens after a visitor submits a form? Who replies, how fast, and is the reply templated? This decides the confirmation copy.
4. Does Kirkco sell or ship outside the United States? The form suggests not; the aerospace and marine content suggests it might.
5. Which product families drive revenue? That determines the order of the product-template rollout (I assumed the 20 most-quoted products).
6. What does the sales team want in an RFQ? The proposed fields are a starting point, not a specification.
7. Is there a legal reason the privacy policy and terms are missing? Both are required for any form that collects company data.

## Appendix A. Measurements taken

| Measure | Value |
| --- | --- |
| Sitemap URLs | 207 (65 product pages, 25 variants, 83 equipment pages, 25 industry pages, 4 service pages, 5 other) |
| Case-study write-ups | 35 unique (29 labelled NDA-protected); on 5 category pages, in the sitemap, not linked from products, nav or homepage |
| Search results | "epoxy" 5, "Graco" 2, "metering valve" 11, "silicone" 8 |
| Quote form | 8 required fields per form; US-only state list; fields flagged invalid by the browser on empty submit, no inline message |
| Homepage page height | 8,245 px desktop, 13,793 px mobile |
| Adhesives &amp; Sealants category | 13,334 px desktop, 22,627 px mobile |
| Two Component page | 10,514 px desktop, 17,473 px mobile |
| Equipment hub / About | 5,875 px / 6,471 px desktop |
| Product page text | UltraMix 1,815 characters; Eldo-Mix HTML 91 KB |
| Response time | TTFB 1.5–1.8 s; HTML 86–196 KB |
| First contentful paint (home) | 2.16 s; 42 requests, at least 418 KB (sandbox test) |
| Pages that never reached network-idle in 45 s | Quote, search results, polyurethane category |
| Emotion averages | Dana 2.8, Marcus 2.4, Elena 2.4, Jonas 2.2 (of 5) |
| Stage averages | Discover 2.75, Explore 2.75, Evaluate 2.25, Decide 2.50, Follow-up 2.00 |

## Appendix B. Evidence from the live site

The current mobile industries carousel: text bleeds outside the card, is clipped on both sides, and the "Learn more" arrows are cut off at the tile corners.

![Mobile industries carousel bug](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2V2LW1vYmlsZS1jYXJvdXNlbA.jpg?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWMkxXMXZZbWxzWlMxallYSnZkWE5sYkEuanBnIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIFBD7PIPKeXLLmTby76uP1WSfEMFVXbbRif2jVgOrEmSAiB0w7pmVhD7ySVOZOc5eocPl7Bdag3Oql1Yhrfx7rwK2w__)

The chat bubble covers the "Add" button for Bulk Chemical Storage on the mobile quote page.

![Chat bubble covering an Add button](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2V2LW1vYmlsZS1xdW90ZS1jaGF0.jpg?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWMkxXMXZZbWxzWlMxeGRXOTBaUzFqYUdGMC5qcGciLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQDg-5ABtaBgxuirmRukFwG8gqBjD8D8AlP64sGrqAhVWAIgX6DAVzq5JtI6Pg~W9lwJwt9BCzbejhPedO9rB1-7DA0_)

"Support" opens brand pages, not support.

![Support dropdown](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2V2LW5hdi1zdXBwb3J0.jpg?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWMkxXNWhkaTF6ZFhCd2IzSjAuanBnIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQCVJXKpwsxD4Cw4~XPcECKWRb49LN7zlP3rVDsmkXqMoAIgTrZbZRX8Q16~oxP6w1PvgZ4J~GhOFjW4c7qXZ31gRlY_)

The quote page form: eight required fields, no application fields, US-only state list.

![Quote page form](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2V2LXF1b3RlLWZvcm0.jpg?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWMkxYRjFiM1JsTFdadmNtMC5qcGciLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQDUurIbeTXAgva6-BhcLbEoGfXw5JWpM9gw2Z7UqZQucAIgDU1TuqX~vKHs4coqRpXg6K7UUmGBAfh91xC9irdMPvQ_)

The Eldo-Mix product page: paragraphs instead of a spec table, model sections repeated, no downloads.

![Eldo-Mix product page](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2V2LXByb2R1Y3QtZWxkbw.jpg?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWMkxYQnliMlIxWTNRdFpXeGtidy5qcGciLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIHgWMe8iqJot5whqYZap2NoG-tRwoXzFz-72iCXP9fB2AiANmSICS2MimhSghLgtzPa-n5Gd4LNeYLLtjGCwbGYu9g__)

The mobile product page: chat bubble over the model chips and text; the Add to Quote button sits about 1,600 px down.

![Mobile product page](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2V2LW1vYmlsZS1wcm9kdWN0.jpg?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWMkxXMXZZbWxzWlMxd2NtOWtkV04wLmpwZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQCttFYdj1tDwVZiQ3siWzU2~FkrXB3SPDSHxwkvJJQM0gIgcfBSk3dIirZq0GdA4iMU6LEF2Xd7Z3bMt4RAskUKt4g_)

The homepage hero on desktop and mobile.

![Homepage hero](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2V2LWhvbWUtaGVybw.jpg?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWMkxXaHZiV1V0YUdWeWJ3LmpwZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIATptwARlJ4ydDLDNHbJWd2dHIWZ7AlnTRDcuD5BS5TOAiAenPeOS7MNBq2T8eGf1Gkt~KpGrHNm7BPswNE4bTmj3A__)
![Mobile homepage](https://private-us-east-1.manuscdn.com/sessionFile/uLduofCvKAHh32cS6IRHsL/sandbox/lmz1C11KjZWzJOupUnqDmE-images_1797356498944_na1fn_L2hvbWUvdWJ1bnR1L2tpcmtjby9kZWxpdmVyYWJsZXMvaW1nL2V2LW1vYmlsZS1ob21l.jpg?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUxkdW9mQ3ZLQUhoMzJjUzZJUkhzTC9zYW5kYm94L2xtejFDMTFLalpXekpPdXBVbnFEbUUtaW1hZ2VzXzE3OTczNTY0OTg5NDRfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwydHBjbXRqYnk5a1pXeHBkbVZ5WVdKc1pYTXZhVzFuTDJWMkxXMXZZbWxzWlMxb2IyMWwuanBnIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIHZCtFKvFB3-hzgHh3G1FQcF-AD1Dps5vSpik6loTqNqAiBJo-C6myfiGcTrCpO1WxSWnEHHP2OxJk80r346jKbsyQ__)
