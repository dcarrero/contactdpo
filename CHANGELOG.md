# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions
follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Cases at a service used in many countries, when it has not said which ones are affected, now appear under every country in the
  lists, filters and RSS feeds. Their page says so, and they do not count in the figures of each country.
- Breach pages now say what is still unknown (how many people, which data, when or how) and what the reader does not need to do,
  such as changing passwords, in the 25 languages. The second part only appears when the case has a list of exposed data without
  passwords, or when its text says that they were not affected. If there is any doubt, nothing is shown.
- A breach page can now belong to several countries: the one of the responsible organisation, which still decides the law and the
  authority, and any other with people affected. The case appears in the list, the figures, the filters and the RSS feed of each of them.
- Breaches from Have I Been Pwned are now also placed in countries outside Europe, such as the United States, India or Brazil, when
  their description names one.
- The home page search box has a "Filters" button: country, year, risk, status and cases with a DPO email, on their own or together
  with a name. The panel floats over the page, so the search area keeps its height.
- New Zealand, Israel, Canada, South Korea, Brazil, Türkiye, Hong Kong, Singapore, Taiwan, Mexico, Argentina, Chile and Ecuador in "Where to report a breach".
- Every country with at least five cases now has its own page, with its latest cases, its figures and where to report or complain.
  Until now only Spain and France had one. The PDF, the CSV and the monthly image are still limited to countries with 100 cases.
