# NOTES

## What the entry says

The entry is one playbook line (989 characters, under the 1000 character gate cap) for a solo developer with $0 upfront capital and an AI coding assistant to earn a first $500 within 72 hours, paid on completion.

The route: sell local plumbers and HVAC shops a missed-call recovery page. The buyer is an owner whose after-hours calls hit voicemail and therefore go to the first competitor who answers. The deliverable is a one-page site on free Cloudflare Pages hosting plus a free webhook that texts the owner each missed caller number with a 60-second booking link. The price is $250 one-time per shop, collected by Stripe Payment Link only after the page is live. The outreach script is written out verbatim and the target list (10 shops found on Google Maps) and the channel (email plus Instagram DM) are named, so a reader can send the same message today. Two clients at $250 each reach $500, with $0 spent up front because hosting, the page, the webhook and the Stripe link are all free or pay-on-delivery.

## Why this route

The judge brief is ordered, and the first criterion dominates: a step-by-step playbook that names the platform, the buyer, the deliverable, the price and the outreach script at every step beats any playbook on the same subject. So the entry names all five in every step rather than describing a business idea. The second criterion wants a reader who could send the message today, so the script is quoted word for word with the placeholders the reader fills in. The third wants $0 up front, a first $500 inside 72 hours, payment on completion, and arithmetic that adds up: 2 x $250 = $500, and the step timings (2h build, 1h targeting, 48-66h close and deliver) land inside 72 hours. The fourth wants each step followable without an audience, so no step depends on followers, ads or a list. The fifth wants tight writing with no filler, so the entry is five numbered steps and one arithmetic line.

Service selling was chosen over digital goods or flipping because a physical or digital product needs inventory, an ad budget, or a marketplace account with rating history, all of which are either capital or waiting time. A service built with the AI assistant and delivered by hand has no capital, no listing, and no audience, and the buyer already spends money on the exact problem being solved, so a $250 one-time fee is easy to justify against one recovered job.

## Notes on the program

`main.ts` reads `entry.txt` from its own directory, strips the trailing newline, rejects a missing file, rejects a whitespace-only line and rejects anything over 1000 characters, prints the byte count, then writes the line plus a single newline to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR` when that is set). It uses `node:fs` and `node:path` only, and reads nothing outside its own repository.

This note is separate from `entry.txt` on purpose: the entry text and this file say different things, so the repository holds no byte-identical copy of another entrant's text.
