# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Once the site is published, versions
will follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

First version of the site, not published yet.

### Added

- “Where to report a breach” page: the official body for each country (help line or reporting form), plus independent breach registers where they exist.
- Links to the sources of each breach carry `?ref=contactdpo.com`, so outlets can see the visit in their statistics. Public
  bodies, archived copies and addresses with parameters are left as they are. The privacy page explains it.
- Footer and Contribute link to the source code repository.
- Breach pages: “No longer a customer?” box to ask for erasure, linking the official template or authority website of the reader’s country.
- Breach pages: how corrections work (we update from the organisation’s statements, leak trackers and the media).
- Criteria: own notices now cover cases mainly in Spain and France.
- Search of breaches from brechas.es, Bonjour la fuite, Have I Been Pwned and the ICO (United Kingdom), with a page for
  each breach from the first three and a panel with the cases reported to the ICO.
- Our own notices on cases in Spain, written from official statements (many of them from INCIBE, the Spanish
  national cybersecurity institute) and the press. They replace those of other sources about the same case.
- Links to articles about each breach from outlets run by the same person as the site, disclosed on the criteria page.
  Next come official bodies (INCIBE, data protection authorities), then the press, and last the register it came from.
- Filter of recent breaches by country, a drop-down list with its own search. Each language opens with its own country
  when there are enough breaches; English shows them all.
- Tabs for breaches and companies, with filters by year, risk and known DPO email. They run in the browser; without
  JavaScript the full list and the country filter still work.
- Indicative risk level for each breach, based on the most delicate data involved, with the criterion on the page.
  Incidents where the organisation has not said whether personal data is affected carry a notice and no risk level.
  They also advise waiting before sending the breach letter, which is no longer the one selected by default.
- Status of each case (confirmed, to be confirmed or claimed by the attacker), with a filter and its definition on the page.
- “Does it make sense to write now?”: three questions on each breach page that suggest waiting, asking or sending a
  reminder. They run in the browser and nothing is stored.
- “What to do for each type of data”: first steps for passwords, cards, bank accounts, identity documents, health data and
  contact details. The whole guide is readable without JavaScript; ticking types shows only those.
  Based on advice from INCIBE, the AEPD, the CNIL and Cybermalveillance, all linked on the page.
- Timeline on the breach pages we write ourselves, only with dates found in their sources.
- Pages for attacked suppliers, listing the organisations affected through each one and explaining who to write to.
- A reminder next to the letter and in the footer: check that you are entitled to complain; the site gives no legal
  advice and does not recommend sending anything.
- Letter generator that runs entirely in the browser: request about a breach, right of access, right to erasure,
  reminder and complaint to the supervisory authority. It opens the person's own email, or copies or prints the text.
- Mailboxes for data rights requests are labelled as such, not as the DPO's email. When a DPO can only be reached by post,
  the page shows the address and the letter is printed instead of emailed.
- The breach letter also asks when it happened, its likely consequences and how to protect yourself. A checklist shows
  whether the notice received is complete: what the GDPR requires and what the Spanish authority also asks for.
- The law cited depends on where the organisation is (GDPR, Spanish LOPDGDD, UK GDPR), and the authority on where the
  person lives. The language of the letter can differ from that of the site.
- 30 supervisory authorities from the EU, the EEA and the United Kingdom, plus the regional ones of Andalusia,
  Catalonia and the Basque Country for their public bodies.
- Warning when the one-month period to reply has not ended yet: the reminder cannot be opened in the email and the
  complaint does not claim that the period has expired.
- Calendar reminder created in the browser, with only the name of the organisation and the link to the page.
- The 24 official languages of the EU, with English at the root. All except Spanish are translated with AI and say so
  until a native speaker reviews them.
- Pages: how it works, privacy (controller, legal basis and rights), manifesto, criteria and contribute.
- Social media image and sitemap for each language.
- Private database for breaches, our corrections, the directory of DPO emails, authorities and message types. The site
  is still static and can be built without access to it.
- For cases from brechas.es and Bonjour la fuite, only facts and links are used. The text is our own, generated from those
  facts and stored in the database, and each page says so and cites the original entry. brechas.es is optional.
- Checks before publishing: texts copied from another source, incomplete imports and a missing DPO directory stop the build.
- Deployment script and guide for RunCloud with OpenLiteSpeed, with Cloudflare as CDN.
- Documentation in English and Spanish, security policy and issue templates.

### Fixed

- Text wider than the screen on narrow phones in languages with long words, such as Finnish and Estonian.
- Margins of the translation notice on phones.
- Dates in Slovenian letters, which used the wrong grammatical case.

### Security

- Strict Content Security Policy: no third-party scripts and no form submissions.
- Search and form parameters travel after the `#` in the address, so they never reach the server.
- A check before every commit rejects credentials, `.env` files and copies of the database.
- `css-what` pinned to 8.1.0 to fix three moderate vulnerabilities in a build dependency of Astro.
