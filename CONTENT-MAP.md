# Source-content map

Audited against `https://richiekaraburun.com/` and its bundled source on 2026-10-06. Content is preserved in the local static redesign; wording, order, and outgoing targets are retained unless noted.

| Source content | Redesign location |
| --- | --- |
| Hero identity, title, role, NYU / Innovation Hub / hospitality technology positioning, Explore My Work, Contact Me | `#top` hero |
| About Dr. K, Professional Background, Academic Excellence, Industry Leadership, Research Impact, Global Recognition | `#about` profile and fact cards |
| Professional headshot and In Action images / captions | `#about` profile and In Action gallery |
| Education Excellence, Teaching Awards, Industry Leadership, Published Research | `#about` feature list |
| Academic & Professional Journey, all four source paragraphs | `#about` journey |
| Areas of Expertise (all 8 source items) | `#about` expertise tags |
| Professional Experience intro, Industry Panel Expert, Research & Analytics | `#experience` image cards |
| Clinical Associate Professor, Director Innovation Hub Incubator, Managing Director North America, Vice President Global Supplier Relations; dates, organizations, descriptions, achievements | `#experience` timeline |
| Core Expertise (all 8 source items) | `#experience` dark panel |
| Research & Publications intro, recognition headings/images/captions, Featured Recognition | `#publications` recognition |
| Research paper, Atlantic feature, CGTN interview; exact descriptions and source links | `#publications` publication cards |
| Media Features & Expert Commentary (all 6 outlet/topic/type entries) | `#publications` media grid |
| Research interests sentence | `#publications` closing copy |
| Blog heading and “Sign in to manage blog posts” (`/auth`) | `#blog` |
| The Power of Perseverance description, subtitle, three feature descriptions, order copy, Amazon/Kendall Hunt links, and both More Retailers controls (`href="#"`, `target="_blank"`) | `#book-power-of-perseverance` |
| All 20 original Power of Perseverance testimonial quote/author blocks, in source order, plus the View All 20 Testimonials interaction | `#book-power-of-perseverance` testimonials; item mapping below |
| Nation and Place Branding description, subtitle, three feature descriptions, order copy and Amazon link | `#book-nation-place-branding` |
| All three Nation and Place Branding testimonials | `#book-nation-place-branding` testimonials |
| Get in Touch copy, professional photo, email, LinkedIn, X, Instagram, Rate My Professor, Speaking & Consulting | `#contact` |
| Name, Email, Subject, Message and Send Message form | `#contact` local-only form |
| Footer identity, Quick Links, Professional links, copyright and role line | footer |

## Missing / changed items

### Power of Perseverance testimonial item mapping

| # | Source testimonial author / attribution | Redesign location |
|---:|---|---|
| 1 | Christopher Auteberry — Global Director, Commercial Learning and Development, Hyatt Hotels Corporation | First visible testimonial block |
| 2 | Ed Salvato — Faculty, NYU School of Professional Studies Jonathan M. Tisch Center of Hospitality | Second visible testimonial block |
| 3 | Lisa Lutoff-Perlo — Author of Making Waves: A Woman's Rise to the Top Using Smarts, Heart, and Courage | Third visible testimonial block |
| 4 | Aaron Miller — Head of National Partnerships at Tulsa Community Foundation | `#all-testimonials`, item 1 |
| 5 | Kurt Ekert — CEO & President of Sabre Corporation | `#all-testimonials`, item 2 |
| 6 | Jérôme Barthélemy — Strategy Professor, ESSEC Business School, Paris, France | `#all-testimonials`, item 3 |
| 7 | David Falter — Executive Coach for C-Suite Leaders | `#all-testimonials`, item 4 |
| 8 | Rachel Carpenter, DPS — Vice President for Student Affairs / Dean of Students, University of Evansville | `#all-testimonials`, item 5 |
| 9 | Nicolas Graf, Ph.D. — Jonathan M. Tisch Chaired Professor, Associate Dean, Jonathan M. Tisch Center of Hospitality, New York University | `#all-testimonials`, item 6 |
| 10 | Tariq Farid — Founder Edible Brands®, CEO @ BroadPeak Capital | `#all-testimonials`, item 7 |
| 11 | Tariq Farid — Founder & Chairman, Edible Arrangements | `#all-testimonials`, item 8 |
| 12 | Dave Pavelko — Global Travel and Local Partnerships, Google | `#all-testimonials`, item 9 |
| 13 | Natalia Bayona — Executive Director of the World Tourism Organization (UNWTO) | `#all-testimonials`, item 10 |
| 14 | George Roukas — President, GAIPAN | `#all-testimonials`, item 11 |
| 15 | Grant Guinn — Owner/Managing Partner, GL8 Hospitality, LLC | `#all-testimonials`, item 12 |
| 16 | Dorothy Dowling — Managing Director, Horwath LLC | `#all-testimonials`, item 13 |
| 17 | Angie Kamath — Harvey J. Stedman Dean of the School of Professional Studies, New York University | `#all-testimonials`, item 14 |
| 18 | Brecht Putman — Senior Associations Manager North America, VISITFLANDERS | `#all-testimonials`, item 15 |
| 19 | Dr. Bri Newland — Associate Dean, College of Business, University of Colorado Colorado Springs | `#all-testimonials`, item 16 |
| 20 | Peggy Bianco — Global Strategic Alliances, Amadeus Hospitality | `#all-testimonials`, item 17 |

- No source content section is intentionally omitted. The 20 testimonial quote/author blocks above are copied from the source bundle in source order; the source initially shows the first three and expands to all 20.
- The source admin/authenticated blog surface is not implemented in this static demo; its source `/auth` target is preserved as the sign-in link.
- Both “More Retailers” controls preserve the source bundle behavior: target `#` opened in a new tab/window (`window.open('#', '_blank')` in source; `href="#" target="_blank"` in the static markup).
