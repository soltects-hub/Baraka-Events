import { lowestPrice, highestPrice, foodPackages } from './foodMenu';

const minimumGuests = Math.min(...foodPackages.map((p) => p.minimumGuests));

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServicePoint {
  h: string;
  p: string;
}

export interface ServiceLink {
  text: string;
  to: string;
}

/**
 * Optional enquiry path for services whose buyers send a brief (corporate).
 * When present, the closing CTA carries the quoting details by WhatsApp and
 * email, and "Get a Quote" opens the contact page instead of the home form.
 */
export interface ServiceEnquiry {
  copy: string;
  whatsappText: string;
  emailSubject: string;
  emailBody: string[];
}

export interface Service {
  slug: string;
  tag: string;
  title: string;
  /** The page's H1 when it should differ from the title used in menus and schema. */
  heading?: string;
  /**
   * The event noun used in the page's closing CTA ("Planning a {ctaSubject}?").
   * `tag` was used here previously, but it repeats across services and reads
   * as "Planning your corporate?" / "Planning your weddings?".
   */
  ctaSubject: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  intro: string;
  included: ServicePoint[];
  faqs: ServiceFaq[];
  relatedServices: string[];
  relatedLinks: ServiceLink[];
  enquiry?: ServiceEnquiry;
}