- Each breach page can be shared or taken to an AI assistant with a question already written, in the 25 languages. They are plain
  links: nothing is loaded from those services, and they receive nothing until the reader presses one. Adapted from
  [Astro-Social-AI-Component](https://github.com/dcarrero/Astro-Social-AI-Component).
- The case list, the search and the RSS feeds now read in the language of the page. For the automatic sources, the summary is
  built from the type of data exposed. Our own cases carry a translated name, title and summary, written with AI.
- “Where to report” now includes Australia: the privacy regulator (OAIC), ReportCyber and the local emergency number.
- Breaches from Have I Been Pwned now appear under a country when its description names one (for example, Miljödata in Sweden). It is only used for filters and statistics, never to decide which law a letter cites.
- When the Spanish and French registers both list the same case, each page links to the other, in every language. This also works
  when one of the two is a page we wrote ourselves (for example, IKEA).
- When brechas.es cites a notice that the organisation sent to those affected and that has no public link, the page lists it
  as a source, in all 24 languages, and the case counts as confirmed.
- The site is available in Japanese, its first language from outside the EU. For organisations in Japan the letters cite the
  Japanese data protection law (APPI) instead of the GDPR. They were written with AI and carry a notice until a specialist reviews them.
- Our own breach pages can now carry translations. The Japanese cases can be read in Japanese; the rest stay in their original language.
- Japan can be chosen as the country of the organisation in every language.
- Japan is now covered: its data protection authority (PPC) and security help desk are on “Where to report a breach”, with its own emergency number.
- Visits are counted with Cloudflare Web Analytics, without cookies or profiles. The privacy page and the manifesto say so in
  all 24 languages.
- Case pages are easier to follow, in all 24 languages: the key facts come first, a single question (“Have they notified you?”)
  leads to the right letter, then what to do first based on the data exposed. The full account, made-up examples of the scams
  that may follow and the sources come next, in folding sections.
- The three steps on the home page are now a compact row of icons; the full explanation stays in “How it works”.
- The top menu groups the pages that were only in the footer under Breaches, Help and The project, in all 24 languages. Small
  tablets get the folding menu, and the case list no longer overflows there.
- On phones, the three tabs of the case list fit in one row and each case takes less height.
- The home page list has a tab for attacked suppliers, and its title, description and first line name the countries of each language.
- “Where to report a breach” now links each country's data protection authority and, for Spain, the Andalusian, Catalan and
  Basque ones, in all 24 languages.
- Six short guides (leaked ID document, bank account, password, fake messages, asking a company about your data, and demands for
  money or offers of compensation) and a summary page for each month since January 2026, in all 24 languages.
- News links found for a case can be stored in the private database and are added to the ones its source gives.

### Changed

- Spanish cases taken from brechas.es are shown as ours in the list and the search. When they link to any other source, the text
  no longer names brechas.es either. It is still linked in the list of sources of each page.
- The list of breaches no longer shows the source under the date. Each breach page still lists its sources.
- The yellow bar saying that the translation was made with AI is gone. The "Contribute" page still explains it.
- On desktop, the "Review and send" panel follows you again while you fill in steps 1 to 3, on any screen height. It never grows
  taller than the screen, so keyboard focus stays visible.
- brechas.es: its public query service no longer allows paging through the whole register. Links and contacts already read are
  kept, and only new cases are looked up, one by one and at most ten per import.

### Fixed

- Cases with full card numbers (MUJI) or the Japanese My Number now show the right type of data and advice.
- For organisations in countries without their own option, such as Japan or the United States, the letter now preselects “Outside Europe” instead of leaving the country blank, so it cites the right clause.
- A breach no longer appears twice when another source adds it after our own page is published: both are linked on export
  if the organisation matches and the dates are at most five days apart.
- Data protection contacts that brechas.es gives in the organisation's response, and not only in the advice, are now read.
  Our own pages without a contact use the one from the brechas.es page they replace.
- The new, more detailed data types in the brechas.es register are read (email, phone, address, date of birth, social
  security number and photograph). If it adds many unknown types, the stored entries are kept instead of losing data and risk levels.
- The page about our sources now says that the data protection email is also taken from brechas.es, in all 24 languages.

### Security

- Astro 7.5.8 and `ws` 8.23.4 (a development dependency of Wrangler), which include security fixes.
- `domutils`, used by Astro to optimise SVG files at build time, is updated to a version without known vulnerabilities.

## [1.2.0] - 2026-12-22

### Added

- C&A and dm among the organisations affected through Bazaarvoice.
- When one of our own pages replaces an automatic one, it keeps the address already published. Addresses replaced before
  this change redirect to the new page.

### Changed

- Home page: the links to the other pages, after the list of breaches, are now cards, and the notes on risk and status are
  set in two columns.

### Security

- `Strict-Transport-Security` header: browsers that have visited the site only use HTTPS from then on.
- Our own entries are rejected when the country, the domain, the contact address or the replaced entries are not well
  formed, so they cannot add rules to the redirects file.

## [1.1.0] - 2026-12-22

### Added

- Statistics page with the breaches of the last twelve months: per month, types of data leaked, risk level and country.
  Countries with at least 100 entries (France and Spain for now) have their own page, with the most affected sectors when
  the sources give them. Each block says how many cases it is based on and is left out when the data covers less than half.
- Report in PDF, generated when the site is built, for all countries and for each country page, in the 24 languages. The
  same figures can be downloaded as CSV: totals only, never the entries.
- Image with the figures of the last complete month, also used when a statistics page is shared.
- Breach history of organisations with entries on more than one date. Entries less than 45 days apart are shown together,
  with a note that they may be the same case, and no number of breaches is claimed.
- RSS feeds: all breaches, by country, by sector and by organisation with a history. Unconfirmed cases say so in the title.
- Links to the sources of each breach carry `?ref=contactdpo.com`, so outlets can see the visit in their statistics. Public
  bodies, archived copies and addresses with parameters are left as they are. The privacy page explains it.
- APEXX and Yotpo among the attacked suppliers.

### Fixed

- Timeline dates with only month and year were blank in Bulgarian, Croatian, Czech, Estonian, Finnish, Hungarian, Latvian
  and Slovak.

## [1.0.0] - 2026-12-21

First published version of the site.

### Added

- “Where to report a breach” page: the official body for each country (help line or reporting form), plus independent breach registers where they exist.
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
