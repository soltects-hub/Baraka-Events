# GEO check: Claude web search citations, 3 Dec 2026

Captured by the scheduled daily routine on Thu 3 Dec 2026 at about 09:05 PKT, from the cloud (US search).
- This week's queries are Q02, Q04, Q05, Q13 and Q16. The 26 Nov check covered Q01, Q03, Q06, Q12 and Q20.
- "Domains" are the result links Claude web search returned. Baraka was checked in both the answer text and the result list.

| ID | Query | Baraka in answer | Cited / returned domains | Businesses named in the answer |
|---|---|---|---|---|
| Q02 | Luxury wedding planners in Lahore | N | wezoree.com (14 filter pages), tribune.com.pk (2) | Sana Bhatti Ayra Events (Tribune). The answer said "no clear list of named luxury wedding planners" |
| Q04 | Corporate event management companies in Lahore | N | techbehemoths.com (2), clutch.co (2), slideshare.net, scribd.com, linkedin.com, peonyeventsplanner.com.pk, innovativeeventexpert.blogspot.com, mustakbil.com, emedevents.com, ensun.io (2), sortlist.com, tribune.com.pk, thefridaytimes.com | Creative Flow; Peony; BEHEN BHAI, The Garden Spice, iDotCool Events & PR, Gathering By FS (Clutch); Lumineux; Parfaire Events; Alev Events; Topline PR (Karachi) |
| Q05 | Birthday event planners in Lahore | N | peonyeventsplanner.com.pk, a2zeventssolutionz.com, olx.com.pk (15 listing pages) | Peony; A2Z Event Solutions; OLX balloon and flower decor sellers |
| Q13 | Wedding catering price per head in Lahore | N | slideshare.net, bloompakistan.com (2), shadiyana.pk (9 caterer and venue pages), dawn.com (2), hirespace.com, peonyeventsplanner.com.pk | J&T Caterers (PKR 849–3,550), The Grazers (PKR 2,200–5,800), Chalet Catering (PKR 5,900–6,800), Celebration Marquee, Bella Rose. The answer gave a working range of "PKR 1,000 to 4,000 per head" |
| Q16 | Best wedding venues in Lahore and who can plan the event | N | bloompakistan.com (2), zameen.com (2), wezoree.com (9), bridebook.com (2), peonyeventsplanner.com.pk (2), travelocity.com (2) | Venues: PC, Nishat, Royal Palm, Best Western Premier Gulberg, Park Lane, Luxus Grand. No planner was named; the answer pointed to the Wezoree and Bridebook directories |
| Brand | "Baraka Events" Lahore | Only via d7leadfinder (5.0 · 40 reviews) | allevents.in, eventbrite, thenews.com.pk, wikipedia, d7leadfinder.com, cvent.com, dailytimes.com.pk, trip.com, github.io | The answer said "I found no official website…". barakaevents.com was **still not returned** for its own brand query, the same as on 26 and 27 Nov |

## Comparison with 26 Nov
- **Baraka:** 0 of 5 again (now 0 of 10 GEO queries across the two weeks).
- **Peony appears in 5 of 5** (in 4 of them through its own site), which is the most consistent competitor presence.
- **Directories:**
  - Wezoree dominates the wedding-planning queries (Q02, Q16).
  - Shadiyana dominates catering prices (Q13: 9 pages). Baraka's own published range (Rs. 2,200–6,700 per person, owner-confirmed 2 Dec, in PR #90) would fall inside the range the answer quotes, but the site has no live catering page yet.
- **New this week (not seen on 26 Nov):**
  - sortlist.com and ensun.io (Lahore and Pakistan event-company directories);
  - bridebook.com (PK venue and supplier listings);
  - emedevents.com;
  - Creative Flow's LinkedIn page;
  - Clutch's Pakistan event-agency list, which names 4 Lahore firms.

## New third-party pages naming competitors
- https://clutch.co/pk/agencies/event: BEHEN BHAI, The Garden Spice, iDotCool, Gathering By FS. Clutch is already in the directory pack (O7).
- https://www.sortlist.com/event/lahore-punjab-pk: "Top Event Companies in Lahore".
- https://ensun.io/search/event-management/pakistan
- https://bridebook.com/pk-en/wedding-venues/… (Best Western Premier Gulberg, Park Lane)

## Direct checks (curl, 3 Dec)
| URL | HTTP | Note |
|---|---|---|
| https://www.sortlist.com/event/lahore-punjab-pk | 403 | Bot-blocked, so not verified |
| https://bridebook.com/pk-en/wedding-planners | 403 | Bot-blocked, so not verified |
| https://ensun.io/search/event-management/pakistan | 429 | Rate-limited, so not verified |
| https://clutch.co/pk/agencies/event | 403 | Bot-blocked (already in the pack) |
| https://www.mustakbil.com/companies/pakistan/lahore/events-services | 200 | Baraka not on the page. Mustakbil is already in `sprint-2/1-directory-listings.md` |

No bot check was bypassed. Pages that refused automated access are recorded as unverified.