export const services: Service[] = [
  {
    slug: 'wedding-planning',
    tag: 'Weddings',
    title: 'Wedding Planning & Management in Lahore',
    heading: 'Wedding Planner in Lahore: Planning & Management',
    ctaSubject: 'wedding',
    seoTitle: 'Luxury Wedding Planner in Lahore | Baraka Events',
    seoDescription:
      'Luxury wedding planner in Lahore with 15+ years of experience. Mehndi, baraat, nikkah and walima planned as one project and personally managed by our founder.',
    image: '/media/gallery/wedding-24.webp',
    imageAlt: 'Evening wedding stage under a draped pink and white ceiling with a crystal chandelier and tall floral urns in Lahore',
    intro:
      'Baraka Events is a wedding planner and wedding event management company in Lahore. A Lahori wedding is a week of functions, not one event — mehndi, baraat, nikkah and walima, often across different venues. We plan the whole week as one project so the design and logistics stay consistent from the first function to the last, instead of getting handed to four separate vendors.',
    included: [
      { h: 'Venue Selection & Booking', p: 'We shortlist venues against your guest count and budget across Gulberg, DHA, Model Town and the rest of the city, and handle the booking directly.' },
      { h: 'Budget & Vendor Coordination', p: 'A line-item proposal before you commit to anything, and one team coordinating catering, decor, photography and entertainment instead of you managing each vendor separately.' },
      { h: 'Day-of Timeline Management', p: 'A run-of-show for every function, so arrivals, stage moments and meal service happen on schedule.' },
      { h: 'Design Direction Across Every Function', p: 'A consistent floral, lighting and stage language that carries from mehndi through walima, rather than each night looking unrelated to the last.' },
      { h: 'Personally Managed by Our Founder', p: 'With 15+ years of experience, our founder personally manages your wedding, supported by our design, production and client team. You get one person accountable for the whole week, while the team handles the work on each function.' },
      { h: 'Catering From Our Own Kitchen', p: 'Food comes from our own kitchen and catering team, so the menu, the service timing and the rest of the run-of-show are planned together. You can [see all eight set menus and their per-person prices](/#menu). If your family already has a caterer, we work with them instead.' },
      { h: 'What a Wedding Planner in Lahore Actually Costs', p: 'We charge for the work rather than as a percentage of what you spend, so the fee does not rise because you picked a more expensive venue. The proposal itemises venue, catering per head, decor, lighting, photography and our fee as separate lines. Our [guide to event planner charges in Lahore](/blog/event-planning-cost-budget-lahore) shows what each line covers. That structure matters more than the headline number, because it is what lets you move money between functions once you can see the totals side by side.' },
      { h: 'What a Luxury Wedding Means in Lahore', p: 'For us, a luxury wedding is a standard of control, not just a size of budget. The stage is designed to the venue\u2019s real dimensions, lighting is treated as part of the design, every function has its own run-of-show, and one team stays accountable for the whole week. The proposal itemises every line, and a more expensive venue does not raise our fee. If you are looking for a luxury wedding planner in Lahore, that is the standard to hold any planner to, including us.' },
      { h: 'Full Planning or a Single Function', p: 'You can book the whole week, or book one function and run the rest yourselves. The full week buys design consistency and one point of contact. A single function buys expertise exactly where you need it. Neither is the upsell, and we will say which one your situation actually calls for.' },
      { h: 'Working With Both Families', p: 'A Lahori wedding usually has two sides with different guest lists, different budgets and sometimes different ideas about the same evening. We are used to running a plan where both families stay informed without either being managed through the other, and where cost splits are written down rather than assumed. It removes the most common source of friction in the final fortnight.' },
      { h: 'The Last Two Weeks', p: 'Nearly everything that goes wrong at a Lahori wedding is decided in the last fortnight: final counts, seating, vendor payment schedules, arrival timings and the running order. That period gets a fixed schedule of check-ins rather than ad-hoc phone calls, so nothing is discovered on the day itself.' },
    ],
    faqs: [
      { q: 'Who will manage our wedding?', a: 'Our founder personally manages your wedding, with 15+ years of experience, supported by our design, production and client team.' },
      { q: 'Do you plan single functions or only full weddings?', a: 'Both. We plan the full week, and we also plan individual functions — see our dedicated Nikkah, Mehndi, Baraat and Walima pages if that is what you need.' },
      { q: 'What does a luxury wedding planner in Lahore do?', a: 'A luxury wedding planner runs the whole wedding as one designed, itemised project rather than a set of separate bookings: venue and vendor selection, a stage and lighting design drawn to the venue before anything is ordered, a run-of-show for each function, and one point of contact from the first consultation to the last guest. We quote the fee for the work, separate from venue, catering and decor, so you can see where the money goes.' },
      { q: 'How far in advance should we book?', a: 'It depends on the type of event, your date and availability. A full wedding week needs more planning time than a single function, and dates in wedding season from October to March fill first. Send us your date and we will tell you what is possible.' },
      { q: 'Do you handle vendor payments or just coordination?', a: 'We coordinate and can manage vendor payments on your behalf as part of the planning agreement, with every cost itemized in your proposal.' },
      { q: 'How much does a wedding planner in Lahore cost?', a: 'We quote for the scope of work, not as a percentage of your budget, and the fee sits as its own line separate from venue, catering and decor. Whether you book the full week or a single function changes it far more than the size of the wedding does.' },
      { q: 'Can you work with vendors we have already booked?', a: 'Yes. If your venue, caterer or photographer is already confirmed we work with them rather than replacing them, and hold them to the same run-of-show as everyone else.' },
      { q: 'What is the difference between a wedding planner and a wedding decorator?', a: 'A decorator designs and installs how the event looks. A planner decides venue, budget, vendors and schedule, and holds all of it together across the week. We do both, priced separately, and either can be booked on its own.' },
      { q: 'What happens after we contact you about our wedding?', a: 'We reply within one business day to arrange a free first consultation, in person or by video. It covers your guest count, budget range and dates, which functions you want help with, and what you want the week to feel like. Before you commit to anything you receive a line-item proposal, and no vendor is booked until you have approved the design direction.' },
    ],
    relatedServices: ['nikkah-events', 'mehndi-events', 'barat-events', 'walima-events', 'engagement-events', 'event-decoration', 'event-management'],
    relatedLinks: [
      { text: 'How to choose a wedding planner in Lahore', to: '/blog/how-to-choose-wedding-planner-lahore' },
      { text: 'Wedding event timeline: mehndi to walima', to: '/blog/wedding-timeline-mehndi-to-walima' },
      { text: 'Farmhouse weddings on Raiwind Road', to: '/blog/farmhouse-wedding-raiwind-road-lahore' },
      { text: 'Destination & multi-day shaadi planning', to: '/blog/destination-multi-day-shaadi-lahore' },
      { text: 'Where a Lahore event budget goes, and where to save', to: '/blog/event-planning-cost-budget-lahore' },
      { text: 'See wedding decor in the gallery', to: '/gallery' },
      { text: 'Browse real Lahore venues (independent guide)', to: '/venues' },
    ],
  },
  {
    slug: 'event-management',
    tag: 'Event Management',
    title: 'Event Management in Lahore',
    heading: 'Event Management Company in Lahore',
    ctaSubject: 'event',
    seoTitle: 'Event Management Company in Lahore | Baraka Events',
    seoDescription:
      'Event management company in Lahore: full planning or day-of coordination, run-of-show and vendor supervision for weddings, corporate and private events.',
    image: '/media/gallery/wedding-17.webp',
    imageAlt: 'Stage under a ceiling of blush flowers and hanging crystal garlands with a lotus-pattern lit floor, managed on site in Lahore',
    intro:
      'Baraka Events is an event management company in Lahore, based in Gulberg III. Planning decides what your event should look like; management is what makes it actually happen on the day. Our event management service covers the on-site coordination, vendor supervision and run-of-show scheduling that keeps an event on schedule — whether we planned it from the start or you did.',
    included: [
      { h: 'On-Site Coordination Team', p: 'A dedicated team present for the full event, handling vendor arrivals, setup timing and anything that needs a decision in the moment.' },
      { h: 'Run-of-Show Scheduling', p: 'A minute-by-minute schedule for arrivals, speeches, meal service and stage moments, shared with every vendor in advance.' },
      { h: 'Vendor & Supplier Supervision', p: 'We hold caterers, decorators and technical crews to the timeline and spec you agreed to, so you are not the one chasing vendors on your own event day.' },
      { h: 'Contingency Planning', p: 'Backup plans for weather, technical issues or vendor delays, worked out before the event rather than improvised during it.' },
      { h: 'What Event Management Costs in Lahore', p: 'Management is quoted against scope rather than guest count alone: how many functions, how many venues, how many vendors we are supervising and for how many hours. A single evening at one venue is a different job from a four-function week across three. The figure appears as its own line in your proposal, separate from planning and decor, so you can see exactly what you are paying for and drop the parts you do not need.' },
      { h: 'Weddings, Corporate and Private Events, One Team', p: 'The same discipline covers a walima, a product launch and a fiftieth birthday. What changes is the paperwork: a wedding needs a family-facing timeline, a corporate event needs AV specs and branding approvals a marketing team can sign off, a private party needs neither. The crew, the run-of-show and the vendor supervision underneath are the same.' },
      { h: 'What Happens When Something Goes Wrong', p: 'Vendors run late, power fails, weather turns, guest counts move in the last week. The point of hiring management is that you are not the one making those calls. Our founder personally manages each event, with authority to decide on the spot, supported by the on-site team, a power and weather fallback agreed in advance, and every vendor contact held by us rather than by you.' },
      { h: 'Event Management Across Lahore', p: 'We manage events at hotels, marquees, banquet halls, farmhouses and private homes across Gulberg, DHA, Model Town, Johar Town, Bahria Town, Cantt and the Walled City, and at farmhouse venues along Raiwind and Bedian Road. Any venue our team has not worked before gets a site visit ahead of the date rather than on it.' },
    ],
    faqs: [
      { q: 'Can you manage an event I already planned myself?', a: 'Yes — we can step in purely for day-of management when the planning and vendor selection is already done.' },
      { q: 'Do you provide event management without full planning?', a: 'Yes, event management is available as a standalone service, separate from our full wedding or corporate planning packages.' },
      { q: 'Is Baraka Events a full event management company, or only day-of coordination?', a: 'Both. Baraka Events is a full-service event management company — planning, decor, vendor coordination and production for weddings, corporate events and private celebrations, from the first consultation onward. The day-of coordination described on this page is also available on its own, for events we did not plan from the start. If you want us to run your event end to end rather than just the final day, our Wedding Planning and Corporate Event Management pages cover that in full.' },
      { q: 'How do I choose between event management companies in Lahore?', a: 'Compare them on the same four points. Is the quote itemised, with the management fee as its own line, or a single package price? Who will physically be on site on the day, and can you meet that person before you sign? What is the backup plan for power and weather at your venue? And has the company run your type and size of event before, and can you speak to a recent client who did? Our guide to choosing an event planner in Lahore sets out the full checklist.' },
      { q: 'What is the difference between an event organizer, an event planner and an event management company?', a: 'The terms overlap. In practice the work splits into planning (venue, budget, vendors and schedule), management (on-site coordination and vendor supervision on the day) and decoration (design and installation). Baraka Events offers all three, and day-of management or decoration can be booked on its own, so what matters is which of the three you actually need.' },
      { q: 'What is included in day-of coordination?', a: 'A run-of-show, an on-site team, and direct vendor supervision from setup through breakdown — see the sections above for the full scope.' },
      { q: 'How much does event management cost in Lahore?', a: 'It is quoted against scope rather than sold as a fixed package, because supervising one evening at one venue is not the same job as a four-function week across three. You get the number as a separate line in your proposal before committing to anything.' },
      { q: 'Do you have an event management price list?', a: `No fixed price list, because management is quoted against scope: how many functions and venues, how many vendors we supervise and for how many hours. The one set of published per-person prices is our catering menu, from Rs. ${lowestPrice.toLocaleString('en-PK')} to Rs. ${highestPrice.toLocaleString('en-PK')} per person. Everything else, including our fee, is itemised in a written proposal for your date.` },
      { q: 'What is your contact number?', a: 'Call or WhatsApp +92 313 9999039. Send the date, the venue if you have one and an expected guest count, and we reply within one business day to arrange a free consultation.' },
      { q: 'How much notice do you need?', a: 'For day-of management alone, a few weeks is usually workable outside peak season. In peak wedding months availability depends on the date far more than on lead time, so it is worth asking early even if you are not ready to book.' },
      { q: 'How large is the on-site team?', a: 'It scales with the event. A small private dinner may need two people; a multi-venue wedding week needs a lead plus a coordinator per function. The number is stated in your proposal rather than decided on the day.' },
      { q: 'How do we book event management for our event?', a: 'Send us the date, the venue if you have one, the guest count and what is already arranged. We reply within one business day to arrange a free consultation, in person or by video, and then send a proposal with management as its own line, separate from planning and decor, before you commit to anything.' },
    ],
    relatedServices: ['wedding-planning', 'corporate-events', 'event-decoration'],
    relatedLinks: [
      { text: 'See recent productions', to: '/portfolio' },
      { text: 'Our corporate event checklist', to: '/blog/corporate-gala-lahore-checklist' },
      { text: 'What event planning in Lahore costs', to: '/blog/event-planning-cost-budget-lahore' },
      { text: 'How to choose the best event planner in Lahore', to: '/blog/top-event-planner-lahore-checklist-2026' },
    ],
  },
  {
    slug: 'event-decoration',
    tag: 'Design & Decor',
    title: 'Event Decoration & Design in Lahore',
    heading: 'Wedding Decorators & Event Decoration in Lahore',
    ctaSubject: 'event',
    seoTitle: 'Wedding Stage & Event Decoration in Lahore | Baraka Events',
    seoDescription:
      'Wedding decorators in Lahore for wedding stage decoration, backdrops, florals and lighting, planned as one visual system before a single flower is ordered.',
    image: '/media/gallery/wedding-13.webp',
    imageAlt: 'Lounge seating facing a stage of hanging chandeliers and greenery between red velvet drapes, décor by Baraka Events',
    intro:
      'Baraka Events works as wedding decorators and event designers in Lahore. Some clients want full planning; others already have a venue and vendors booked and just need the decor itself designed and installed properly. Our design studio builds the stage, floral and lighting concept as one visual system before a single flower is ordered.',
    included: [
      { h: 'Wedding Stage Decoration & Backdrop Design', p: 'Stage layouts and backdrops built around your venue\'s actual dimensions, not a generic catalogue setup.' },
      { h: 'Floral Arrangements & Installations', p: 'From table centerpieces to full floral walls, designed, sourced and staged as part of one concept so the finished room matches the plan.' },
      { h: 'Lighting Design', p: 'Lighting planned as part of the decor concept, not added afterward, so the room reads correctly in photos and in person.' },
      { h: '3D Concept Renders', p: 'A render of your stage and decor concept before the event, so changes happen on screen instead of on the day.' },
      { h: 'What Decor Costs and What Drives It', p: 'Decor pricing follows volume, not item count. Floral cost tracks how much flower is used rather than how many arrangements there are; stage cost tracks the size of the build and how much of it is custom; lighting is its own line because it scales with the rig and the power it draws. Seeing those three separately is what lets you trade a larger stage against a smaller floral spend instead of cutting everything evenly.' },
      { h: 'Halls, Outdoor Lawns and Heritage Venues', p: 'The same concept behaves differently in each. A hall gives you controlled light and fixed rigging points. A lawn gives you no ambient light after sunset and needs structure, power and a weather plan. A heritage courtyard gives you architecture worth lighting and real limits on what may be rigged to it. We survey the venue before quoting, so the design is built for the room you actually have.' },
      { h: 'Decor Styles We Design', p: 'The looks clients ask for most run from genda phool maximalism and truck-art brights to ivory monochrome, pastel minimal florals and deep Mughal jewel tones. Whatever the palette, every design is drawn, approved and priced before a single flower is ordered, so you choose from a drawing rather than a description.' },
      { h: 'Florals Planned Around Lahore\u2019s Heat', p: 'Fresh flowers are the least forgiving part of any decor plan: marigolds strung the night before are wilting by evening. We build the floral program around Lahore\u2019s heat, and anything time-sensitive is briefed to the florists at dawn on the day of the event.' },
      { h: 'Stage Architecture, Not Just Stage Decoration', p: 'Scalloped Mughal arches, mirrored backdrops, suspended floral clouds or a minimalist runway stage: we build the stage as a structure first and layer the decor onto it, so it photographs well from every guest angle, not only the one directly in front of it.' },
      { h: 'Decor for Birthdays and Private Celebrations', p: 'Decor is not only for weddings. Birthday and private-celebration decor tends to be balloon-led, because a garland or arch photographs well at close range and can be made in almost any palette. We keep the welcome sign, cake table and backdrop in one palette so the photographs hold together, and decor can be booked on its own for a home, rooftop or lawn party where the catering is already arranged.' },
      { h: 'Decor Across Every Wedding Function', p: 'Mehndi, nikkah, baraat and walima each have their own visual language, and a walima that looks like the mehndi reads as a missed opportunity rather than as consistency. We design them as a series: a shared palette and material set, deliberately different staging, so the week holds together without repeating itself.' },
    ],
    faqs: [
      { q: 'Can I hire you for decor only, without full event planning?', a: 'Yes, decoration is available as a standalone service if your venue and other vendors are already arranged.' },
      { q: 'Do you provide 3D design concepts before the event?', a: 'Yes, for stage and major decor elements we can produce a concept render in advance.' },
      { q: 'What events do you decorate?', a: 'Weddings and every individual wedding function, corporate events and private celebrations.' },
      { q: 'How much does event decoration cost in Lahore?', a: 'It scales with floral volume, stage size and the lighting rig rather than with guest count. We quote those as three separate lines so you can see where the money is going and trade between them.' },
      { q: 'How far in advance should decor be booked?', a: 'It depends on the type of event, your date and availability. Custom stage fabrication and large floral installations need longer, and peak wedding season compresses everything.' },
      { q: 'What should I ask a wedding decorator in Lahore before booking?', a: 'Ask for stage, floral and lighting to be quoted as separate lines, so you can see what each costs and trade one against another. Ask whether they will survey your venue before quoting, because rigging points, power and ambient light differ between a hall, a lawn and a heritage courtyard. If you are decorating more than one function, ask whether each is designed as part of a series or the same setup is repeated. We quote the three lines separately, survey the venue first and design the functions as a series.' },
    ],
    relatedServices: ['wedding-planning', 'walima-events', 'mehndi-events', 'event-management', 'corporate-events'],
    relatedLinks: [
      { text: 'See design concepts', to: '/gallery' },
      { text: 'Walima decor trends', to: '/blog/walima-decor-trends-2025' },
      { text: 'Outdoor wedding setup and the right month', to: '/blog/outdoor-garden-wedding-lahore-guide' },
    ],
  },
  {
    slug: 'corporate-events',
    tag: 'Corporate',
    title: 'Corporate Event Management in Lahore',
    heading: 'Corporate Event Planner & Management in Lahore',
    ctaSubject: 'corporate event',
    seoTitle: 'Corporate Event Management Company in Lahore | Baraka Events',
    seoDescription:
      'Corporate event planner and management company in Lahore for product launches, conferences, annual dinners and AGMs, with itemised proposals.',
    image: '/media/gallery/corporate-3.webp',
    imageAlt: 'Ballroom conference set-up with a lighting truss, LED stage screen, red carpet aisle and round tables in Lahore',
    intro:
      'Baraka Events plans and manages corporate events in Lahore: product launches, conferences, annual dinners, AGMs, board dinners and client evenings. Read how a corporate event is scoped, what drives the cost and what to ask any provider before you hire one.',
    included: [
      { h: 'Product Launches', p: 'A launch is built backwards from the reveal moment. The brief should settle what is being unveiled and who must see it first (guests, press or a live stream), how the stage and screens support that moment, who approves the branding and the cue sheet, and how much lead time stage fabrication needs.' },
      { h: 'Conferences & Summits', p: 'A conference is planned from the delegate list outward. The brief should settle the room format (theatre, classroom or cabaret) against the headcount, how delegates register and are badged, how sessions and breaks are timed, how speakers are handed over, and what the screens and microphones must support, including any remote speaker or recording. Prayer and meal breaks belong in the agenda from the first draft. The same questions apply to seminars and to dealer or sales conferences.' },
      { h: 'Annual Dinners & Award Nights', p: 'A company dinner is built around its running order: arrival and seating, welcome and dinner service, the awards or recognition segment, entertainment and close. Agree the order, the speaker list and the award categories with the host before the date, seat nominees within easy reach of the stage, and write prayer times and the dinner service window into the schedule from the start. Check the date against Ramadan, Eid and public-holiday calendars, which affect attendance and venue availability.' },
      { h: 'Board Dinners, Client Evenings & Leadership Offsites', p: 'These are built around a short guest list and one clear purpose. The decisions that matter are the room (a private room, a hotel hall or a styled space), the seating plan, a realistic running order for speeches and service, and how catering, decor and lighting are coordinated around it. They depend less on stage production and more on discretion and the pace of service.' },
      { h: 'AGMs & Shareholder Meetings', p: 'A shareholder meeting is a formal meeting first and an event second, so planning starts from the attendance list: registration and seating by attendee type, microphones for questions, presentation screens and, where the company offers remote participation, the AV for a hybrid link, in a hall whose layout suits a formal agenda. Notice periods, quorum and filings stay with your company secretary or share registrar.' },
      { h: 'From Brief to Close-Out', p: 'A corporate event usually moves through the same stages. First the brief: the objective, the audience and who has the final say. Then the date, the venue and a headcount range, which fix the budget lines that scale with the room. Next a written proposal and budget sign-off, followed by branding and content approvals up to a locked cut-off. In the last week come the technical rehearsal at the venue and the minute-by-minute run of show, then the event itself, and afterwards a close-out: final invoices, vendor settlements and any content or photographs the client needs.' },
      { h: 'Branding, Approvals and Sign-Off', p: 'Corporate work lives or dies on approvals. Stage graphics, backdrop artwork, name boards and screen content should go through a documented review with your marketing team ahead of the date, with a locked cut-off after which nothing changes. Agreeing that cut-off at the start is the single most useful thing a client can do for their own event.' },
      { h: 'AV, Power and Technical Rehearsal', p: 'Anything with a microphone and a screen should get a full technical rehearsal at the venue, ideally the day before and in any case before doors open, not a soundcheck while guests arrive. That means testing audio levels, content playback, presenter laptops and the handover between speakers. Ask any provider for the power plan for your venue in writing: how the load is sized, what the backup path is if a generator fails, and who tests it before doors, so a fault is an inconvenience rather than the end of the event.' },
      { h: 'Guest, Media and Executive Hospitality', p: 'A corporate guest list needs registration desks, seating manifests, VIP arrival routes, media handling and a green room for senior guests. Where press are attending, agree arrival timing and photograph slots in advance so leadership are where they need to be without being chased across the room.' },
      { h: 'What a Corporate Event Costs in Lahore', p: 'Corporate budgets split cleanly in two. Venue and catering scale with headcount; stage, AV, lighting and branding scale with the room and the specification, not the guest list. We quote those halves separately so finance can see which one moves when the headcount changes, and so nobody pays concert-grade production for a sixty-person dealer briefing. Two more lines belong in every corporate budget: a contingency held back for late changes, and the planning fee, shown on its own. When you compare venue quotes, ask what each excludes, such as service charges, overtime and outside-equipment fees, and whether the venue requires its own caterer or AV supplier.' },
      { h: 'What We Need From You to Quote', p: 'The date or a date range, the venue if it is fixed, an expected headcount range, what the event has to achieve, who signs off on branding and approvals, your purchase-order or invoicing requirements, and a budget range if you have one. With those we can send an itemised proposal.' },
    ],
    faqs: [
      { q: 'What size of corporate events do you handle in Lahore?', a: 'Send the expected headcount range and the venue, or your shortlist of venues. We will say whether the format suits that number and what changes at the small end (a private room, a simpler stage) and at the large end (a bigger hall, more screens, more suppliers).' },
      { q: 'Do you plan seminars and conferences in Lahore?', a: 'Yes. A conference or seminar is planned from the delegate list outward: registration, seating, the session running order and the AV it needs, with stage, sound and screens itemised in the proposal. Dealer and sales conferences follow the same approach.' },
      { q: 'How should AV and technical production appear in a corporate proposal?', a: 'Staging, sound, lighting and screens should appear as separate lines, with the supplier for each named, so you can see who is responsible for what and what is included. If you or the venue already have a preferred AV supplier, tell us at the start so the proposal states clearly who supplies what.' },
      { q: 'What does a hybrid or live-broadcast corporate event need?', a: 'A hybrid or live-broadcast event adds a second audience, so the brief needs the streaming platform, camera positions, audio feed and presenter schedule agreed up front. Tell us the format and the proposal will state who is responsible for each part, including any specialist streaming supplier.' },
      { q: 'Do you work with corporate procurement and issue formal quotations?', a: 'Proposals are itemised so finance can review each line. Tell us your purchase-order and invoicing requirements at the start, such as PO number, invoice format and payment terms, and the proposal will confirm whether we can meet them.' },
      { q: 'How much does a corporate event planner in Lahore cost?', a: 'It depends on scope, not a fixed rate. We quote the event itself and show our fee as its own line, so finance can see what is planning and what is production; the headcount-driven and specification-driven costs are quoted separately, as set out above. What moves a quote most is the headcount range, the venue and its load-in constraints, the stage, AV and LED specification, branding fabrication, lead time and any travel.' },
      { q: 'Can you run an event outside Lahore?', a: 'Tell us the city, the dates and the venue and we will say whether we can take it on. Travel and accommodation for any team we send appear as their own line in the proposal rather than being absorbed into production cost.' },
      { q: 'What should we ask before hiring a corporate event management company in Lahore?', a: 'Ask who supplies the AV and technical crew and who is on site to run the rehearsal, how branding and approvals are signed off and when the cut-off falls, whether they can work to a purchase order with an itemised quotation, and what the power backup plan is for your venue. Then ask to see photographs of comparable work and how their proposal handled a similar brief.' },
      { q: 'How far in advance should a corporate event be booked?', a: 'It depends on the type of event, your date and availability. In peak wedding months (October to March), and for larger events, venue availability depends on the date far more than on notice, so it is worth asking early. Launches with custom stage builds or heavy branding need longer again, because of fabrication and approval cycles.' },
    ],
    relatedServices: ['event-management', 'event-decoration'],
    relatedLinks: [
      { text: 'Our set food menus', to: '/#menu' },
      { text: 'Our corporate event checklist', to: '/blog/corporate-gala-lahore-checklist' },
      { text: 'How an event quote breaks down in Lahore', to: '/blog/event-planning-cost-budget-lahore' },
      { text: 'What a well-run corporate production looks like', to: '/blog/baraka-events-corporate-events-lahore' },
      { text: 'What to ask before hiring an event planner', to: '/blog/top-event-planner-lahore-checklist-2026' },
      { text: 'See event photographs', to: '/portfolio' },
    ],
    enquiry: {
      copy:
        'Send the type of event, the date or date range, the venue if it is fixed and an expected headcount range, and we can prepare an itemised proposal. Email, WhatsApp or call, whichever suits your team.',
      whatsappText:
        'Assalam-o-Alaikum, I found Baraka Events through your website and would like a quote for a corporate event.\n\nCompany:\nEvent type:\nDate or date range:\nVenue (if fixed):\nExpected headcount:',
      emailSubject: 'Corporate event enquiry',
      emailBody: [
        'Company:',
        'Your name and role:',
        'Best number to reach you:',
        'Event type (launch, conference, annual dinner, AGM, other):',
        'Date or date range:',
        'Venue (if fixed):',
        'Expected headcount range:',
        'What the event has to achieve:',
        'Who signs off on branding and approvals:',
        'Purchase-order / invoicing requirements:',
        'Budget range (optional):',
      ],
    },
  },
  {
    slug: 'nikkah-events',
    tag: 'Weddings',
    title: 'Nikkah Ceremony Planning in Lahore',
    heading: 'Nikkah Event Planner in Lahore',
    ctaSubject: 'nikkah',
    seoTitle: 'Nikkah Ceremony Planning in Lahore | Baraka Events',
    seoDescription:
      'Nikkah ceremony planning in Lahore: stage and seating design, guest logistics, and timing coordinated with the baraat arrival beforehand.',
    image: '/media/gallery/detail-4.webp',
    imageAlt: 'Floor seating with sage-green bolsters, pink satin cushions and a flower hoop arch under chandeliers in Lahore',
    intro:
      'The nikkah is the ceremony everything else in the week is built around. We design the stage and seating, manage family and guest logistics, and time the ceremony against the baraat\'s arrival so the day moves in the right order instead of running behind.',
    included: [
      { h: 'Nikkah Stage & Seating Design', p: 'A stage and seating layout suited to the ceremony\'s formality, sized correctly for your guest list.' },
      { h: 'Coordination with Baraat Arrival', p: 'The nikkah timed against the groom\'s arrival so the ceremony begins once everyone who needs to be present actually is. See our [baraat planning](/services/barat-events) page for the arrival side.' },
      { h: 'Guest & Family Logistics', p: 'Seating for both families and the witnesses the ceremony requires, planned in advance rather than sorted out at the door.' },
      { h: 'Photography-Ready Staging', p: 'Lighting and stage positioning that accounts for photography and video coverage of the signing itself.' },
      { h: 'What a Nikkah Actually Requires on the Day', p: 'Beyond the decor there is a short list that has to be right: the nikkah khwan booked and briefed on timing, the nikkah nama prepared, witnesses present and seated where they can be called quickly, and a signing table that is lit well enough to photograph without a flash in everyone eyes. We stage that table deliberately rather than borrowing a side table at the last minute, because it is the single most photographed thirty seconds of the function.' },
      { h: 'At Home, at a Mosque, or at a Venue', p: 'A home nikkah is intimate and the hardest to stage, because you are working around existing furniture, limited power and a room that was never meant to seat forty people. A mosque nikkah is simple to run and usually separates the ceremony from the celebration entirely. A venue nikkah gives you control over everything and costs the most. Each needs a different plan, and the choice usually follows the guest list more than the budget.' },
      { h: 'Timing a Nikkah Around Prayer', p: 'Nikkah timings in Lahore are frequently set around a prayer time, which fixes the start far more firmly than a wedding schedule usually allows. We build the run-of-show backwards from that fixed point, so the baraat arrival, the seating of both families and the ceremony itself land in the right order rather than compressing into the last ten minutes.' },
      { h: 'Where the Nikkah Sits in the Week', p: 'The nikkah is held either on the baraat night itself or a day or two earlier in a smaller ceremony, and the walima follows one to two days after the baraat. Setting every function’s date together, before booking any single venue, avoids the longer and more expensive gaps that come from fitting the rest around one fixed date. Our [wedding timeline guide](/blog/wedding-timeline-mehndi-to-walima) walks through the full week, and the [walima](/services/walima-events) page covers the function that closes it.' },
      { h: 'A Small Nikkah Is Its Own Brief', p: 'Smaller guest lists have made the small nikkah a deliberate choice for many families, and a small room shows everything: every centrepiece is seen up close and there is nowhere for a shortcut to hide. We design a small nikkah as its own brief rather than a scaled-down wedding function. Our guide to [intimate celebrations](/blog/micro-weddings-intimate-celebrations-pakistan) explains why.' },
      { h: 'What Nikkah Planning Costs', p: 'A nikkah is usually the smallest function of the week and the least expensive to stage, because the guest list is shorter and the decor register is deliberately restrained. The cost is driven by venue and catering more than by decor. Where it rises is when the nikkah shares a day and a venue with the walima, since the room then has to be reset between two very different looks.' },
    ],
    faqs: [
      { q: 'Do you plan the nikkah separately from the baraat?', a: 'We can, though the timing of one depends on the other, so it helps to plan them together — see our Baraat planning page as well.' },
      { q: 'How is the nikkah timed against the baraat?', a: 'We build the day\'s run-of-show around the groom\'s arrival first, so the nikkah starts once the baraat has reached the venue.' },
      { q: 'Can the nikkah and walima happen the same day?', a: 'Yes, that is a common format — the run-of-show simply accounts for both functions back to back.' },
      { q: 'Do you arrange the nikkah khwan?', a: 'We can, or we coordinate with the one your family has already chosen. Either way the timing is confirmed in advance and built into the run-of-show rather than left to the day.' },
      { q: 'How long does the ceremony itself take?', a: 'The ceremony is short, often under half an hour. What takes time is seating both families, gathering witnesses and the photography afterwards, which is why the schedule around it matters more than the ceremony length.' },
      { q: 'Can you plan a small, family-only nikkah?', a: 'Yes. We treat a small nikkah as its own brief, with the same attention to the signing table, the seating for both families and the lighting as a larger one.' },
      { q: 'How much does nikkah planning cost in Lahore?', a: 'Less than the other wedding functions in most cases, because the guest list is smaller and the decor is intentionally restrained. Venue and catering drive the number; we quote them as separate lines from the staging.' },
    ],
    relatedServices: ['barat-events', 'walima-events', 'engagement-events', 'wedding-planning'],
    relatedLinks: [
      { text: 'The perfect baraat: timing, dhol and the grand entrance', to: '/blog/perfect-baraat-guide' },
      { text: 'Wedding event timeline: mehndi to walima', to: '/blog/wedding-timeline-mehndi-to-walima' },
      { text: 'Rukhsati planning: timing, staging and what to expect', to: '/blog/rukhsati-ceremony-planning-lahore' },
      { text: 'See wedding decor in the gallery', to: '/gallery' },
    ],
  },
  {
    slug: 'mehndi-events',
    tag: 'Weddings',
    title: 'Mehndi Night Planning in Lahore',
    heading: 'Mehndi Event Planner & Decoration in Lahore',
    ctaSubject: 'mehndi',
    seoTitle: 'Mehndi Decoration & Event Planner in Lahore | Baraka Events',
    seoDescription:
      'Mehndi decoration and planning in Lahore: mehndi stage and floral design, dholki setup, colour palette and evening lighting for the first night of the week.',
    image: '/media/gallery/wedding-28.webp',
    imageAlt: 'Aisle of marigold and pink rose petals leading to a yellow-draped mehndi stage with a white sofa, Lahore',
    intro:
      'The mehndi is the first function of the week, and its colour palette usually sets the tone for everything that follows. We handle the floral staging, dholki setup and evening lighting, and brief florists early in the day so everything is fresh by the time guests arrive.',
    included: [
      { h: 'Mehndi Stage Decoration, Florals & Dholki Setup', p: 'Marigold, jasmine and seasonal florals staged for both the couple\'s seating and the dholki performance area.' },
      { h: 'Colour Palette & Thematic Styling', p: 'A palette chosen early, since it typically carries through into the rest of the week\'s design language.' },
      { h: 'Performance & Dholki Logistics', p: 'Seating and sound arranged around family performances rather than treated as an afterthought.' },
      { h: 'Evening Lighting Design', p: 'Lighting built for an evening function specifically, warmer and more layered than a daytime setup.' },
      { h: 'The Mehndi Decor Styles Lahore Keeps Asking For', p: 'Three directions cover most briefs. Traditional marigold and jasmine, heavy on orange and yellow, with low seating and dupatta canopies. Pastel and floral, which photographs softer and has dominated the last few seasons. And mirrorwork or sheesha-influenced staging, which is the most expensive of the three because the material cost and the labour are both higher. The palette you pick here usually constrains what the rest of the week can look like, so it is worth deciding first rather than last.' },
      { h: 'Seating for a Function Where Nobody Stays Seated', p: 'A mehndi is the one function where the seating plan is mostly decorative. Guests move constantly between the couple seating, the dance floor and the food, so the layout has to leave real circulation space rather than filling the room with chairs. We plan the couple seating and the performance area as the two fixed points and keep everything else deliberately loose.' },
      { h: 'Dholki, Performances and Sound', p: 'Family performances need a defined space, a sound setup that can handle both live dhol and recorded tracks, and a running order agreed before the evening rather than negotiated during it. The most common failure at a Lahori mehndi is performances overrunning until the food is served cold, which is a scheduling problem rather than an entertainment one.' },
      { h: 'Specific Looks Our Clients Ask For', p: 'Beyond the three broad directions above, the looks clients request most include genda phool maximalism, with ceilings of marigold strings that have to be strung the same morning; truck-art brights, balanced with clean white linens; ivory monochrome, where the lighting carries the whole night; and a Mughal courtyard, built for haveli venues. Our guide to [mehndi themes](/blog/mehndi-themes-lahore-loves) shows each one and what it demands to be done properly.' },
      { h: 'Finishing the Night on Time', p: 'A mehndi is the loosest night of the week, which is where run-of-show discipline slips first: one that runs ninety minutes long pushes every vendor call time behind it. At a hall or other hired venue it also has to finish by the venue’s closing time, so we fix the running order and a closing cue before the night. The [wedding timeline guide](/blog/wedding-timeline-mehndi-to-walima) shows where the mehndi falls in the week and how to work backwards from the closing time.' },
      { h: 'What Mehndi Decor Costs', p: 'Mehndi is usually the most floral-heavy function of the week, so cost tracks flower volume more than anything else. Marigold is comparatively inexpensive and used in bulk; imported and out-of-season blooms are not. Mirrorwork and custom-built seating raise the labour side. We quote florals, staging and lighting separately so you can push volume where it photographs and pull it back where it does not. Decor can also be [booked on its own](/services/event-decoration).' },
    ],
    faqs: [
      { q: 'How far ahead should mehndi decor be finalized?', a: 'We usually lock the palette and floral order two to three weeks out, since fresh flowers are sourced close to the date.' },
      { q: 'Do you coordinate dance and dholki performances?', a: 'We handle the staging, seating and sound for performances; choreography itself is typically arranged by the family.' },
      { q: 'Can mehndi and baraat happen on different days?', a: 'Yes, that is the most common format — see our full wedding timeline for how the week is usually sequenced.' },
      { q: 'How much does mehndi decoration cost in Lahore?', a: 'It scales with floral volume and how much of the staging is custom-built rather than with guest count. Marigold-heavy traditional setups sit at the lower end; mirrorwork and imported florals at the higher.' },
      { q: 'Is an outdoor mehndi a good idea in Lahore?', a: 'It is the nicest option in the right months and a difficult one in the wrong ones. Outdoors works well from roughly mid-October to late November and again in late February and March, though smog season (October to February, per the Punjab Environmental Protection Agency) is a reason to keep an indoor fallback. Peak summer and monsoon are not realistic without a covered fallback.' },
      { q: 'Should the mehndi and the walima look different?', a: 'Yes. The mehndi is the loosest, most colourful night and the walima the most formal, so they should read as two different evenings. We design the functions as a series, with a shared palette and material set but deliberately different staging.' },
      { q: 'How early should mehndi florals be booked?', a: 'It depends on the setup and your date. Specific or out-of-season flowers need longer because they are ordered in, and peak wedding season tightens supply across the whole city.' },
    ],
    relatedServices: ['barat-events', 'event-decoration', 'wedding-planning'],
    relatedLinks: [
      { text: 'Mehndi themes we’re designing this season', to: '/blog/mehndi-themes-lahore-loves' },
      { text: 'Wedding event timeline: mehndi to walima', to: '/blog/wedding-timeline-mehndi-to-walima' },
      { text: 'Outdoor weddings in Lahore: picking the right month and setup', to: '/blog/outdoor-garden-wedding-lahore-guide' },
      { text: 'See mehndi decor in the gallery', to: '/gallery' },
    ],
  },
  {
    slug: 'barat-events',
    tag: 'Weddings',
    title: 'Baraat Planning in Lahore',
    heading: 'Baraat (Barat) Event Planner in Lahore',
    ctaSubject: 'baraat',
    seoTitle: 'Baraat (Barat) Planner in Lahore | Baraka Events',
    seoDescription:
      'Baraat (barat) planner in Lahore for groom’s arrival timing, dhol and procession coordination, and guest parking logistics, so the entrance runs on schedule.',
    image: '/media/gallery/wedding-16.webp',
    imageAlt: 'Entrance aisle under hanging marigold and bead garlands with mirrored gold tables and yellow and white flowers',
    intro:
      'The baraat (also written barat) is the function most likely to run behind schedule if it isn’t planned properly — the groom’s route, the dhol formation and guest parking all have to be timed together. We coordinate the arrival so it becomes the entrance it is supposed to be, not a scramble at the gate.',
    included: [
      { h: 'Groom’s Arrival Timing & Route', p: 'A planned arrival time and route worked backward from when the nikkah or walima needs to begin.' },
      { h: 'Dhol & Procession Coordination', p: 'Dhol groups and the procession formation coordinated so the entrance reads as one sequence, not a crowd.' },
      { h: 'Guest & Parking Logistics', p: 'Parking and guest arrival planned separately from the baraat route, so the two don’t collide at the venue entrance.' },
      { h: 'Handoff into Nikkah or Walima Staging', p: 'A direct handoff from the baraat’s arrival into the next function’s run-of-show, without a dead gap in between. See [nikkah planning](/services/nikkah-events) and [walima planning](/services/walima-events) for the functions that follow.' },
      { h: 'Baraat Entry Styles and What Each One Needs', p: 'A car entry is the simplest and needs a clear drop point and a held route. A dhol-led walk-in is the most atmospheric and needs a corridor that guests are not already standing in. Horse or vintage-car entries need space to manoeuvre and a handler who has seen the venue. Cold pyro and sparkler entries need the venue permission confirmed in writing and clearance from any fabric or drape. Each is a different logistics problem dressed as the same thirty seconds of video.' },
      { h: 'The Milni and the Handover Between Families', p: 'The milni is where baraats most often lose fifteen minutes. It works when both families know in advance who is being introduced to whom and in what order, and when someone is holding that list on the day. We agree the pairs beforehand and keep the sequence moving, so the greeting stays warm rather than turning into a queue.' },
      { h: 'Traffic, Timing and the Lahore Reality', p: 'A baraat route through Lahore at evening peak is not the route it is at midday. We plan the departure time against real traffic on that corridor rather than against map estimates, and we keep a second route ready. The most common cause of a late baraat is not the family being slow; it is a route nobody drove in advance at the same hour.' },
      { h: 'The Arrival Window and the Convoy', p: 'The best arrival window is after golden hour and before dinner impatience sets in, which in winter Lahore is roughly 7:30 to 8:15 pm. We station a coordinator with the groom’s convoy from the family home onward, feeding live timing back to the venue so the dhol, the petals and the bride’s family line up to the minute. Our guide to [the perfect baraat](/blog/perfect-baraat-guide) covers timing, layering the dhol and protecting the entrance shot.' },
      { h: 'Working Back From the Venue’s Closing Time', p: 'A hall has a hard end to the night. The Punjab Marriage Functions Act 2016 requires whoever runs a public place hired for a marriage to ensure every ceremony there concludes by 10:00 pm, and notifications get revised, so confirm the closing time for your date with the venue in writing. If a baraat arrives at 8:00 pm and the hall closes at 10:00 pm, the nikkah, dinner, speeches and any same-night rukhsati all fit into two hours. The [wedding timeline guide](/blog/wedding-timeline-mehndi-to-walima) gives the sources, and the [rukhsati guide](/blog/rukhsati-ceremony-planning-lahore) covers the farewell that often closes the night.' },
      { h: 'What Baraat Planning Costs', p: 'The baraat is usually a smaller decor spend than mehndi or walima, because most of the budget goes into the entrance and the arrival rather than into a room. Where it rises is with a horse, vintage car, cold pyro or a large dhol group, each of which is a discrete line rather than part of a decor package.' },
    ],
    faqs: [
      { q: 'What time should a baraat typically arrive?', a: 'It depends on whether a nikkah or walima follows, but we generally plan the arrival with at least 30–45 minutes of buffer before the next function starts.' },
      { q: 'Do you coordinate the dhol group?', a: 'Yes, we brief and coordinate the dhol group’s timing and positioning as part of the procession plan.' },
      { q: 'How do you handle parking for a large baraat?', a: 'We plan guest parking and the baraat route as two separate flows so arriving guests aren’t stuck behind the procession.' },
      { q: 'Can the rukhsati be part of the baraat night?', a: 'Yes. Some families hold it at the end of the baraat night and others the next morning. We build it into the run-of-show with its own time slot, and coordinate the decorated car or doli and the family members who need to be there.' },
      { q: 'How much does baraat planning cost in Lahore?', a: 'It is generally lighter on decor than the other functions, with cost concentrated in the entrance. Horses, vintage cars, cold pyro and larger dhol groups are quoted individually rather than bundled.' },
      { q: 'Do we need permission for a sparkler or cold-pyro entry?', a: 'Yes, from the venue, and we confirm it in writing before it is planned in. It also has to be cleared of drape and any fabric staging, which is a decor decision as much as a safety one.' },
      { q: 'How long does the baraat entry actually take?', a: 'The entry itself is a few minutes. Realistically, from the baraat arriving at the venue to everyone being seated, allow thirty to forty-five minutes including the milni and photography.' },
    ],
    relatedServices: ['nikkah-events', 'mehndi-events', 'wedding-planning'],
    relatedLinks: [
      { text: 'The perfect baraat: timing, dhol and the grand entrance', to: '/blog/perfect-baraat-guide' },
      { text: 'Wedding event timeline: mehndi to walima', to: '/blog/wedding-timeline-mehndi-to-walima' },
      { text: 'Rukhsati planning: timing, staging and what to expect', to: '/blog/rukhsati-ceremony-planning-lahore' },
    ],
  },
  {
    slug: 'walima-events',
    tag: 'Weddings',
    title: 'Walima Reception Planning in Lahore',
    heading: 'Walima Planner & Decoration in Lahore',
    ctaSubject: 'walima',
    seoTitle: 'Walima Planner & Walima Decoration in Lahore | Baraka Events',
    seoDescription:
      'Walima planner and walima decoration in Lahore: formal stage and floral design, in-house catering and guest flow for the week’s most photographed function.',
    image: '/media/gallery/wedding-30.webp',
    imageAlt: 'Stage and checkerboard dance floor under hanging crystal chandeliers and pink flower garlands, with floor cushions',
    intro:
      'The walima is usually the largest guest list and the most photographed function of the week, and it closes the wedding rather than opening it. We plan a more formal register than the earlier functions — refined florals, curated lighting and a hosting standard suited to the biggest room of the week.',
    included: [
      { h: 'Reception Staging & Seating', p: 'Seating and stage layout planned for the largest guest count of the week, with clear sightlines to the couple\'s stage.' },
      { h: 'Formal Lighting & Floral Design', p: 'A more refined floral and lighting register than mehndi or baraat, suited to the walima\'s formality.' },
      { h: 'Catering From Our Own Kitchen', p: 'Food from [our own kitchen and catering team](/#menu), with meal service timed against the run-of-show so it doesn\'t compete with stage moments or speeches. Our [wedding catering guide](/blog/luxury-event-catering-menu-lahore) covers menus and live stations.' },
      { h: 'Guest Flow & Run-of-Show', p: 'Arrival, dinner and stage timing planned as one sequence for the evening\'s largest crowd.' },
      { h: 'Seating the Largest Guest List of the Week', p: 'The walima is where seating stops being decor and becomes logistics. Immediate family and elders need tables close to the stage, guests arriving late need somewhere obvious to go, and nobody should be seated behind a pillar or facing away from the couple. We build the table plan against the venue floor plan rather than a generic grid, and hold a small number of tables back for the arrivals nobody told you about.' },
      { h: 'Stage Setups: Sofa, Sweetheart or Elevated', p: 'A traditional sofa stage seats the couple with room for family photographs beside them. A sweetheart setup is more intimate and photographs tighter. An elevated stage is the right answer in a very large hall where guests at the back would otherwise see nothing. The choice is driven by guest count and sightlines more than by taste, and it is worth deciding before the floral concept rather than after.' },
      { h: 'Timing Dinner So It Does Not Compete With the Stage', p: 'The most common walima mistake is opening the buffet during the stage moments, which empties the front of the room in the middle of the photographs. Dinner service, stage entries, cake and speeches go into one sequence agreed with the caterer in advance, so the room is full when it needs to be.' },
      { h: 'Planned as Its Own Night', p: 'The walima is hosted by the groom’s family and is the function most often under-planned, because by then everyone is tired from the mehndi and baraat and tempted to treat it as a smaller repeat. It should read as a distinct night with its own guest list, decor identity and run-of-show. Our guide to [planning a walima reception](/blog/walima-reception-planning-guide) sets out the order we work in, from the guest list to the closing cue.' },
      { h: 'Pastel Minimal or Mughal Maximal', p: 'Two directions dominate walima decor in Lahore. Pastel minimal uses blush, champagne and sage, suspended floral clouds and candlelight at eye level. Mughal maximal uses deep emeralds and rubies, gold-leaf frames and layered scalloped arches, and suits a haveli or a high-ceilinged marquee. Whichever you choose, we spend disproportionate care on the entrance corridor, because guests form their impression of the night in the first thirty steps. See [walima decor trends](/blog/walima-decor-trends-2025) and our [decoration service](/services/event-decoration).' },
      { h: 'What a Walima Costs', p: 'Catering per head is the dominant line, and because the walima carries the largest guest list of the week it is usually the most expensive function overall. Decor sits second, and lighting matters more here than anywhere else because the room is large and it is the most photographed evening. Guest count is the number to negotiate first; everything else follows it.' },
    ],
    faqs: [
      { q: 'How is walima decor different from baraat or mehndi decor?', a: 'It’s typically more formal and refined — the mehndi and baraat lean more festive and colourful, while the walima is styled for the week’s most formal function.' },
      { q: 'How many guests can you plan for?', a: 'We plan around your guest list and the venue’s real capacity, so tell us your numbers and we will tell you what is possible.' },
      { q: 'Do you handle catering directly?', a: 'Yes. Baraka Events operates its own kitchen and catering team, and meal service is timed against the rest of the evening. If you already have a caterer, we can work with them instead.' },
      { q: 'How much does a walima cost in Lahore?', a: 'Catering per head dominates, so guest count moves the total more than any design decision. We quote catering, venue, decor and lighting as separate lines so you can see which one to adjust. For reference, our Food Menu 2026–27 packages run from Rs. 2,200 to Rs. 6,700 per person, excluding decor, DJ, diesel, heating and chilling, and the venue.' },
      { q: 'When does a walima at a hall have to finish?', a: 'At a hall or other public place hired for a marriage, the Punjab Marriage Functions Act 2016 requires every ceremony connected with it to conclude by 10:00 pm, and notifications get revised. We confirm the closing time for your date with the venue in writing and put clock times against dinner, the couple’s entrance, cake and the closing cue, so the evening ends on a cue rather than trailing off.' },
      { q: 'How early should a walima venue be booked?', a: 'It depends on the type of event, your date and availability. In peak season the largest halls and marquees are the first thing in the city to go, and the walima usually needs the biggest room of the week, so it is worth asking early.' },
    ],
    relatedServices: ['nikkah-events', 'event-decoration', 'wedding-planning', 'catering-services'],
    relatedLinks: [
      { text: 'Our set food menus', to: '/#menu' },
      { text: 'How to plan a walima reception in Lahore', to: '/blog/walima-reception-planning-guide' },
      { text: 'Walima decor trends', to: '/blog/walima-decor-trends-2025' },
      { text: 'Wedding event timeline: mehndi to walima', to: '/blog/wedding-timeline-mehndi-to-walima' },
      { text: 'Luxury wedding catering in Lahore: menus and live stations', to: '/blog/luxury-event-catering-menu-lahore' },
      { text: 'How to choose the perfect wedding venue in Lahore', to: '/blog/how-to-choose-wedding-venue-lahore-guide' },
    ],
  },
  {
    slug: 'engagement-events',
    tag: 'Private Celebrations',
    title: 'Engagement Event Planning in Lahore',
    ctaSubject: 'engagement',
    seoTitle: 'Engagement Event Planning in Lahore | Baraka Events',
    seoDescription:
      'Engagement event planning in Lahore, styled between a family gathering and full wedding formality, with decor that can set the tone for the wedding to follow.',
    image: '/media/gallery/wedding-22.webp',
    imageAlt: 'Small outdoor stage with a white tufted sofa, a white rose garland and a greenery arch hung with a bead curtain, in daylight',
    intro:
      'An engagement usually sits between a family gathering and the formality of a nikkah — smaller than a wedding function, but still a real event to stage properly. We plan the ring ceremony, guest flow and styling, often with an eye on the design language the wedding itself will carry later.',
    included: [
      { h: 'Ring Ceremony Staging', p: 'A stage and seating setup scaled to the guest list, without over- or under-building for the occasion.' },
      { h: 'Family-Scale Guest Coordination', p: 'Guest and seating logistics suited to a smaller, more intimate list than a wedding function.' },
      { h: 'Styling That Sets the Tone', p: 'A colour and floral direction that can carry forward into the wedding, if that’s something the couple wants.' },
      { h: 'Photography-Ready Decor', p: 'Backdrops and lighting built with the ring exchange and family photos specifically in mind.' },
      { h: 'An Engagement at Home or at a Venue', p: 'Home engagements are common in Lahore and work well up to roughly forty guests, provided there is somewhere to stage the ring exchange that is not the middle of a living room. Past that, a restaurant private room or a small hall is easier on everyone, mainly because of seating, parking and catering rather than because of decor. We survey the space either way before proposing a layout.' },
      { h: 'Keeping It Proportionate', p: 'The most common mistake at an engagement is scaling wedding decor down rather than designing for the size it actually is. A full floral wall in a room of thirty people looks like a wedding stage that lost its guests. Smaller functions want fewer, better elements: one considered backdrop, good lighting on faces, and table styling people see up close because they are sitting close.' },
      { h: 'Two Families, One Guest List', p: 'An engagement puts two guest lists in one room, so the list is the first thing to settle. We ask each side for a rough headcount range before choosing a space, because even a range is what a venue, caterer or decorator needs to quote properly. Seating then follows the same rule as the [nikkah](/services/nikkah-events): both families placed deliberately, with elders and close family near the ring exchange rather than sorted out at the door.' },
      { h: 'The Ring Exchange Cannot Be Repeated', p: 'Everything else at an engagement can be adjusted on the night; the ring exchange cannot. We fix its time in the run-of-show, tell the family and the photographer, and place it while everyone is still in the room rather than after the first guests start to leave.' },
      { h: 'Decor Only, or the Whole Evening', p: 'Some families have the venue and caterer settled and only want the staging done well. [Decoration can be booked on its own](/services/event-decoration), with stage, florals and lighting quoted as separate lines. At this scale every centrepiece is seen up close, which is why our guide to [intimate celebrations](/blog/micro-weddings-intimate-celebrations-pakistan) explains that a smaller event needs more design precision, not less.' },
      { h: 'What an Engagement Costs', p: 'Usually the smallest spend of any function we plan, because the guest list is short and the decor is deliberately restrained. Catering per head and the venue drive most of it. Where the cost rises is when families want the engagement to preview the wedding palette, which pulls in the same floral and staging suppliers at a smaller scale.' },
    ],
    faqs: [
      { q: 'How is an engagement different from a nikkah?', a: 'The engagement is a social celebration without the religious ceremony itself — it’s typically less formal and can be planned on a shorter timeline.' },
      { q: 'Can engagement decor carry a theme into the wedding?', a: 'Yes, we can carry a colour palette or design element from the engagement through to the wedding functions if that’s what you want.' },
      { q: 'What guest sizes do you plan for?', a: 'Engagements we plan range from close-family gatherings to larger events closer in scale to a wedding function.' },
      { q: 'How much does an engagement cost in Lahore?', a: 'It is normally the least expensive function we plan, with venue and catering carrying most of the number. Decor is quoted separately and can be kept deliberately small without the event looking underdressed.' },
      { q: 'Should the engagement be planned together with the wedding?', a: 'It helps if you want the engagement’s palette or florals to carry into the wedding, because the decision is made once instead of twice. If the engagement stands alone, it can be planned separately on its own, shorter timeline.' },
      { q: 'Can you plan an engagement at short notice?', a: 'Often yes. Engagements are smaller and less dependent on peak-season venue availability than wedding functions, so a few weeks is frequently workable outside the busiest months.' },
    ],
    relatedServices: ['wedding-planning', 'birthday-events', 'event-decoration'],
    relatedLinks: [
      { text: 'Read about intimate celebrations', to: '/blog/micro-weddings-intimate-celebrations-pakistan' },
      { text: 'Wedding event timeline: mehndi to walima', to: '/blog/wedding-timeline-mehndi-to-walima' },
      { text: 'Where a Lahore event budget goes, and where to save', to: '/blog/event-planning-cost-budget-lahore' },
      { text: 'See our portfolio', to: '/portfolio' },
    ],
  },
  {
    slug: 'birthday-events',
    tag: 'Private Celebrations',
    title: 'Birthday Party Planning in Lahore',
    heading: 'Birthday Event Planner in Lahore',
    ctaSubject: 'birthday',
    seoTitle: 'Birthday Event Planner in Lahore | Baraka Events',
    seoDescription:
      'Birthday event planner in Lahore, from themed children’s parties to milestone adult birthdays, with decor, entertainment and catering handled as one plan.',
    image: '/media/portfolio-3.webp',
    imageAlt: 'Family seated on cushioned sofas around a low table of tea and lanterns on a rooftop at dusk, with a mosque beyond',
    intro:
      'Baraka Events is a birthday event planner in Lahore. From a themed party for a child to a milestone fiftieth, we plan birthdays with the guest list and budget actually in mind, rather than scaling a wedding template down. Decor, entertainment and catering are handled as one coordinated plan regardless of the celebration’s size.',
    included: [
      { h: 'Themed Decor for Children’s Parties', p: 'A theme carried through decor, activities and cake, sized to the actual guest count rather than over-produced.' },
      { h: 'Milestone Birthday Production', p: 'A more formal register for milestone birthdays — 25th, 50th and beyond — closer in scale to a private celebration than a children’s party.' },
      { h: 'Entertainment & Catering Coordination', p: 'Entertainment and catering coordinated as part of the same run-of-show, not booked separately by the host.' },
      { h: 'Birthday Venue Selection in Lahore for Any Guest Size', p: 'Venue options matched to guest count and to whether children are among the guests, from a rooftop gathering to a farmhouse lawn or a full-scale hall booking.' },
      { h: 'Birthday Parties for Children', p: 'A children party is a timing problem more than a decor one. Attention spans set the running order: arrival and free play, one structured activity, food, cake, then out before it turns. We plan around a two to three hour window, keep the activity list shorter than parents expect, and make sure the cake moment happens while everyone is still in the room. Decor is built to be photographed and then survive being touched.' },
      { h: 'Milestone Birthdays and Surprise Parties', p: 'A fiftieth or a sixtieth is closer to a small wedding reception than to a children party, and is usually planned as a seated dinner with a stage moment. Surprise parties add one genuine constraint: the guest of honour cannot be part of the planning, so someone else has to own the guest list, the timing and the arrival choreography. We plan the arrival minute by minute, because it is the only part that cannot be repeated.' },
      { h: 'Birthday Decoration: What You Are Paying For', p: 'Balloon work, a backdrop, table styling, cake staging and lighting. Balloon installations are cheaper than florals and photograph well at close range, which is why they dominate birthday decor in Lahore. Cost scales with the size of the backdrop and how much of it is custom-printed rather than with guest count. A themed party with printed elements costs more than a colour-led one that uses stock materials well. Our [decoration service](/services/event-decoration) can be booked on its own for a home or rooftop party.' },
      { h: 'Questions to Ask Before You Book Anyone', p: 'Whoever you book, ask the same short list: the real seated capacity as opposed to the standing number, what hours the booking covers including setup and clear-out, what the quote includes and what is billed separately, what the plan is if an outdoor date is rained out, and who will be on site on the day. Those are the questions our [birthday planning guide](/blog/birthday-party-planning-lahore-guide) suggests putting to any planner, venue or decorator, including us.' },
      { h: 'A Running Order and One Contact', p: 'A good setup turns chaotic without a running order. Adult birthdays run longer than a children’s party but need the same spine: welcome, food, a toast or cake moment placed while everyone is still in the room, then music or conversation. We tell the family and the photographer when the cake moment is, because it cannot be repeated, and we name one person who is not the host as the contact for vendors, so the host is not signing for deliveries in the middle of their own party.' },
      { h: 'At Home, on a Rooftop, or at a Venue', p: 'Home birthdays are the most common and the most constrained by power and space. Rooftops photograph beautifully in the cooler months and need a weather fallback. A restaurant or hall removes the logistics entirely and costs more. For children parties the deciding factor is usually somewhere safe for them to run; for adults it is parking.' },
    ],
    faqs: [
      { q: 'Do you plan birthdays for both kids and adults?', a: 'Yes, from children’s themed parties to milestone adult birthdays.' },
      { q: 'Are you a party planner only for birthdays?', a: 'No. Alongside birthdays we plan anniversaries, aqeeqahs, family mehfils and other private celebrations in Lahore, at home, on a rooftop, in a garden or at a venue, sized to the actual guest list.' },
      { q: 'What is the minimum guest count you take on?', a: 'We plan intimate, family-scale birthdays as well as larger celebrations — there’s no fixed minimum.' },
      { q: 'Can decor be customized around a theme?', a: 'Yes, decor, cake and activities can all be built around a chosen theme.' },
      { q: 'How much does a birthday party cost in Lahore?', a: 'It varies widely with venue and whether decor is themed and custom-printed or colour-led using stock materials. Balloon-based setups sit well below floral ones. We quote decor, venue, catering and entertainment separately so a smaller budget can be pointed at the parts guests actually notice.' },
      { q: 'Can we book decoration only, without full planning?', a: 'Yes. Birthday decor is frequently booked on its own, especially for home and rooftop parties where the catering is already handled.' },
      { q: 'Do you plan birthdays at short notice?', a: 'Often yes. Birthdays are far less constrained by peak wedding season than wedding functions, so short timelines are usually workable, though custom-printed decor needs longer than balloon and floral work.' },
      { q: 'Is it cheaper to host a birthday at home?', a: 'The hire fee disappears, but power, extra seating, parking and clean-up do not. Home is cheaper when the guest list is small and the space is genuinely there, and much less so when you end up hiring in everything a venue would have provided.' },
      { q: 'Do you arrange entertainment for children parties?', a: 'Yes, and we keep the activity list deliberately short. One well-run structured activity holds a room of children better than three competing ones.' },
    ],
    relatedServices: ['engagement-events', 'event-decoration'],
    relatedLinks: [
      { text: 'Read about intimate celebrations', to: '/blog/micro-weddings-intimate-celebrations-pakistan' },
      { text: 'Anniversary parties, garden mehfils and rooftop dinners', to: '/blog/anniversary-celebration-ideas-lahore' },
      { text: 'Aqeeqah celebration planning in Lahore', to: '/blog/aqeeqah-celebration-planning-lahore' },
      { text: 'Birthday party planning in Lahore: home, rooftop or venue', to: '/blog/birthday-party-planning-lahore-guide' },
      { text: 'Browse real Lahore venues (independent guide)', to: '/venues' },
      { text: 'See our gallery', to: '/gallery' },
    ],
  },
  {
    slug: 'catering-services',
    tag: 'Catering',
    title: 'Event & Wedding Catering in Lahore',
    heading: 'Catering Services in Lahore',
    ctaSubject: 'catered event',
    seoTitle: 'Catering Services in Lahore | Baraka Events',
    seoDescription: `Wedding and event catering in Lahore from our own kitchen: eight set menus from Rs. ${lowestPrice.toLocaleString('en-PK')} to Rs. ${highestPrice.toLocaleString('en-PK')} per person, minimum ${minimumGuests} guests.`,
    image: '/media/gallery/detail-2.webp',
    imageAlt: 'Buffet line of gold-framed serving dishes with small flower arrangements on patterned table linen',
    intro: `Baraka Events provides catering services in Lahore from its own kitchen and catering team. Our Food Menu 2026–27 has eight set menus priced from Rs. ${lowestPrice.toLocaleString('en-PK')} to Rs. ${highestPrice.toLocaleString('en-PK')} per person, with a minimum of ${minimumGuests} guests, and each menu includes the buffet setup and waiters. Catering can be booked with our planning and decor or as part of a single function, and meal service is timed against the rest of the event.`,
    included: [
      { h: 'Eight Set Menus With Per-Person Prices', p: `Every package is a fixed menu with its price per person printed on it, from Rs. ${lowestPrice.toLocaleString('en-PK')} to Rs. ${highestPrice.toLocaleString('en-PK')}. You can [compare all eight menus dish by dish](/#menu) before you speak to us, so the first conversation starts from a real number rather than a guess.` },
      { h: 'What Each Menu Includes', p: 'The per-person price covers more than the food. Each package includes wall-to-wall carpet, round tables and banquet chairs, buffet stations, crockery and cutlery, waiters, lighting and a genset, with sofa seating for a quarter of the guests and head tables for 20.' },
      { h: 'What Is Quoted Separately', p: 'Decor, DJ, diesel, heating or chilling and the venue are not part of a menu price. We list them as their own lines in the proposal, so you can see exactly what the catering costs and what the rest of the function costs.' },
      { h: 'Wedding Catering for Every Function', p: 'The walima usually carries the largest guest list of the week, so catering per head is often its biggest single cost. The mehndi and baraat have their own pace. Because the food comes from our own kitchen, the menu and the service timing are planned with the run-of-show, so dinner does not open in the middle of the stage moments. Our [walima planning service](/services/walima-events) and [wedding catering guide](/blog/luxury-event-catering-menu-lahore) go further.' },
      { h: 'Corporate and Private Event Catering', p: 'The same kitchen caters corporate dinners and private celebrations. For corporate events, venue and catering scale with headcount, which is why we quote them separately from stage, AV and lighting. See [corporate event planning](/services/corporate-events) for how those budgets are built.' },
      { h: 'How Catering Fits the Budget', p: 'Catering per head is usually the line that moves a budget most, because it multiplies by the guest count. Confirming the guest count first and choosing the menu second keeps the total predictable. Our [guide to event planner charges in Lahore](/blog/event-planning-cost-budget-lahore) shows how catering sits next to venue, decor and the planning fee.' },
      { h: 'Already Have a Caterer?', p: 'If your family already has a caterer it trusts, we can work with them instead and coordinate their service timing with the rest of the event.' },
    ],
    faqs: [
      { q: 'How much does catering cost per person in Lahore?', a: `Our Food Menu 2026–27 packages run from Rs. ${lowestPrice.toLocaleString('en-PK')} to Rs. ${highestPrice.toLocaleString('en-PK')} per person. Each price includes the buffet setup and waiters, and excludes decor, DJ, diesel, heating and chilling, and the venue.` },
      { q: 'What is the minimum number of guests for catering?', a: `Each set menu has a minimum of ${minimumGuests} guests.` },
      { q: 'What is included in the per-person price?', a: 'Wall-to-wall carpet, round tables and banquet chairs, buffet stations, crockery and cutlery, waiters, lighting and a genset, with sofa seating for a quarter of the guests and head tables for 20.' },
      { q: 'Do you cook the food yourselves?', a: 'Yes. Baraka Events operates its own kitchen and catering team. If you already have a caterer, we can work with them instead.' },
      { q: 'Can we see the menus before booking?', a: 'Yes. All eight set menus, with every dish and the price per person, are on our homepage under Food Menus.' },
    ],
    relatedServices: ['walima-events', 'wedding-planning', 'corporate-events'],
    relatedLinks: [
      { text: 'Our set food menus', to: '/#menu' },
      { text: 'Luxury wedding catering in Lahore: menus and live stations', to: '/blog/luxury-event-catering-menu-lahore' },
      { text: 'Event planner charges in Lahore', to: '/blog/event-planning-cost-budget-lahore' },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** A service title without the city suffix, for menus and footers ("Wedding Planning"). */
export const shortServiceName = (title: string) => title.replace(/ (in|for) Lahore.*$/, '').replace(/ & Management$/, '');
