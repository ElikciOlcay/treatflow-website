import type { BlogArticle } from "../types";

const DATE = "2026-11-01";

export const posts: BlogArticle[] = [
  // ---------------------------------------------------------------------------
  // 1. Choose salon software
  // ---------------------------------------------------------------------------
  {
    topic: "choose-salon-software",
    lang: "en",
    slug: "how-to-choose-salon-software",
    title: "How to Choose Salon Software: A Practical Buyer's Guide for Beauty Businesses",
    metaTitle: "How to Choose Salon Software: Buyer's Guide 2026",
    description:
      "How to choose salon software for a beauty salon or aesthetic clinic: must-have features, pricing models, data ownership, GDPR and a 14-day test plan.",
    excerpt:
      "Booking, client records, consent forms, reminders: what salon software really needs to do, how pricing models differ, and how to test a system before you commit.",
    category: "Software",
    keywords: [
      "salon software",
      "beauty salon software",
      "best salon booking software",
      "aesthetic clinic software",
      "salon management system",
      "spa software",
      "salon software without commission",
    ],
    publishedAt: DATE,
    updatedAt: DATE,
    readMinutes: 8,
    answer:
      "Choose salon software by starting from your daily workflow, not from a feature list: you need a calendar that fits your staff and rooms, online booking under your own name, complete client records, digital consultation and consent forms, and automated reminders. Then compare the total monthly cost (including commissions and SMS), check who owns the client data and where it is hosted, and test the shortlist with real appointments for at least a week.",
    takeaways: [
      "Map your real workflow first: who books, who treats, which rooms and devices are involved, and what you document.",
      "Core features for most studios: calendar, online booking, client records, consultation and consent forms, reminders.",
      "Compare total cost of ownership, not the headline price: commissions, payment fees, SMS and add-ons change the picture.",
      "Make sure you own your client list and can export it, and that data is hosted in line with GDPR.",
      "Run a structured trial with real bookings and your team before migrating.",
    ],
    intro: [
      "Most salon owners start looking for software when something starts to hurt: the paper diary is full of crossings-out, clients message at 11 pm to ask for a slot, a consultation form goes missing just when you need it, or a no-show wipes out a two-hour treatment. The market is crowded, though, and almost every product claims to be the best salon software. Comparing them feature by feature quickly becomes overwhelming.",
      "This guide gives you a calmer way to decide. It works for beauty salons, aesthetic clinics, nail, lash and permanent makeup studios, laser studios, spas and massage practices. You will find a list of the features that genuinely matter, an overview of pricing models, questions to ask about data and compliance, and a step-by-step plan for testing a system before you move your whole business onto it.",
    ],
    sections: [
      {
        heading: "What should salon software actually do for you?",
        paragraphs: [
          "Good salon software removes repetitive admin and reduces errors. It should save you time at three moments: when a client books, when the client arrives and is treated, and after the visit when you want them to come back. If a system makes one of those moments slower than your current process, it is the wrong system, no matter how many features it lists.",
          "Before you look at any product, write down a typical day. Who answers booking requests? How many treatment rooms or devices do you have, and can two treatments run at the same time? Which forms do new clients fill in? What do you record after a treatment, such as products, device settings or photos? This short description becomes your yardstick for every demo.",
        ],
        callout:
          "Tip: ask a team member to write down every task they do on paper or in a separate app for one week. That list is the most honest requirements document you will ever have.",
      },
      {
        heading: "Which features are essential, and which are nice to have?",
        paragraphs: [
          "The table below is a starting point for most treatment-based studios. Adjust it to your services: a laser studio cares much more about documentation of parameters than a nail bar, while a busy hair and beauty salon may care most about calendar speed.",
        ],
        table: {
          headers: ["Feature", "Why it matters", "Priority"],
          rows: [
            ["Appointment calendar with staff and room columns", "Prevents double bookings of people, rooms and devices", "Essential"],
            ["Online booking under your own link", "Clients book 24/7 without phone tag; you keep the relationship", "Essential"],
            ["Client records with history, notes and photos", "Every visit and preference in one place for the whole team", "Essential"],
            ["Digital consultation and consent forms with e-signature", "Complete, legible forms before the appointment", "Essential for treatments with contraindications"],
            ["Automated reminders by email, SMS or WhatsApp", "Fewer forgotten appointments and fewer manual messages", "Essential"],
            ["Treatment documentation (parameters, products, photos)", "Traceability, consistent results, protection in disputes", "Essential for aesthetics, laser, PMU"],
            ["Vouchers and gift cards", "Extra revenue, especially around holidays", "Nice to have"],
            ["Studio website or booking page", "Useful if you have no website yet", "Nice to have"],
            ["Integrations (calendar sync, accounting, marketing)", "Less double entry", "Depends on your setup"],
          ],
        },
      },
      {
        heading: "How do salon software pricing models compare?",
        paragraphs: [
          "Headline prices are hard to compare because vendors earn money in very different ways. Some charge a fixed monthly fee, some charge per staff member, some are free to start but earn through payment processing, and marketplaces typically take a commission on new clients they send you. None of these models is automatically good or bad, but they lead to very different costs as you grow.",
          "Calculate a realistic monthly figure for your studio: subscription, number of users, SMS costs, payment fees and any commission on bookings. Then do the same calculation for a busy month in the future. A model that looks cheap today can become expensive once you have more bookings, while a fixed fee becomes relatively cheaper as you grow.",
        ],
        table: {
          headers: ["Model", "How you pay", "Watch out for"],
          rows: [
            ["Fixed monthly subscription", "Same fee every month, sometimes by plan level", "Which features are in which plan; SMS limits"],
            ["Per staff member", "Fee multiplied by the number of users or calendars", "Costs that grow with every hire, including part-timers"],
            ["Free with payment processing", "No or low subscription; fees on card payments", "Payment fees and paid extras over a full year"],
            ["Marketplace with commission", "Percentage of bookings from new clients", "Who owns the client relationship and contact data"],
          ],
        },
        callout:
          "Treatflow, for example, uses fixed plans: Basic at €39/month and Booking (with calendar, online booking and SMS/email automation) at €59/month, with no commission on bookings. Whatever you choose, compare annual totals, not monthly teasers.",
      },
      {
        heading: "Who owns your client data, and where is it stored?",
        paragraphs: [
          "Your client list is one of the most valuable assets of your business. Ask every vendor directly: can I export all client data, including history and forms, in a usable format? What happens to the data if I cancel? Are my clients shown competitors' offers inside a marketplace app?",
          "If you work in the EU or the UK, you are responsible for how client data is processed under the GDPR (or UK GDPR). Your software provider acts as a processor on your behalf, so you need a data processing agreement. Ask where servers are located, whether data is encrypted in transit, how backups work and who can access health information from consultation forms. Hosting within the EU makes many of these questions easier to answer, especially for European studios.",
        ],
        bullets: [
          "Data export: full, in a standard format, at any time",
          "Data processing agreement (DPA) available without negotiation",
          "Server location and sub-processors listed transparently",
          "Role-based access so not every employee sees everything",
          "Clear process for deletion requests from clients",
        ],
      },
      {
        heading: "How do you test salon software before committing?",
        paragraphs: [
          "Most serious providers offer a free trial. Use it in a structured way rather than clicking around for half an hour. A good trial answers one question: would my team use this every day without complaining?",
        ],
        steps: [
          "Shortlist two or three systems that cover your essential features and fit your budget.",
          "Set up your real services, durations, prices, staff and rooms in each system.",
          "Book ten test appointments, including a multi-service booking and a reschedule.",
          "Send yourself a consultation form, fill it in on your phone and sign it.",
          "Book via the online booking page as if you were a client, on mobile, and time how long it takes.",
          "Check reminders: what does the client receive, and when?",
          "Ask one colleague to use the calendar for a full day and note every point of friction.",
          "Contact support with a real question and judge the speed and quality of the answer.",
          "Test the data export before you sign up for a paid plan.",
        ],
      },
      {
        heading: "What are the most common mistakes when choosing salon software?",
        paragraphs: [
          "The most expensive mistake is choosing on price alone and switching again a year later. Migrating client data, retraining staff and updating your booking link everywhere costs far more than the difference between two subscriptions.",
          "Other common mistakes are underestimating documentation needs (especially for laser, injectables, peels and PMU), ignoring the client's booking experience on a phone, and not involving the team. If the people who use the calendar all day are not convinced, they will quietly keep a paper diary alongside it.",
        ],
        bullets: [
          "Choosing a system built for hair salons when you mainly do treatments that need forms and documentation",
          "Paying for an enterprise system with features you will never use",
          "Accepting a booking flow that requires clients to download an app or create a marketplace account",
          "Not checking whether reminders by SMS or WhatsApp cost extra",
          "Skipping the data export test",
        ],
      },
      {
        heading: "Do you need different software for an aesthetic clinic or laser studio?",
        paragraphs: [
          "Medical-aesthetic and device-based treatments come with higher documentation demands. You will want structured treatment records (areas, device settings, products, batch numbers where relevant), before-and-after photos attached to the visit, and consent forms that the client signs before each relevant treatment. Some systems handle this well; general booking tools often do not.",
          "Ask the vendor to show you a complete visit: form sent before the appointment, signature, treatment notes, photos and follow-up. Software such as Treatflow combines these steps in one client record, including voice dictation for treatment notes, but the key point is that you see the full workflow in action rather than a list of features.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the best software for a beauty salon?",
        a: "There is no single best option for every salon. The best software is the one that fits your services, team size and budget, offers online booking under your own name, keeps complete client records and reminds clients automatically. Shortlist two or three systems and test them with real appointments.",
      },
      {
        q: "How much does salon software cost per month?",
        a: "Prices vary widely depending on the model. Fixed subscriptions for small studios often sit in the range of a few dozen euros or pounds per month, while per-user pricing and commissions can push costs much higher as you grow. Always calculate the annual total including SMS, payment fees and commissions.",
      },
      {
        q: "Is free salon software really free?",
        a: "Free plans usually earn money elsewhere, for example through card payment fees, paid add-ons or marketplace commissions on new clients. That can be fine for some businesses. Check what you would pay over a full year and who controls the client relationship.",
      },
      {
        q: "Can I switch salon software without losing my clients?",
        a: "Usually yes, if your current provider lets you export client data. Export clients, upcoming appointments and, if possible, history and forms, then import them into the new system. Plan the switch for a quieter week and update your booking link on your website and social profiles.",
      },
      {
        q: "Does salon software need to be GDPR compliant?",
        a: "If you serve clients in the EU or UK, you are responsible for GDPR-compliant processing, and your software provider must support you as a processor. Look for a data processing agreement, transparent hosting location, encryption, access controls and a way to handle deletion requests.",
      },
    ],
    related: [
      { pageKey: "beauty-salon-software", label: "Beauty salon software" },
      { pageKey: "features", label: "All features" },
      { pageKey: "pricing", label: "Pricing" },
      { pageKey: "software-comparison", label: "Salon software comparison" },
    ],
    sources: [
      { label: "General Data Protection Regulation (EU) 2016/679, EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Reduce no-shows
  // ---------------------------------------------------------------------------
  {
    topic: "reduce-no-shows",
    lang: "en",
    slug: "reduce-no-shows-beauty-salon",
    title: "How to Reduce No-Shows in Your Beauty Salon: 9 Methods That Work",
    metaTitle: "How to Reduce No-Shows in a Beauty Salon",
    description:
      "Practical ways to reduce no-shows and late cancellations in beauty salons and clinics: reminders, clear policies, deposits, waitlists and easy rescheduling.",
    excerpt:
      "Empty chairs cost money. These nine methods, from well-timed reminders to a fair cancellation policy, help you cut no-shows without upsetting loyal clients.",
    category: "Business",
    keywords: [
      "reduce no-shows salon",
      "salon no-show policy",
      "appointment reminders salon",
      "salon cancellation policy",
      "beauty salon no-shows",
      "SMS appointment reminders",
      "salon deposit policy",
    ],
    publishedAt: DATE,
    updatedAt: DATE,
    readMinutes: 8,
    answer:
      "The most effective way to reduce no-shows in a beauty salon is a combination of automated reminders (typically 24–48 hours before the appointment), an easy way for clients to cancel or reschedule, and a clear, fairly enforced cancellation policy. For long or high-value treatments, a deposit at booking adds commitment, and a waitlist helps you refill slots that still become free.",
    takeaways: [
      "Most no-shows are forgetfulness, not bad intent: reminders tackle the biggest share.",
      "Make cancelling easy. A client who cancels two days ahead is far better than one who simply does not appear.",
      "Write a short, friendly cancellation policy and show it at booking, in the confirmation and in the reminder.",
      "Use deposits selectively for long, expensive or first-time appointments.",
      "Track no-shows per client so you can respond to repeat cases individually.",
    ],
    intro: [
      "Every studio owner knows the feeling: the room is prepared, the products are out, and the client does not appear. In a salon where time is the product, a missed appointment cannot be sold again later. For a 90-minute facial, a lash full set or a laser package session, one no-show can wipe out the profit of a whole morning.",
      "The good news is that no-shows are not bad luck. In our experience with studios, most can be prevented with a handful of processes that run largely on autopilot once they are set up. This guide walks you through nine methods, from the basics every salon should have to more advanced options for busy clinics.",
    ],
    sections: [
      {
        heading: "Why do clients miss beauty appointments?",
        paragraphs: [
          "Understanding the cause helps you choose the right fix. The most common reasons are simple: the client forgot, booked too far in advance, had something come up and felt awkward calling, or never really committed because booking was effortless and cancelling was not.",
          "Each reason has a different remedy. Forgetfulness is solved by reminders. Awkwardness is solved by a one-click cancel or reschedule link. Low commitment is solved by clear policies and, where appropriate, deposits. Very long lead times are solved by a reminder sequence rather than a single message.",
        ],
        table: {
          headers: ["Reason", "What helps most"],
          rows: [
            ["Forgot the appointment", "Automated reminder 24–48 hours before"],
            ["Booked weeks or months ahead", "Confirmation plus an earlier reminder about a week before"],
            ["Something came up, did not want to call", "Self-service cancel and reschedule link"],
            ["Low commitment, booked on impulse", "Visible cancellation policy, deposit for long treatments"],
            ["Unsure about the treatment", "Pre-visit information and consultation form"],
          ],
        },
      },
      {
        heading: "How far in advance should you send appointment reminders?",
        paragraphs: [
          "For most salons, a reminder 24 to 48 hours before the appointment works best. It is close enough that the client remembers it, and early enough that you still have time to fill the slot if they cancel. For appointments booked more than two weeks ahead, add a second reminder around a week before.",
          "Choose the channel your clients actually read. Email is free and good for detailed information such as preparation instructions. SMS and WhatsApp are read far more quickly and suit short reminders. Many studios combine the two: a detailed confirmation by email and a short reminder by text message.",
        ],
        bullets: [
          "Include date, time, treatment, studio address and the name of the therapist",
          "Add a link to cancel or reschedule",
          "Mention preparation steps, for example no retinol before a peel or arriving without make-up",
          "Repeat the cancellation policy in one friendly sentence",
          "Keep it short enough to read on a lock screen",
        ],
      },
      {
        heading: "What should a salon cancellation policy include?",
        paragraphs: [
          "A good policy is short, fair and consistent. It states how much notice clients must give, what happens if they cancel late or do not show up, and how the studio handles exceptions. Clients accept policies far more easily when they see them before booking rather than for the first time on a bill.",
          "Common practice in beauty salons is a notice period of 24 or 48 hours. Some studios charge a percentage of the treatment price for late cancellations and the full price for no-shows; others prefer to keep a deposit. Whatever you choose, make sure it complies with consumer protection rules in your country and that terms are communicated clearly in advance.",
        ],
        callout:
          "Example wording: “We reserve your time just for you. Please cancel or reschedule at least 24 hours in advance. For later cancellations or missed appointments we charge 50% of the treatment price.” Adjust the numbers to your studio.",
      },
      {
        heading: "Should beauty salons take deposits?",
        paragraphs: [
          "Deposits are effective because they turn a casual booking into a commitment. They make most sense for long treatments, high-value services, first-time clients who have not built a track record with you, and peak times such as Saturdays or the weeks before holidays.",
          "Taking a deposit from every client can feel unfriendly to loyal regulars, so many studios use a tiered approach: no deposit for regular clients with a good record, a deposit for new clients and for appointments above a certain length or price. Explain how the deposit is used, typically credited against the treatment, and what happens when the client cancels in time.",
        ],
      },
      {
        heading: "Nine methods to reduce no-shows, step by step",
        paragraphs: [
          "You do not need to introduce everything at once. Start with the first four steps; they solve most of the problem. Add the others if no-shows remain an issue in specific services or time slots.",
        ],
        steps: [
          "Send an instant booking confirmation with all details and a calendar invite.",
          "Automate reminders 24–48 hours before, plus an earlier one for appointments booked far in advance.",
          "Offer a self-service link to cancel or reschedule, and set a cut-off time for it.",
          "Publish a short cancellation policy and show it at booking, in the confirmation and in the reminder.",
          "Ask for a deposit on long, high-value or first-time appointments.",
          "Keep a waitlist and notify waiting clients as soon as a slot opens.",
          "Collect consultation forms before the visit so clients engage with the appointment early.",
          "Record no-shows on the client profile and speak to repeat offenders personally.",
          "Review no-shows monthly by service, weekday and booking channel to spot patterns.",
        ],
      },
      {
        heading: "How do you deal with repeat no-shows without losing clients?",
        paragraphs: [
          "Treat a first no-show with goodwill. Send a friendly message saying you missed them and offering a new appointment. Most clients are embarrassed and appreciate the tone. If the same client misses again, it is reasonable to require a deposit or prepayment for future bookings, or to offer only short-notice slots.",
          "This only works if you can see a client's history at a glance. When no-shows and late cancellations are recorded on the client record, any team member can respond consistently instead of relying on memory.",
        ],
      },
      {
        heading: "Which tools help you automate all of this?",
        paragraphs: [
          "The methods above are much easier to sustain with booking software than with a paper diary. Look for automatic confirmations and reminders by email, SMS or WhatsApp, a booking page with cancel and reschedule links, notes on the client profile and a calendar that shows gaps at a glance.",
          "In Treatflow, for instance, reminders are sent automatically from the calendar and clients book through your own booking link. Whichever tool you use, check how reminders are timed, what they cost per message and whether you can customise the wording to match your studio's tone.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a normal no-show rate for a beauty salon?",
        a: "It varies a lot by service type, client base and whether reminders are used. Salons without any reminders often experience noticeably more missed appointments than those with automated reminders and a clear policy. The most useful benchmark is your own rate over time, measured monthly.",
      },
      {
        q: "Can I charge clients for a missed appointment?",
        a: "In many countries you can, provided the client agreed to the cancellation terms before booking and the fee is reasonable. Show the policy at booking and in the confirmation. Consumer protection rules differ between countries, so check local requirements if you are unsure.",
      },
      {
        q: "Are SMS or email reminders better for salons?",
        a: "SMS and WhatsApp messages are usually read faster, which makes them ideal for short reminders. Email is better for longer information such as preparation instructions and policies. Many salons use email for the confirmation and SMS for the reminder.",
      },
      {
        q: "What is the best time to send an appointment reminder?",
        a: "For most appointments, 24 to 48 hours before is a good balance between relevance and enough time to fill a cancelled slot. For bookings made weeks in advance, add an extra reminder about a week before.",
      },
      {
        q: "How do I fill last-minute cancellations?",
        a: "Keep a waitlist of clients who want an earlier slot and contact them as soon as something opens. Posting short-notice availability in your Instagram stories or sending a message to regular clients who like flexible appointments also works well.",
      },
    ],
    related: [
      { pageKey: "messaging", label: "Automated reminders" },
      { pageKey: "online-booking", label: "Online booking" },
      { pageKey: "appointment-calendar", label: "Appointment calendar" },
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Online booking
  // ---------------------------------------------------------------------------
  {
    topic: "online-booking-salon",
    lang: "en",
    slug: "online-booking-system-salon",
    title: "Online Booking for Salons: Benefits, Setup and Best Practices",
    metaTitle: "Online Booking System for Salons: Complete Guide",
    description:
      "Why beauty salons and clinics benefit from online booking, how to set it up step by step, and how to avoid commission traps and booking chaos. Practical guide.",
    excerpt:
      "Clients want to book at 10 pm, not call at 10 am. Here is how online booking works for salons, what to look out for, and how to set it up without losing control.",
    category: "Organisation",
    keywords: [
      "online booking system salon",
      "salon booking software",
      "online booking for beauty salons",
      "beauty salon booking app",
      "booking link Instagram",
      "salon booking without commission",
      "online appointment booking",
    ],
    publishedAt: DATE,
    updatedAt: DATE,
    readMinutes: 8,
    answer:
      "An online booking system lets clients see your real availability and book a treatment themselves, 24 hours a day, through a link on your website, Instagram or Google profile. For salons it means fewer phone calls and messages, fewer booking errors and more bookings outside opening hours. The key is to use your own booking link rather than relying only on a marketplace, and to set clear rules for buffers, lead times and cancellations.",
    takeaways: [
      "Many clients prefer to book outside opening hours, when you cannot answer the phone.",
      "Your own booking link keeps the client relationship and data with you; marketplaces may charge commission.",
      "Set buffers, minimum notice and booking windows so the calendar stays manageable.",
      "Place the booking link everywhere: website, Instagram bio, Google Business Profile, WhatsApp.",
      "Combine online booking with automatic confirmations, reminders and pre-visit forms.",
    ],
    intro: [
      "Think about how your clients book other services today. Restaurants, hairdressers, doctors and fitness classes can all be booked in a few taps on a phone. When a beauty salon can only be booked by phone during opening hours, or via Instagram messages that the owner answers between treatments, clients notice the difference. Some will wait; others will simply book somewhere else.",
      "Online booking is no longer a luxury for large salons. It is often the simplest way for a small studio to save time and fill the calendar. This guide explains the benefits, the difference between your own booking system and a marketplace, and how to set everything up so it supports your work rather than creating chaos.",
    ],
    sections: [
      {
        heading: "What are the benefits of online booking for a salon?",
        paragraphs: [
          "The most obvious benefit is time. Every booking that a client makes themselves is a phone call, voicemail or message thread you do not need to handle. For a solo therapist, that often means fewer interruptions during treatments. For larger teams, it relieves the front desk.",
          "The second benefit is availability. Many clients plan their appointments in the evening or at weekends. With online booking, those requests turn into confirmed appointments immediately rather than becoming a to-do list for the next morning.",
        ],
        bullets: [
          "Bookings 24/7, including evenings, weekends and holidays",
          "Fewer interruptions during treatments",
          "No misunderstandings about dates, times or services",
          "Automatic confirmations and reminders, which reduce no-shows",
          "Client details entered correctly by the client, ready for your records",
          "Better overview of which services and time slots are in demand",
        ],
      },
      {
        heading: "Own booking system or marketplace: what is the difference?",
        paragraphs: [
          "Marketplaces and booking apps list many salons side by side and can bring you new clients. In return, they often charge a commission on bookings from new clients, show your clients other studios and control the communication. That can be useful for visibility, especially when you are new, but it is risky as your only booking channel.",
          "Your own booking system works differently. You get a personal booking link or widget that lives on your website and social profiles. Clients book directly with you, the data belongs to your business, and you pay a fixed fee instead of a percentage. Many studios use both: a marketplace for discovery and their own link for regular clients.",
        ],
        table: {
          headers: ["", "Own booking link", "Marketplace"],
          rows: [
            ["Cost model", "Usually a fixed monthly fee", "Often commission on new-client bookings"],
            ["Client relationship", "Stays with your studio", "Shared with the platform"],
            ["Competitors visible", "No", "Often yes, in the same app"],
            ["Branding", "Your name and design", "Platform design"],
            ["Discovery of new clients", "Through your own marketing", "Built into the platform"],
          ],
        },
        callout:
          "Treatflow, for example, gives each studio a personal booking link without booking commission. It is not a marketplace, so clients book directly with you.",
      },
      {
        heading: "How do you set up online booking in your salon?",
        paragraphs: [
          "A clean setup takes a few hours and saves many more later. Work through the steps below before you share your booking link publicly.",
        ],
        steps: [
          "List your services with realistic durations, including preparation and clean-up time.",
          "Decide which services can be booked online and which need a consultation first.",
          "Set working hours for each staff member and assign rooms or devices where needed.",
          "Define buffers between treatments, the minimum notice period and how far ahead clients can book.",
          "Write short, clear service descriptions with price, duration and preparation notes.",
          "Configure confirmations and reminders, and add your cancellation policy.",
          "Link consultation or consent forms to the services that require them.",
          "Test the booking flow on your own phone, as a new client and as a returning client.",
          "Share the link on your website, Instagram bio, Google Business Profile and WhatsApp.",
        ],
      },
      {
        heading: "Which services should clients be able to book online?",
        paragraphs: [
          "Standard treatments with a predictable duration, such as manicures, lash infills, brows, facials and massages, are ideal for online booking. Services that need a consultation, a patch test or a medical assessment first are better offered as a bookable consultation slot rather than as the treatment itself.",
          "For new clients who request complex treatments such as permanent makeup, laser hair removal or advanced skin treatments, consider an online consultation appointment followed by a digital consultation form. This keeps the process smooth while ensuring you meet your professional and safety standards.",
        ],
      },
      {
        heading: "Where should you place your booking link?",
        paragraphs: [
          "Clients should never have to search for how to book. Put the link wherever people find you, and use the same link everywhere so your data stays in one place.",
        ],
        bullets: [
          "A clear “Book now” button on every page of your website",
          "Instagram and TikTok bio, plus a booking button on your profile where available",
          "Google Business Profile, as the booking or website link",
          "WhatsApp Business auto-reply and quick replies",
          "Email signature and printed QR code at reception",
          "Aftercare messages, so clients can rebook straight away",
        ],
      },
      {
        heading: "Will online booking make me lose control of my calendar?",
        paragraphs: [
          "This is the most common worry, and it is understandable. In practice, a well-configured system gives you more control, not less. You decide which services are visible, when they can be booked, how much buffer time is needed and how close to the appointment clients can still book or cancel.",
          "If you are unsure, start small. Open only part of your services or only certain days for online booking, observe for a few weeks and then expand. Many studios find that clients book more evenly across the week once they can see availability themselves.",
        ],
      },
      {
        heading: "How does online booking work with forms and reminders?",
        paragraphs: [
          "Online booking unfolds its full value when it is connected to the rest of your workflow. After booking, the client receives a confirmation. A few days before, they get a consultation form to fill in and sign on their phone. The day before, a reminder arrives with a link to reschedule if needed. When they arrive, everything is already on their client record.",
          "Look for software where booking, calendar, client records, forms and messaging live in one system. Every manual step you remove between these stages saves time and reduces mistakes.",
        ],
      },
    ],
    faq: [
      {
        q: "Do I need a website to offer online booking?",
        a: "No. A personal booking link works on its own and can be shared on Instagram, Google and WhatsApp. A website is still useful for visibility and trust, and some salon software can provide a simple studio website as well.",
      },
      {
        q: "Is online booking suitable for small or solo studios?",
        a: "Yes, solo therapists often benefit most because they cannot answer the phone during treatments. Online booking turns requests into confirmed appointments without interrupting your work.",
      },
      {
        q: "Does online booking cost commission?",
        a: "It depends on the provider. Marketplaces often charge commission on bookings from new clients, while dedicated salon software usually charges a fixed monthly fee for your own booking link. Check the pricing model before you commit.",
      },
      {
        q: "Will older clients still book by phone?",
        a: "Some will, and that is fine. Online booking does not replace the phone; it handles the many clients who prefer to book themselves. Your team can enter phone bookings into the same calendar so nothing is double-booked.",
      },
      {
        q: "How do I stop clients booking treatments they are not suitable for?",
        a: "Make complex treatments bookable only as a consultation, add clear service descriptions and send a consultation form before the appointment. That way you can review contraindications before the treatment takes place.",
      },
    ],
    related: [
      { pageKey: "online-booking", label: "Online booking" },
      { pageKey: "appointment-calendar", label: "Appointment calendar" },
      { pageKey: "studio-website", label: "Studio website" },
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. Digital consultation forms
  // ---------------------------------------------------------------------------
  {
    topic: "digital-consultation-forms",
    lang: "en",
    slug: "digital-consultation-forms-beauty-salon",
    title: "Digital Consultation Forms for Beauty Salons: What to Include and How to Go Paperless",
    metaTitle: "Digital Consultation & Consent Forms for Beauty Salons",
    description:
      "Digital consultation and consent forms for beauty salons: what to include, how e-signatures work on a tablet and how to switch from paper step by step.",
    excerpt:
      "Consultation and consent forms protect your clients and your studio. Learn what to ask, how digital forms with e-signature work, and how to switch from paper.",
    category: "Organisation",
    keywords: [
      "beauty consultation form",
      "client consultation form salon",
      "digital consent form",
      "salon intake form",
      "aesthetic consent form",
      "e-signature consent form",
      "client record card beauty",
    ],
    publishedAt: DATE,
    updatedAt: DATE,
    readMinutes: 8,
    answer:
      "A beauty consultation form records a client's relevant health history, skin condition, allergies, medication and expectations before a treatment, and a consent form confirms they understand the treatment and its risks. Digital forms are sent to the client before the appointment, filled in and signed on their phone, and saved directly to their client record, which makes them more complete, legible and easier to find than paper.",
    takeaways: [
      "Consultation (intake) forms and consent forms have different jobs; most treatments need both.",
      "Ask only what is relevant to the treatment, and update the form at regular intervals or when health changes.",
      "Digital forms sent before the visit save treatment time and reduce missing answers.",
      "Consultation forms contain health data, which needs extra protection under the GDPR.",
      "Store signed forms on the client record, linked to the treatment they relate to.",
    ],
    intro: [
      "Before you apply a chemical peel, start a laser course, tint lashes or perform permanent makeup, you need to know whether the treatment is safe for this particular client. Are they pregnant? Taking isotretinoin or blood thinners? Prone to keloid scarring? Allergic to a pigment or adhesive? The consultation form is where these answers live, and it is one of the most important documents in your studio.",
      "Many salons still use paper forms on a clipboard. They work, but they are often incomplete, hard to read, filled in under time pressure at reception and difficult to find a year later. This guide explains what a good consultation form contains, how digital forms and e-signatures work, and how to make the switch without disrupting your daily routine.",
    ],
    sections: [
      {
        heading: "What is the difference between a consultation form and a consent form?",
        paragraphs: [
          "A **consultation form** (also called an intake form, client record card or health questionnaire) collects information: medical history, medication, allergies, skin type, lifestyle factors and the client's goals. It helps you decide whether and how to perform a treatment.",
          "A **consent form** documents that the client has been informed about the treatment, its expected results, possible side effects, aftercare and alternatives, and that they agree to go ahead. It is usually specific to a treatment type, such as laser hair removal, microneedling, chemical peels or permanent makeup.",
          "Most treatment-based studios use both: a general consultation form for every new client, refreshed regularly, and a treatment-specific consent form before the first session of a particular service.",
        ],
      },
      {
        heading: "What should a beauty consultation form include?",
        paragraphs: [
          "Keep the form relevant to your services. A nail bar needs a shorter form than an aesthetic clinic. The checklist below covers what most beauty and aesthetic studios ask; tailor it to your treatments and to any guidance from your insurer or professional association.",
        ],
        bullets: [
          "Personal and contact details, date of birth and emergency contact where appropriate",
          "Current medication, including topical treatments such as retinoids or acne medication",
          "Allergies and sensitivities (products, latex, adhesives, pigments, fragrances)",
          "Relevant medical conditions, for example diabetes, epilepsy, autoimmune or circulatory conditions, skin diseases",
          "Pregnancy or breastfeeding",
          "Recent treatments, such as injectables, peels, laser or sun exposure and tanning",
          "History of cold sores, keloid scarring or hyperpigmentation",
          "Skin type and current concerns",
          "Client's goals and expectations",
          "Confirmation that the information is correct and a commitment to report changes",
          "Consent to data processing, plus separate optional consent for marketing and photos",
        ],
        callout:
          "Do not copy a long medical questionnaire you found online. Every question should help you make a treatment decision. Unnecessary questions mean more sensitive data to protect and more forms left half-finished.",
      },
      {
        heading: "What should a treatment consent form include?",
        paragraphs: [
          "A consent form should be written in plain language that the client can understand without a dictionary. Clients should have time to read it before the appointment rather than signing in a hurry at the treatment couch.",
        ],
        table: {
          headers: ["Section", "Content"],
          rows: [
            ["Treatment description", "What will be done, how many sessions are typically needed"],
            ["Expected results", "Realistic outcomes, without guarantees"],
            ["Risks and side effects", "Common and rare side effects relevant to the treatment"],
            ["Contraindications", "Reasons the treatment cannot or should not be performed"],
            ["Aftercare", "What the client must and must not do after the treatment"],
            ["Photos", "Separate, optional consent for before-and-after photos and any use beyond the record"],
            ["Signature", "Client's signature, date and, if used, practitioner's signature"],
          ],
        },
      },
      {
        heading: "Are digital consent forms with e-signatures valid?",
        paragraphs: [
          "In the EU, the eIDAS Regulation establishes that an electronic signature cannot be denied legal effect simply because it is electronic. In the UK, electronic signatures are also widely accepted. For everyday beauty consent forms, a simple electronic signature, such as a signature drawn on a phone combined with a timestamp and the completed form, is commonly used.",
          "What matters most in practice is that you can show what the client saw, what they answered, when they signed and that the document has not been altered afterwards. Good form software stores a fixed version of the signed form on the client record. If you perform medical or higher-risk treatments, check the requirements of your insurer, regulator or professional body.",
        ],
        callout:
          "This article is general information, not legal advice. Requirements for documentation and consent can differ by country and treatment type.",
      },
      {
        heading: "How do digital consultation forms work in practice?",
        paragraphs: [
          "The typical workflow is simple and saves time on both sides. Clients complete the form calmly at home, and you see the answers before they arrive.",
        ],
        steps: [
          "The client books an appointment online or by phone.",
          "The system automatically sends the relevant consultation and consent forms by email or text message a few days before.",
          "The client fills in the form on their phone and signs with a finger.",
          "The completed form is saved to the client record and linked to the appointment.",
          "You review the answers before the visit and follow up on anything unclear.",
          "At the appointment, you briefly confirm the key points and update anything that has changed.",
          "After the treatment, notes, settings and photos are added to the same record.",
        ],
      },
      {
        heading: "How do you switch from paper forms to digital?",
        paragraphs: [
          "You do not need to digitise years of paper overnight. Start using digital forms for all new clients and upcoming appointments, and ask regular clients to complete the digital version at their next visit. Paper forms you still need to keep can be stored securely until their retention period ends.",
          "Build your forms once, carefully: one general consultation form and one consent form per treatment type. Many software providers offer ready-made templates as a starting point; review them against your own treatments rather than using them unchanged. Treatflow, for example, offers form templates and sends forms automatically before the appointment.",
        ],
        bullets: [
          "Choose software that links forms to services, so the right form is sent automatically",
          "Use conditional questions to keep forms short",
          "Set a reminder for clients who have not completed the form",
          "Keep a tablet at reception for clients who could not fill it in at home",
          "Review your forms at least once a year",
        ],
      },
      {
        heading: "How do you keep consultation forms GDPR-compliant?",
        paragraphs: [
          "Answers about health, medication and pregnancy are special category data under the GDPR. You need a valid legal basis and condition for processing them, must limit access to the people who need it, and should store them securely. Paper forms in an unlocked drawer and photos of forms on a personal phone are among the most common weak points in salons.",
          "Digital forms help when the software stores data encrypted, on servers in the EU or another adequate location, with role-based access and a data processing agreement. Ask only what you need, explain why you collect it and how long you keep it, and delete or anonymise data when you no longer have a reason to keep it.",
        ],
      },
    ],
    faq: [
      {
        q: "Is a consultation form required for beauty treatments?",
        a: "Requirements differ by country and treatment, but for any treatment with possible contraindications a consultation form is considered professional good practice. Insurers and professional bodies often expect one, and it protects both client and practitioner if a reaction occurs.",
      },
      {
        q: "How often should clients update their consultation form?",
        a: "Ask clients to confirm or update their form at regular intervals, many studios do this every 6 to 12 months, and before any new type of treatment. Clients should also be asked at each visit whether anything has changed, such as new medication or pregnancy.",
      },
      {
        q: "Can clients sign consent forms on their phone?",
        a: "Yes. Digital form software lets clients read the form and sign with their finger on a phone or tablet. The signed version is stored with a timestamp on the client record.",
      },
      {
        q: "How long should I keep client consultation forms?",
        a: "The GDPR does not set a fixed period; you must keep data only as long as necessary for your purpose. Many studios align retention with limitation periods for claims and with guidance from their insurer or professional body. Define a period in your privacy policy and apply it consistently.",
      },
      {
        q: "Can I use a free consultation form template from the internet?",
        a: "A template is a useful starting point, but always adapt it to your treatments, your country and your insurer's requirements. Remove irrelevant questions and add treatment-specific contraindications and aftercare.",
      },
    ],
    related: [
      { pageKey: "forms", label: "Digital forms and consent" },
      { pageKey: "treatment-documentation", label: "Treatment documentation" },
      { pageKey: "client-records", label: "Client records" },
    ],
    sources: [
      { label: "eIDAS Regulation (EU) No 910/2014, EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2014/910/oj" },
      { label: "General Data Protection Regulation (EU) 2016/679, EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. Client retention
  // ---------------------------------------------------------------------------
  {
    topic: "client-retention",
    lang: "en",
    slug: "client-retention-beauty-salon",
    title: "Client Retention for Beauty Salons: 7 Strategies to Turn First Visits into Regulars",
    metaTitle: "Client Retention for Beauty Salons: 7 Strategies",
    description:
      "How beauty salons and clinics keep clients coming back: rebooking before they leave, follow-ups, client records, treatment plans, loyalty ideas and win-backs.",
    excerpt:
      "Winning a new client is hard work; keeping them is where profit lives. Seven practical retention strategies for beauty salons, clinics and studios.",
    category: "Client retention",
    keywords: [
      "client retention beauty salon",
      "salon client retention strategies",
      "how to get repeat clients salon",
      "salon rebooking rate",
      "beauty salon loyalty program",
      "salon customer loyalty",
      "win back lapsed clients",
    ],
    publishedAt: DATE,
    updatedAt: DATE,
    readMinutes: 8,
    answer:
      "Beauty salons retain clients by making the next visit the natural next step: rebooking before the client leaves, following up after the treatment, remembering personal details and preferences, and offering treatment plans rather than single appointments. Timely reminders when a treatment is due and a friendly win-back message for clients who have not returned complete the system.",
    takeaways: [
      "Rebooking at the end of the appointment is the single most effective retention habit.",
      "A follow-up message a day or two after the treatment builds trust and catches problems early.",
      "Detailed client records let every team member offer a personal experience.",
      "Treatment plans and courses give clients a reason to return on schedule.",
      "Track rebooking and return rates monthly so you know whether your efforts work.",
    ],
    intro: [
      "Most salon owners spend a lot of energy on attracting new clients: Instagram posts, offers, Google reviews. All of that matters. But the most profitable clients are usually the ones who return every four to six weeks for years, refer their friends and buy aftercare products along the way. A new client who never comes back after the first visit often costs more to win than they bring in.",
      "Client retention is not about discounts or complicated loyalty schemes. It is the result of many small, consistent habits. This guide describes seven strategies that work for beauty salons, aesthetic clinics and nail, lash, brow and PMU studios, and shows how to measure whether they are working.",
    ],
    sections: [
      {
        heading: "Why is client retention so important for beauty salons?",
        paragraphs: [
          "Retained clients are more predictable, need less acquisition spend and are more likely to try additional treatments. They already trust you, so conversations about new services, home care or courses are easier. They also form the backbone of your calendar, which makes planning staff and stock far simpler.",
          "Retention also protects your business from changes beyond your control, such as a new competitor opening nearby or an algorithm change that reduces your social media reach. A loyal client base is a buffer against all of that.",
        ],
      },
      {
        heading: "Strategy 1: How do you get clients to rebook before they leave?",
        paragraphs: [
          "Rebooking at the end of the visit is the most powerful retention habit, yet many studios leave it to chance. The trick is to recommend a specific interval based on the treatment rather than asking a vague question such as “Would you like to book again?”",
          "For example: “Your infills will look best if we see you in three weeks. Shall I reserve Thursday the 14th at the same time?” Clients appreciate the expert guidance, and the slot is secured before their week fills up. If they are unsure, send the booking link with the recommended date in the aftercare message.",
        ],
        table: {
          headers: ["Treatment", "Typical rebooking interval (guide)"],
          rows: [
            ["Lash infills", "2–4 weeks"],
            ["Gel or acrylic nails", "2–4 weeks"],
            ["Brow shaping and tint", "4–6 weeks"],
            ["Facials", "4–6 weeks"],
            ["Laser hair removal sessions", "Depending on area and protocol, often several weeks apart"],
            ["Permanent makeup touch-up", "As per your aftercare protocol"],
          ],
        },
        callout:
          "Intervals are typical guides only. Always follow the protocol for your products, devices and your client's individual needs.",
      },
      {
        heading: "Strategy 2: Why should you follow up after every treatment?",
        paragraphs: [
          "A short message one or two days after the appointment shows that you care about the result, not just the payment. Ask how the skin feels, remind the client of the most important aftercare steps and invite them to get in touch if anything seems unusual. For treatments such as peels, laser or PMU, this follow-up also helps you spot reactions early.",
          "Follow-ups are easy to forget on busy days, so automate them where you can. Most salon software can send a message a set number of days after a specific treatment. Keep the tone personal and sign with the therapist's name.",
        ],
      },
      {
        heading: "Strategy 3: How do client records improve retention?",
        paragraphs: [
          "Clients return to places where they feel recognised. Remembering that someone prefers a firmer massage, had a reaction to a particular product, is preparing for a wedding or always brings their own playlist makes a visit feel personal. Nobody can remember all of this for hundreds of clients, which is why good client records matter.",
          "Record preferences, products used, treatment settings, photos and relevant life events on the client profile. When a colleague covers a shift, the client still gets the same experience. Software such as Treatflow keeps visit history, notes and before-and-after photos together on one client record, but even a disciplined note system is better than relying on memory.",
        ],
      },
      {
        heading: "Strategy 4: Sell treatment plans, not single appointments",
        paragraphs: [
          "Many beauty results need several sessions: laser hair removal, skin rejuvenation, acne treatments, microneedling or lash lifts maintained over time. When you present a clear plan with the number of sessions, intervals and expected milestones, clients understand why returning matters.",
          "Write the plan down, share it with the client and book the next sessions in advance where possible. Review progress with photos at agreed points. This turns retention from a sales conversation into a shared goal.",
        ],
      },
      {
        heading: "Strategy 5: Remind clients when a treatment is due",
        paragraphs: [
          "Not every client rebooks on the spot. For them, a reminder when their treatment is typically due works well: “Hi Anna, it has been five weeks since your last facial. Would you like to book your next one?” Include your booking link so they can act immediately.",
          "Make sure you have consent to send such messages where required. Under the GDPR and related ePrivacy rules, service reminders and marketing messages are treated differently, so keep promotional content separate and respect opt-outs.",
        ],
      },
      {
        heading: "Strategy 6: Use vouchers and loyalty ideas wisely",
        paragraphs: [
          "Loyalty programmes do not need to be complicated. Many studios prefer small, personal gestures over points systems: a complimentary add-on after a certain number of visits, a birthday voucher or a thank-you for every referral. Gift vouchers are also a powerful way for loyal clients to bring friends and family to your studio.",
          "Avoid training clients to wait for discounts. Rewards should feel like appreciation, not like a permanent sale. Value-based rewards, such as an upgrade or extra treatment time, protect your prices better than percentage discounts.",
        ],
        bullets: [
          "Referral reward for both the existing and the new client",
          "Birthday message with a small gift or upgrade",
          "Gift vouchers promoted before holidays and Mother's Day",
          "Course packages with a clear benefit, booked in advance",
        ],
      },
      {
        heading: "Strategy 7: How do you win back clients who have not returned?",
        paragraphs: [
          "Every salon has clients who simply stopped coming. Some moved, some changed budget, some had a less-than-perfect experience and never said so. A friendly, personal message after a period of inactivity, often a few months depending on the treatment, brings a surprising number back.",
          "Ask openly whether everything was fine, mention something personal from their record if appropriate and invite them back. If someone tells you they were unhappy, thank them for the honesty and fix it. That feedback is valuable for the whole team.",
        ],
      },
      {
        heading: "How do you measure client retention in a salon?",
        paragraphs: [
          "You cannot improve what you do not measure. Track a few simple metrics every month rather than a complex dashboard you never look at.",
        ],
        steps: [
          "Rebooking rate: the share of appointments where the next visit was booked before the client left.",
          "Return rate of new clients: how many first-time clients come back within a set period, such as 90 days.",
          "Average visit interval per treatment compared with the recommended interval.",
          "Number of inactive clients, defined by your own threshold, and how many returned after a win-back message.",
          "Revenue share from returning clients compared with new clients.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a good client retention rate for a salon?",
        a: "There is no universal benchmark, as it depends heavily on treatment type, location and client base. Treatments with natural maintenance cycles, such as lashes and nails, tend to have higher return rates than occasional treatments. Measure your own rate monthly and aim for steady improvement.",
      },
      {
        q: "How can I get more repeat clients in my salon?",
        a: "Recommend and book the next appointment before the client leaves, follow up after the treatment and remind clients when their next visit is due. Personal touches based on good client records and clear treatment plans make returning the obvious choice.",
      },
      {
        q: "Do loyalty programmes work for beauty salons?",
        a: "They can, especially simple ones such as referral rewards, birthday gifts or value-based rewards after a number of visits. Avoid constant discounts, which can erode your prices and attract bargain hunters rather than loyal clients.",
      },
      {
        q: "When should I contact clients who have not come back?",
        a: "Choose a threshold based on the treatment's normal interval, for example when a client is several weeks past their usual rebooking time or has not visited for a few months. A short, personal message with an invitation to book usually works better than a generic discount.",
      },
      {
        q: "Can I send rebooking reminders under the GDPR?",
        a: "Service-related messages connected to an existing client relationship are generally treated differently from marketing, but rules on electronic marketing vary by country. Keep reminders factual, separate promotional content, record consent where required and always respect opt-outs.",
      },
    ],
    related: [
      { pageKey: "messaging", label: "Automated messages" },
      { pageKey: "client-records", label: "Client records" },
    ],
  },

  // ---------------------------------------------------------------------------
  // 6. GDPR for beauty salons
  // ---------------------------------------------------------------------------
  {
    topic: "gdpr-beauty-salon",
    lang: "en",
    slug: "gdpr-beauty-salon",
    title: "GDPR for Beauty Salons: A Practical Data Protection Checklist",
    metaTitle: "GDPR for Beauty Salons: Practical Checklist",
    description:
      "GDPR for beauty salons and clinics: client records, health data on consultation forms, photos, marketing consent, retention and software, explained simply.",
    excerpt:
      "Client records, consultation forms with health data, before-and-after photos: what the GDPR means for beauty salons and clinics, with a practical checklist.",
    category: "Compliance",
    keywords: [
      "GDPR beauty salon",
      "GDPR for salons",
      "salon data protection",
      "UK GDPR salon",
      "GDPR client records",
      "beauty salon privacy policy",
      "GDPR consent forms salon",
    ],
    publishedAt: DATE,
    updatedAt: DATE,
    readMinutes: 9,
    answer:
      "Under the GDPR, a beauty salon may process client data only for clear purposes, on a valid legal basis, and must protect it properly. Because consultation forms often contain health data, which is special category data, salons need extra care: limited access, secure storage, a clear privacy notice, separate consent for marketing and photos, defined retention periods and a data processing agreement with every software provider.",
    takeaways: [
      "The GDPR applies to every salon that processes client data in the EU, and the UK GDPR applies in the UK.",
      "Health information on consultation forms is special category data and needs stronger protection.",
      "Marketing messages and use of photos beyond the client record need separate, freely given consent.",
      "Your booking and records software is a processor: you need a data processing agreement.",
      "Define how long you keep data, who can access it and how you handle client requests.",
    ],
    intro: [
      "Beauty salons handle more personal data than many people realise. A typical client record includes name, phone number, email, date of birth, appointment history and payment information. Add consultation forms with medication, allergies and pregnancy status, plus before-and-after photos of faces and bodies, and it becomes clear why data protection matters in this industry.",
      "The General Data Protection Regulation (GDPR) can feel intimidating, but for a salon it mostly comes down to common sense and a few well-documented routines. This guide explains the key principles in plain language and ends with a practical checklist. It is written for salons in the EU and the UK, where the UK GDPR sets very similar requirements.",
    ],
    sections: [
      {
        heading: "Does the GDPR apply to small beauty salons?",
        paragraphs: [
          "Yes. The GDPR applies to any business that processes personal data of people in the EU, regardless of size, and the UK GDPR applies in the same way in the United Kingdom. A solo nail technician with a client list on her phone is processing personal data just as much as a clinic with ten practitioners.",
          "Some obligations scale with risk and size, but core principles such as transparency, security and purpose limitation apply to everyone. In the UK, most businesses that process personal data must also pay a data protection fee to the ICO unless an exemption applies; check the ICO's guidance for your situation.",
        ],
      },
      {
        heading: "Which client data does a salon process, and on what legal basis?",
        paragraphs: [
          "Each type of data needs a purpose and a legal basis. For most salon data, the basis is the contract with the client: you need their name and contact details to book and carry out a treatment. Some processing relies on legal obligations, such as keeping invoices for tax purposes, and some requires consent.",
        ],
        table: {
          headers: ["Data", "Typical purpose", "Typical legal basis (guide)"],
          rows: [
            ["Name, phone, email", "Booking, confirmations, reminders", "Contract"],
            ["Appointment and treatment history", "Delivering and documenting treatments", "Contract, legitimate interests"],
            ["Health data on consultation forms", "Checking suitability and safety of treatments", "Explicit consent or another Article 9 condition"],
            ["Invoices and payment records", "Accounting and tax", "Legal obligation"],
            ["Before-and-after photos in the record", "Documenting results", "Depends on use; often consent"],
            ["Photos on social media or website", "Marketing", "Explicit, separate consent"],
            ["Newsletter and promotional messages", "Marketing", "Consent (or soft opt-in where national law allows)"],
          ],
        },
        callout:
          "This table is a simplified orientation, not legal advice. The correct legal basis depends on your exact processing and national law. When in doubt, consult your data protection authority's guidance or a specialist.",
      },
      {
        heading: "How should salons handle health data from consultation forms?",
        paragraphs: [
          "Information about medication, allergies, skin diseases, pregnancy or medical conditions is health data, which belongs to the special categories of personal data under Article 9 of the GDPR. Processing it is only allowed under specific conditions, such as explicit consent, and it requires a higher level of protection.",
          "In practice: collect only what you need for the treatment decision, explain why you ask, restrict access to the practitioners who need it, and never leave forms visible at reception or stored as photos on personal phones. Digital forms stored in encrypted software with role-based access are usually safer than paper files in an open cabinet.",
        ],
        bullets: [
          "Ask only questions relevant to the treatments you offer",
          "Explain the purpose of the form in one or two sentences at the top",
          "Record explicit consent to process the health data where that is your legal basis",
          "Limit access to treating staff",
          "Never send completed forms by unencrypted email or messenger",
        ],
      },
      {
        heading: "Can you post client before-and-after photos?",
        paragraphs: [
          "Photos in which a client can be identified are personal data, and photos showing skin conditions or treatment results can also reveal health information. Taking photos for the client record and using them in marketing are two different purposes and should be treated separately.",
          "Before posting a photo on Instagram, your website or in an advert, get the client's explicit, specific and freely given consent, ideally in writing or as part of a digital form. Explain where the photo will appear and that they can withdraw consent at any time. If they withdraw, remove the photo from channels you control.",
        ],
      },
      {
        heading: "What do you need from your salon software provider?",
        paragraphs: [
          "When booking or client records software stores data on your behalf, the provider is a processor under Article 28 GDPR, and you need a data processing agreement (DPA) with them. Reputable providers make this available as standard.",
          "Also ask where data is hosted, whether it is encrypted in transit and at rest, how backups work, which sub-processors are used and how access is controlled. Hosting within the EU simplifies matters for EU salons, as it avoids many international transfer questions. Treatflow, for example, hosts data on EU servers in Frankfurt and the studio remains the owner of its client data.",
        ],
        bullets: [
          "Data processing agreement signed or accepted",
          "Server location and sub-processors documented",
          "Encryption (SSL/TLS) and regular backups",
          "User accounts per employee, with appropriate permissions",
          "Export and deletion functions for client requests",
        ],
      },
      {
        heading: "How long can a salon keep client data?",
        paragraphs: [
          "The GDPR does not set fixed retention periods. It requires you to keep personal data no longer than necessary for the purpose. Other laws do set periods, for example tax rules for invoices, and many studios also keep treatment records for a period linked to limitation periods for liability claims or to their insurer's guidance.",
          "Write down your retention periods for each type of data, mention them in your privacy notice and apply them. Inactive marketing contacts, for example, should not be kept forever. A yearly clean-up date in the calendar is a simple way to stay on track.",
        ],
      },
      {
        heading: "What rights do clients have, and how do you respond?",
        paragraphs: [
          "Clients can ask to see the data you hold about them, correct it, have it deleted in certain circumstances, receive it in a portable format and object to marketing. You generally have one month to respond. Deletion can be limited where you must keep data for legal reasons, such as invoices, but you should then restrict its use.",
          "Prepare a short internal process: who receives requests, how identity is verified, where the data is found and how the response is documented. Software that lets you export and delete client data easily makes this much simpler.",
        ],
      },
      {
        heading: "What should you do after a data breach?",
        paragraphs: [
          "A data breach can be as simple as a lost phone with client photos, a misdirected email containing a consultation form or a hacked email account. If a breach is likely to result in a risk to individuals, you must report it to your supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware of it. High-risk breaches must also be communicated to the affected clients.",
          "Keep an internal record of every breach, even minor ones you do not need to report, including what happened, the effects and what you did about it.",
        ],
      },
      {
        heading: "GDPR checklist for beauty salons",
        paragraphs: [
          "Use this checklist as a starting point and review it once a year or whenever you introduce new software, services or marketing channels.",
        ],
        steps: [
          "List the personal data you collect, why you collect it and where it is stored (record of processing activities).",
          "Publish a clear privacy notice on your website and booking page.",
          "Review consultation forms: only relevant questions, explicit consent for health data where required.",
          "Separate consent for marketing messages and for using photos beyond the client record.",
          "Sign a data processing agreement with every software provider that handles client data.",
          "Set up individual staff accounts and restrict access to health data.",
          "Secure devices with passwords or PINs, updates and remote wipe where possible; no client photos in personal camera rolls.",
          "Define retention periods and schedule a yearly clean-up.",
          "Prepare a simple process for client requests and data breaches.",
          "Brief your team on data protection at onboarding and once a year.",
        ],
      },
    ],
    faq: [
      {
        q: "Does a small beauty salon need to comply with the GDPR?",
        a: "Yes. The GDPR, and the UK GDPR in the United Kingdom, applies to all businesses that process personal data, including solo practitioners. Obligations scale with risk, but principles such as security, transparency and lawful processing apply to everyone.",
      },
      {
        q: "Is a consultation form with health questions allowed under the GDPR?",
        a: "Yes, but health data is special category data and needs a specific condition for processing, often explicit consent, plus strong protection. Ask only what is relevant to the treatment and limit access to the practitioners who need it.",
      },
      {
        q: "Do I need consent to send appointment reminders?",
        a: "Appointment reminders are usually part of providing the booked service and are generally treated differently from marketing. Promotional messages such as newsletters or special offers typically need consent or must meet national soft opt-in rules. Keep the two types of messages separate.",
      },
      {
        q: "Can I keep client data after they stop visiting?",
        a: "Only as long as you have a valid reason, such as legal retention obligations for invoices or a defined period for treatment records related to possible claims. Set retention periods, document them and delete or anonymise data when they expire.",
      },
      {
        q: "Do I need a data processing agreement with my booking software?",
        a: "Yes. When a software provider stores or processes client data on your behalf, Article 28 GDPR requires a data processing agreement. Most reputable providers offer one as standard.",
      },
      {
        q: "Is it GDPR compliant to store client data in the cloud?",
        a: "It can be, if the provider offers appropriate security, a data processing agreement and lawful hosting, ideally within the EU or a country with adequate protection. Check encryption, backups, access controls and the list of sub-processors.",
      },
    ],
    related: [
      { pageKey: "client-records", label: "Secure client records" },
      { pageKey: "forms", label: "Digital consent forms" },
      { pageKey: "treatment-documentation", label: "Treatment documentation" },
    ],
    sources: [
      { label: "General Data Protection Regulation (EU) 2016/679, EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
      { label: "Information Commissioner's Office (ICO): guidance for organisations", url: "https://ico.org.uk/for-organisations/" },
      { label: "European Data Protection Board (EDPB)", url: "https://www.edpb.europa.eu/" },
      { label: "GDPR.eu: guide to the GDPR", url: "https://gdpr.eu/" },
    ],
  },
  // ---------------------------------------------------------------------------
  // 7. Pricing beauty treatments
  // ---------------------------------------------------------------------------
  {
    topic: "pricing-beauty-treatments",
    lang: "en",
    slug: "how-to-price-beauty-treatments",
    title: "How to Price Beauty Treatments: A Step-by-Step Calculation for Salons and Clinics",
    metaTitle: "How to Price Beauty Treatments: Step-by-Step Guide",
    description:
      "How to price beauty treatments: work out your minimum hourly rate, add time, consumables and margin, check the market and build a price list clients trust.",
    excerpt:
      "Copying the salon down the road is not a pricing strategy. Here is a simple calculation for your minimum hourly rate, worked examples for four treatments and tips for a clear price list.",
    category: "Business",
    keywords: [
      "how to price beauty treatments",
      "beauty salon pricing",
      "salon price list",
      "how much to charge for facials",
      "salon pricing strategy",
      "aesthetic clinic pricing",
      "calculate hourly rate salon",
    ],
    publishedAt: "2026-11-03",
    updatedAt: "2026-11-03",
    readMinutes: 8,
    answer:
      "Price beauty treatments from your costs upwards, then check them against the market. First calculate your minimum hourly rate: monthly fixed costs plus the salary you need, divided by the hours you can realistically bill. Multiply that rate by the full time a treatment blocks (including preparation and cleaning), add consumables and a margin of around 10–20 %, and only then compare the result with local competitors and your positioning.",
    takeaways: [
      "Your minimum hourly rate = (fixed costs + your own salary) ÷ billable hours, and billable hours are usually far fewer than opening hours.",
      "Price the full time a treatment blocks a room and a therapist, not only the time the client is on the couch.",
      "Add consumables per treatment and a margin for reserves, repairs and growth.",
      "Competitor prices tell you what the market accepts, not what you need to earn.",
      "A clear, tiered price list with transparent online prices builds trust and makes upselling easier.",
    ],
    intro: [
      "Many salon owners set their prices once, when they open, by looking at what other studios in town charge. A few years later rent, products, energy and wages have gone up, the price list has barely moved, and the diary is full while the bank account is not. Being busy and being profitable are two different things.",
      "This guide shows you how to calculate prices that cover your costs and pay you properly, for any treatment-based business: beauty salons, aesthetic clinics, nail, lash and PMU studios, laser studios, spas and massage practices. The figures in the examples are illustrative; replace them with your own numbers and you will have a solid floor for every service on your menu.",
    ],
    sections: [
      {
        heading: "Why do so many salons undercharge?",
        paragraphs: [
          "The most common reason is that prices are copied, not calculated. You do not know the rent, the staff costs or the financing of the salon you are copying, so you are inheriting someone else's assumptions, and possibly their losses.",
          "The second reason is fear: fear of losing regulars, fear of looking expensive, fear of empty slots. In practice, clients who return because of the result and the experience rarely leave over a moderate, well-explained price. The clients who only come for the lowest price are the ones most likely to move on to the next offer anyway.",
          "The third reason is invisible time. A 60-minute facial does not take 60 minutes of your day once you add the consultation, preparing the room, cleaning, disinfecting and writing up the treatment notes. If that time is not in the price, you are working it for free.",
        ],
      },
      {
        heading: "How do you calculate your minimum hourly rate?",
        paragraphs: [
          "Your minimum hourly rate is the amount every billable hour has to bring in so that all costs are covered and you are paid a fair salary. Calculate it once a year and whenever a big cost changes, such as a new lease or a new device.",
        ],
        steps: [
          "Add up your monthly fixed costs: rent, utilities, insurance, software, marketing, accounting, training, equipment financing and everything else that is due whether clients come or not.",
          "Decide on the salary you need as the owner, including income tax and social contributions. If you employ staff, add their full employer cost too.",
          "Work out your billable hours: working days per month times working hours, minus time for admin, breaks, cleaning between clients, sickness and gaps in the diary. Deducting 20–30 % is realistic for most studios.",
          "Divide fixed costs plus salary by billable hours. That is your break-even hourly rate.",
          "Add a margin of around 10–20 % for reserves, repairs, quiet months and investment.",
        ],
        table: {
          headers: ["Item (example)", "Per month"],
          rows: [
            ["Rent", "€900"],
            ["Utilities", "€150"],
            ["Insurance", "€80"],
            ["Salon software", "€59"],
            ["Marketing", "€200"],
            ["Accountant", "€120"],
            ["Training", "€100"],
            ["Equipment financing", "€350"],
            ["Other", "€141"],
            ["**Fixed costs total**", "**€2,100**"],
            ["Owner salary incl. tax and contributions", "€3,500"],
            ["Billable hours (20 days × 8 h minus 25 %)", "120 h"],
            ["Break-even rate: €5,600 ÷ 120 h", "€46.67/h"],
            ["Target rate with 15 % margin", "≈ €54/h"],
          ],
        },
        callout:
          "Billable hours are the lever most people get wrong. If you plan with 160 hours but really treat clients for 110, every price on your list is roughly a third too low.",
      },
      {
        heading: "How do you turn the hourly rate into a treatment price?",
        paragraphs: [
          "For each service, take the total time it blocks the room and the therapist, multiply it by your target hourly rate and add the consumables you use per treatment, such as masks, ampoules, gel, lashes, adhesive, needles or disposable covers. Device costs are already covered if the financing is part of your fixed costs; do not count them twice.",
          "The result is your price floor. You can charge more, for example for experience, demand or a premium product line, but you should not regularly charge less.",
        ],
        table: {
          headers: ["Treatment", "Blocked time", "Time × €54", "Consumables", "Price floor"],
          rows: [
            ["Classic facial", "75 min", "€67.50", "€8", "≈ €76"],
            ["Gel manicure", "70 min", "€63.00", "€5", "≈ €68"],
            ["Lash extensions, full set", "130 min", "€117.00", "€12", "≈ €129"],
            ["Laser hair removal, underarms", "25 min", "€22.50", "€4", "≈ €27"],
          ],
        },
        bullets: [
          "Short device-based treatments often sit far above their time-based floor because of the investment, training and demand behind them. That is fine, as long as the floor is covered.",
          "Long treatments with low material costs, such as massages, are the ones most often underpriced. Check them first.",
        ],
      },
      {
        heading: "How much should competitor prices matter?",
        paragraphs: [
          "Look at five to ten studios that your ideal clients would realistically compare you with, not every salon in the city. Note the prices for your three or four key treatments and how each studio positions itself: budget, mid-range or premium.",
          "Then compare with your floor. If the market sits well above your floor, you have room to price for value. If the market sits below your floor, competing on price is a race you will lose; instead, sharpen what makes you different, such as specialisation, results, documentation, comfort or availability, and price accordingly.",
        ],
        bullets: [
          "Budget positioning needs volume and very lean processes.",
          "Mid-range positioning needs a consistent experience and good rebooking.",
          "Premium positioning needs visible expertise, careful consultation and an excellent client journey from booking to aftercare.",
        ],
      },
      {
        heading: "How do you build a price list clients understand?",
        paragraphs: [
          "A good price list helps clients decide quickly and makes the higher-value option feel natural. Keep it short, show durations next to prices and describe the result, not only the steps.",
        ],
        bullets: [
          "Offer two or three levels for core treatments, for example a 45-minute, a 75-minute and a 90-minute facial. Many clients choose the middle option when the differences are clear.",
          "Price add-ons separately (eye treatment, extra mask, paraffin, nail art) so clients can upgrade without you discounting the main service.",
          "Bundle course treatments, such as laser series or skin programmes, into packages with a clear number of sessions and a moderate saving.",
          "Decide whether consultations are free, charged or credited against the first treatment, and say so openly.",
          "Show final prices including VAT where it applies, and use 'from' prices only when the final price genuinely depends on the area or length.",
          "Publish the same prices everywhere: on the website, in the online booking page and in the studio.",
        ],
        callout:
          "In online booking, each service carries its own duration and price, so clients see what they book before they confirm. With Treatflow, the booking page sits under your own link and there is no commission on bookings, which keeps your cost per appointment predictable.",
      },
      {
        heading: "When and how should you raise your prices?",
        paragraphs: [
          "Review your calculation at least once a year and whenever a major cost changes. Small, regular increases are easier for clients to accept than a big jump after several years.",
        ],
        steps: [
          "Recalculate your hourly rate with current costs and compare every service with its floor.",
          "Announce new prices four to six weeks in advance by email, message and in the studio.",
          "Give a short, honest reason, such as higher product, energy or training costs, without apologising.",
          "Let existing bookings keep the old price so nobody feels caught out.",
          "Brief your team so everyone answers questions in the same calm way.",
        ],
      },
      {
        heading: "Which pricing mistakes cost salons the most money?",
        paragraphs: [
          "Most pricing problems come from a handful of habits that creep in over time. Check your price list against this list once a year.",
        ],
        bullets: [
          "Permanent discounts and 'introductory offers' that never end and train clients to wait for deals.",
          "Spontaneous personal discounts that are not recorded and quietly become the new normal.",
          "Ignoring preparation, cleaning and documentation time in treatment durations.",
          "Not charging for late cancellations and no-shows, so empty slots are carried entirely by you.",
          "Raising prices only after years, then by a large amount at once.",
          "Never checking which services actually earn money and which only fill the diary.",
        ],
      },
    ],
    faq: [
      {
        q: "How do I calculate the price of a beauty treatment?",
        a: "Calculate your hourly rate first: monthly fixed costs plus your salary, divided by realistic billable hours, plus a margin of 10–20 %. Multiply that rate by the total time the treatment blocks, including preparation and cleaning, and add the consumables you use. The result is your price floor.",
      },
      {
        q: "How much should I charge for a facial?",
        a: "There is no universal price, because rent, wages and positioning differ by location. With an example hourly rate of €54 and a 75-minute time block, a classic facial would need to cost at least around €76. Do the calculation with your own figures and then compare with salons your clients would realistically choose between.",
      },
      {
        q: "Should I just match my competitors' prices?",
        a: "Use competitor prices as a market check, not as your starting point. You do not know their costs or whether they are profitable. If your calculated floor is above the local market, work on your positioning instead of cutting prices below cost.",
      },
      {
        q: "Should beauty salons show prices online?",
        a: "Yes, in most cases. Transparent prices reduce enquiries, filter out clients who are not a good fit and make online booking easier. Where the price depends on the area or hair length, show a clear 'from' price and explain what affects the final amount.",
      },
      {
        q: "How often should a salon raise its prices?",
        a: "Review prices at least once a year and after big cost changes. Moderate annual adjustments, announced a few weeks in advance, are usually accepted far more easily than a large increase after several years.",
      },
    ],
    related: [
      { pageKey: "pricing", label: "Treatflow pricing" },
      { pageKey: "client-records", label: "Client records with full history" },
      { pageKey: "features", label: "All features" },
    ],
  },
  // ---------------------------------------------------------------------------
  // 8. Salon cancellation policy
  // ---------------------------------------------------------------------------
  {
    topic: "cancellation-policy-salon",
    lang: "en",
    slug: "salon-cancellation-policy",
    title: "Salon Cancellation Policy: Notice Periods, Fees and a Template That Clients Accept",
    metaTitle: "Salon Cancellation Policy: Fees, Notice & Template",
    description:
      "How to write a salon cancellation policy: fair notice periods, late cancellation and no-show fees, deposits, example wording and how to enforce it kindly.",
    excerpt:
      "A cancellation policy only protects your income if clients see it before they book and you apply it consistently. Notice periods, fee levels, a ready-to-use template and scripts for awkward conversations.",
    category: "Business",
    keywords: [
      "salon cancellation policy",
      "cancellation policy template salon",
      "no-show fee salon",
      "late cancellation fee",
      "beauty salon cancellation policy",
      "salon deposit policy",
      "spa cancellation policy",
    ],
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    readMinutes: 8,
    answer:
      "A good salon cancellation policy states a free cancellation window (usually 24 or 48 hours), a moderate fee for late cancellations (often 50 % of the treatment price) and a higher fee for no-shows (up to the full price). It is only enforceable and accepted by clients if it is shown before booking, confirmed in writing and applied consistently, with room for genuine emergencies.",
    takeaways: [
      "Clients must see and accept the policy before they book, not for the first time on an invoice.",
      "Scale notice periods and fees to the treatment: a 20-minute brow tint needs different rules from a 3-hour lash set.",
      "A fee should reflect your real loss, not punish the client; moderate, explainable fees hold up far better.",
      "Record every late cancellation and no-show on the client record so the whole team responds the same way.",
      "Reminders, easy rescheduling and a waitlist prevent more lost income than any fee ever recovers.",
    ],
    intro: [
      "A client who cancels two hours before a 90-minute facial leaves you with a slot you will almost never fill, a therapist you are paying anyway and, often, products already prepared. A few of these a month and the loss runs into hundreds. Yet many salon owners hesitate to charge anything, because they worry about losing loyal clients or looking unfriendly.",
      "The answer is not to choose between kindness and income. A clear, fair cancellation policy protects your diary and actually makes life easier for clients, because they know the rules in advance. This guide shows you what the policy should contain, how to set notice periods and fees, how deposits fit in, and how to enforce it without damaging relationships. It is practical guidance, not legal advice; if you are unsure about consumer rules where you operate, have your terms checked.",
    ],
    sections: [
      {
        heading: "Can a salon legally charge a cancellation fee?",
        paragraphs: [
          "In most countries, yes. When a client books a fixed appointment, they enter an agreement with you, and you reserve time that you cannot sell to anyone else. If they do not turn up, or cancel too late for you to rebook the slot, asking for compensation is generally legitimate.",
          "Two conditions matter almost everywhere. First, the client must have known the terms before booking: a fee that appears only after the fact is very hard to defend. Second, the fee must be reasonable. Consumer protection rules, such as the unfair terms provisions in the UK's Consumer Rights Act 2015 or the EU directive on unfair contract terms, can make a disproportionate charge unenforceable. A fee that reflects your actual loss, such as the time blocked and materials prepared, is much safer than a flat penalty.",
        ],
        callout:
          "Rules differ by country and sometimes by region. If you plan to charge high fees or keep large deposits, ask a local solicitor or your trade association to review your wording once.",
      },
      {
        heading: "What should a salon cancellation policy include?",
        paragraphs: [
          "A policy that clients understand in ten seconds is far more effective than a page of legal text. Cover these points, in plain language:",
        ],
        table: {
          headers: ["Element", "What to state", "Example"],
          rows: [
            ["Free cancellation window", "How much notice is needed to cancel or move without charge", "Up to 24 hours before"],
            ["Late cancellation fee", "What applies inside that window", "50 % of the treatment price"],
            ["No-show fee", "What applies if the client does not appear or cancel", "100 % of the treatment price"],
            ["Lateness", "When a late arrival shortens or cancels the treatment", "After 15 minutes the treatment is shortened or rebooked"],
            ["How to cancel", "The channel clients should use", "Via the link in your confirmation email or by phone"],
            ["Exceptions", "How you handle emergencies", "Illness or emergencies: we find a fair solution"],
            ["Deposits", "If you take one, when it is kept or credited", "Credited to the treatment, kept for no-shows"],
          ],
        },
        bullets: [
          "Use the word 'policy' or 'booking terms', not 'penalty'. Tone shapes how the same rule is received.",
          "Explain the why in one sentence: the time is reserved only for them.",
          "Keep the same wording everywhere: website, booking page, confirmation, reminder and studio.",
        ],
      },
      {
        heading: "Which notice period and fee are fair for each treatment?",
        paragraphs: [
          "There is no single correct number. The right rule depends on how long a treatment blocks your diary, how expensive it is and how likely you are to refill a slot at short notice. As a starting point, many studios use a tiered model:",
        ],
        table: {
          headers: ["Treatment type", "Free cancellation", "Late cancellation", "No-show"],
          rows: [
            ["Short services under 30 min (brows, tints, quick wax)", "12–24 hours", "Often no fee or a small flat fee", "50 %"],
            ["Standard treatments 45–90 min (facials, manicures, massage)", "24 hours", "50 %", "100 %"],
            ["Long or high-value appointments (lash sets, PMU, laser series, bridal)", "48 hours", "50–100 %", "100 % or deposit kept"],
            ["Group or event bookings", "72 hours or more", "Agreed individually", "Deposit kept"],
          ],
        },
        callout:
          "If a slot is rebooked after a late cancellation, consider waiving or reducing the fee. It is fairer, it builds goodwill and in many legal systems you may not keep compensation for a loss you did not actually suffer.",
      },
      {
        heading: "Should you take a deposit or charge a fee afterwards?",
        paragraphs: [
          "A fee charged after a no-show is only as good as your ability to collect it. Many clients pay without complaint, but some simply ignore the request, and chasing small amounts costs time and goodwill. A deposit taken at booking solves that problem and also filters out clients who book on impulse.",
          "Deposits do add friction, though, and loyal regulars can find them off-putting. A sensible middle ground is to require deposits only where the risk is highest:",
        ],
        bullets: [
          "New clients booking long or expensive treatments for the first time.",
          "Clients who have missed or cancelled late more than once.",
          "Treatments where you prepare or order materials in advance, such as PMU pigments or custom lash sets.",
          "Peak slots, such as Friday evenings or the weeks before holidays.",
        ],
      },
      {
        heading: "What does a good cancellation policy template look like?",
        paragraphs: [
          "Here is wording you can adapt. Replace the numbers with your own and keep the tone friendly but clear:",
          "**“We reserve your appointment time just for you. You can cancel or reschedule free of charge up to 24 hours before your appointment. For cancellations within 24 hours we charge 50 % of the treatment price; if you do not attend without letting us know, we charge the full price. If you arrive more than 15 minutes late, we may need to shorten your treatment. In a genuine emergency, please call us and we will find a fair solution together.”**",
          "For long treatments, add one line such as: “For appointments of two hours or more, the free cancellation window is 48 hours.” If you take deposits, state clearly that the deposit is credited against the treatment and when it is retained.",
        ],
      },
      {
        heading: "How do you make sure clients actually see and accept the policy?",
        paragraphs: [
          "Most disputes do not happen because a client disagrees with the fee, but because they say they never saw it. Build the policy into every step of the booking journey:",
        ],
        steps: [
          "Publish it on your website's booking or prices page and link to it from your online booking page.",
          "Mention it in the service descriptions of long or expensive treatments, where the stricter rules apply.",
          "Repeat the key sentence in the booking confirmation, together with date, time and how to cancel.",
          "Include it once more in the reminder email 24–48 hours before the appointment, while there is still time to cancel for free.",
          "For phone and walk-in bookings, say it out loud in one sentence and note on the client record that you did.",
          "Display a short version at reception so it never feels like a surprise.",
        ],
      },
      {
        heading: "How do you enforce the policy without losing clients?",
        paragraphs: [
          "Consistency is what makes a policy fair. If one client is charged and the next is not, both will notice. At the same time, rigid enforcement of the first-ever missed appointment of a ten-year regular rarely makes business sense. Decide your approach in advance so it does not depend on mood or on who is at reception.",
        ],
        steps: [
          "Log every late cancellation and no-show on the client record with the date and reason.",
          "First incident for a good client: waive the fee, but mention the policy kindly so they know it exists.",
          "Second incident: apply the fee as stated, with a short, friendly message.",
          "Repeated incidents: ask for a deposit or pre-payment for future bookings.",
          "Genuine emergencies, such as sudden illness or an accident: offer to move the appointment instead of charging.",
        ],
        callout:
          "A script that works: “We missed you today and hope everything is okay. As mentioned in our booking terms, we charge 50 % for appointments cancelled at short notice. Would you like to rebook now? We have time on Thursday.” Calm, factual and focused on the next appointment.",
      },
      {
        heading: "How does salon software help with cancellations?",
        paragraphs: [
          "The best cancellation fee is the one you never need to charge. Software helps prevent cancellations in the first place and makes the remaining ones easier to manage. With Treatflow, clients book through your own booking link without commission, automated email reminders go out before each appointment, and freed-up slots can be offered to clients on the waitlist. Notes on the client record show the whole team who has cancelled late before, so everyone applies the policy the same way.",
          "You can try all of this free for 14 days, without a credit card, and see whether your no-show and late cancellation rate goes down before you decide.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a reasonable cancellation fee for a salon?",
        a: "Many salons charge 50 % of the treatment price for cancellations inside the notice window and up to 100 % for no-shows. For very short services a smaller flat fee is often fairer. The fee should reflect the time and materials you lose, not act as a punishment.",
      },
      {
        q: "Is 24 or 48 hours' notice better?",
        a: "24 hours works well for most standard treatments. Use 48 hours for long or high-value appointments, such as full lash sets, PMU or bridal bookings, where it is harder to refill the slot at short notice.",
      },
      {
        q: "Can I charge a no-show fee if the client never agreed to my policy?",
        a: "It is much harder. Without proof that the client saw the terms before booking, your position in a dispute is weak. Show the policy at booking, in the confirmation and in the reminder, and keep a record that it was communicated.",
      },
      {
        q: "Should I charge a client who cancels because they are ill?",
        a: "Legally, illness does not always cancel the obligation, but in practice most salons offer to reschedule instead. Goodwill in genuine emergencies costs you little and keeps loyal clients. Reserve fees for repeated or unexplained no-shows.",
      },
      {
        q: "What if the slot is rebooked after a late cancellation?",
        a: "Then you have not lost the income, so waive or reduce the fee. It is fair to the client and in many countries you cannot claim compensation for a loss that did not happen.",
      },
    ],
    related: [
      { pageKey: "online-booking", label: "Online booking with your own link" },
      { pageKey: "messaging", label: "Automated email reminders" },
      { pageKey: "appointment-calendar", label: "Appointment calendar" },
    ],
    sources: [
      {
        label: "EUR-Lex: Council Directive 93/13/EEC on unfair terms in consumer contracts",
        url: "https://eur-lex.europa.eu/eli/dir/1993/13/oj",
      },
    ],
  },
  // ---------------------------------------------------------------------------
  // 9. Google reviews for salons
  // ---------------------------------------------------------------------------
  {
    topic: "google-reviews-salon",
    lang: "en",
    slug: "get-more-google-reviews-salon",
    title: "How to Get More Google Reviews for Your Salon: Scripts, Templates and the Rules",
    metaTitle: "Get More Google Reviews for Your Salon: Scripts & Rules",
    description:
      "How salons get more Google reviews: when and how to ask, a review request email template, what is not allowed, and how to respond to negative reviews well.",
    excerpt:
      "More Google reviews are not luck but a simple routine: ask at the right moment, make it one click and reply to every review. Scripts, an email template and the rules you must not break.",
    category: "Marketing",
    keywords: [
      "get more google reviews salon",
      "how to ask for google reviews",
      "google reviews beauty salon",
      "respond to negative reviews salon",
      "review request email template",
      "salon google business profile reviews",
    ],
    publishedAt: "2026-11-17",
    updatedAt: "2026-11-17",
    readMinutes: 8,
    answer:
      "Salons get more Google reviews by asking every happy client personally at the end of the treatment, then sending a short follow-up email the same or next day with a direct link to the review form of their Google Business Profile. Ask all clients, never offer rewards or write reviews yourself, and reply to every review, including the critical ones, calmly and within a few days.",
    takeaways: [
      "Most clients who leave happy will review you if you ask them, but almost none do it unprompted.",
      "Timing and friction decide everything: ask in person at the end of the visit and follow up with a one-click link.",
      "Fake reviews, paid reviews, discounts for reviews and asking only happy clients break Google's policies and, in the EU and UK, consumer law.",
      "Replying to reviews, especially negative ones, shows future clients how you treat people when something goes wrong.",
      "A follow-up email that goes out automatically after each appointment turns asking for reviews from a good intention into a routine.",
    ],
    intro: [
      "Before a new client books a facial, a lash set or a laser course, she searches for you on Google. Within seconds she sees your star rating, how many reviews you have and what the most recent ones say. A studio with three reviews from two years ago looks quiet, even if the work is excellent. A studio with a steady stream of detailed, recent reviews looks trusted and busy.",
      "The good news is that collecting reviews is not a matter of luck or of being on social media all day. It is a small, repeatable routine that any salon, aesthetic clinic, nail bar, lash studio, laser clinic or PMU artist can build in a week. This guide covers why reviews matter, when and how to ask, ready-to-use scripts and an email template, what you must never do, and how to handle negative reviews. It is practical guidance, not legal advice.",
    ],
    sections: [
      {
        heading: "Why do Google reviews matter so much for a salon?",
        paragraphs: [
          "Google reviews work on two levels. First, they influence local visibility. Google names prominence as one of the factors for local results, and reviews and ratings are part of how it judges prominence. A well-reviewed, active profile has a better chance of appearing in the map results when someone searches for \"beauty salon near me\" or \"lash extensions\" plus your town.",
          "Second, reviews are social proof. Beauty and aesthetic treatments are personal: clients trust you with their face, skin and sometimes their budget for months. Honest words from other clients reduce that uncertainty more than any advert. Your Google Business Profile is therefore not a side project but one of your most important marketing channels, and it costs nothing to maintain.",
        ],
      },
      {
        heading: "What makes a Google review profile convincing?",
        paragraphs: [
          "The star average is only part of the picture. Potential clients, and Google, look at several signals together:",
        ],
        bullets: [
          "**Rating:** an average in the high 4s builds trust. A perfect 5.0 with only a handful of reviews can look less credible than 4.8 from many clients.",
          "**Number of reviews:** more reviews make the average more meaningful and harder to shift with a single bad experience.",
          "**Recency:** regular new reviews signal an active studio. If the latest review is a year old, clients wonder whether anything has changed.",
          "**Review text:** detailed reviews that mention a treatment, a therapist or the atmosphere persuade more than a bare five stars, and they naturally contain the words people search for.",
          "**Owner replies:** responding to reviews, positive and negative, shows that someone cares and is listening.",
        ],
      },
      {
        heading: "When and how should you ask clients for a review?",
        paragraphs: [
          "Most salons simply never ask. Yet satisfied clients are usually happy to help when someone asks them kindly and makes it easy. Timing and friction are what make the difference. Build these steps into your daily routine:",
        ],
        steps: [
          "Get your direct review link: in your Google Business Profile, use the option to ask for reviews and copy the short link that opens the review form directly. Every extra click costs you reviews.",
          "Ask in person at the end of the treatment, when the client is looking in the mirror and pleased with the result. Keep it light and personal, never pushy.",
          "Send a follow-up email the same day or the next morning with the direct link, a short thank you and one or two aftercare tips.",
          "Display a QR code at reception or on your aftercare card that points to the same review link. Google's profile tools can provide one, or any QR generator can turn your link into a code.",
          "Make it a team habit: agree who asks, at which moment, and use the same short wording so it feels natural rather than rehearsed.",
        ],
        callout:
          "Ask every client, not only those who seem delighted. Choosing who to ask based on how happy they are is review gating, which Google does not allow.",
      },
      {
        heading: "What can you say? Scripts and a review request email template",
        paragraphs: [
          "The best request is short, sincere and specific. Here are scripts you can adapt for the treatment room or reception:",
          "In person: \"I'm really glad you like the result. If you have a minute in the next few days, a short Google review would help us a lot. Small studios like ours really depend on them. I'll send you the link by email so it's easy.\"",
          "For regulars: \"You've been coming to us for a while now, and it would mean a lot if you shared your experience on Google. Just a sentence or two about what you like is perfect.\"",
          "And here is a review request email template you can send after the appointment:",
          "**Subject: Thank you for your visit, [first name]**",
          "\"Hi [first name], thank you for coming in today for your [treatment]. We hope you're enjoying the result. A quick aftercare tip: [tip]. If you have a moment, we'd be very grateful for a short Google review. It helps other clients find us and helps us keep improving: [review link]. If anything wasn't quite right, just reply to this email and we'll make it right. See you soon, [name] at [salon name].\"",
        ],
        bullets: [
          "Keep it to one request and one link; do not add three platforms at once.",
          "Personalise it with the client's name and the treatment.",
          "Offer a direct channel for problems, but send the review link to everyone regardless.",
          "Do not send repeated reminders; one friendly request is enough.",
        ],
      },
      {
        heading: "What is allowed and what is forbidden?",
        paragraphs: [
          "Asking for reviews is perfectly fine. Manipulating them is not. Google's policies prohibit fake engagement and incentives, and breaches can lead to reviews being removed or restrictions on your profile. Beyond Google, the law has tightened: in the EU, the Unfair Commercial Practices Directive as amended by the Omnibus Directive (EU) 2019/2161 bans submitting or commissioning fake reviews, and in the UK the Digital Markets, Competition and Consumers Act 2024 bans fake reviews too.",
        ],
        table: {
          headers: ["Practice", "Allowed?", "Why"],
          rows: [
            ["Asking every client personally after the treatment", "Yes", "Genuine request, no pressure, no selection"],
            ["Sending one follow-up email with a direct review link", "Yes", "Service-related and easy to ignore"],
            ["QR code or review link at reception and on aftercare cards", "Yes", "Neutral invitation open to everyone"],
            ["Buying reviews or using review agencies", "No", "Fake reviews; banned by Google and by EU and UK law"],
            ["Discounts, free add-ons or prize draws in exchange for reviews", "No", "Incentivised reviews breach Google's policies"],
            ["Asking only happy clients (review gating)", "No", "Distorts the picture; not allowed by Google"],
            ["Reviews by staff, family or friends", "No", "Conflict of interest; counts as fake engagement"],
            ["Writing reviews for clients or posting from their accounts", "No", "The review is not their genuine opinion"],
          ],
        },
        callout:
          "A simple test: would you be comfortable if a client saw exactly how you got the review? If not, do not do it.",
      },
      {
        heading: "How should you respond to negative reviews, and can you get one removed?",
        paragraphs: [
          "Even the best studio gets a critical review now and then. Handled well, it can build more trust than ten five-star ratings, because future clients see how you deal with problems. Remember that you are writing for everyone who reads the reply later, not just for the reviewer.",
          "You cannot remove a review just because it is negative or unfair in your view. You can, however, report reviews that break Google's policies, such as spam, fake reviews, reviews from people who were never clients, conflicts of interest (for example a competitor), offensive language, harassment or reviews that disclose private information. Use the reporting option in your Business Profile and explain briefly which policy is affected.",
          "While the report is being reviewed, reply publicly in a calm, factual way, for example that you cannot find a record of the visit and invite the person to get in touch. And keep collecting genuine reviews: a steady flow of real feedback naturally reduces the weight of a single unfair one.",
        ],
        steps: [
          "Wait until you are calm. Never reply on the same evening you read it.",
          "Check the facts: look up the appointment, the treatment notes and speak to the team member involved.",
          "Reply within a few days, politely and in your own name.",
          "Thank the client for the feedback and acknowledge their experience without arguing about details in public.",
          "Do not reveal personal or health information, not even to correct the record.",
          "Offer to continue the conversation privately by phone or email, and follow through.",
        ],
        callout:
          "Reply template: \"Hi [name], thank you for taking the time to share this, and I'm sorry your visit didn't meet your expectations. That's not the experience we want anyone to have. I'd really like to understand what happened and find a solution. Please contact me directly at [email or phone]. [Your name], owner of [salon name].\"",
      },
      {
        heading: "What about data protection when you email review requests?",
        paragraphs: [
          "Sending a review request to an existing client by email involves personal data, so GDPR or UK GDPR applies. Keep it simple and on the safe side:",
        ],
        bullets: [
          "Send requests only to clients who have actually visited, and keep the message service-related: a thank you, aftercare and one review link, not a promotional newsletter.",
          "Include an easy way to opt out of further emails and respect it straight away.",
          "Mention in your privacy notice that you may contact clients after appointments for aftercare and feedback.",
          "Check the email marketing rules in your country, as some treat feedback requests as marketing and require consent.",
          "Never mention treatment details or health information in a public review reply.",
        ],
      },
      {
        heading: "How can salon software help you collect reviews automatically?",
        paragraphs: [
          "The hardest part of collecting reviews is consistency: on a busy day, nobody remembers to send the follow-up. Automation solves that. In Treatflow, automated messages can send a follow-up email after each treatment, for example with aftercare tips and a feedback request, so you can include your own Google review link. With client workflows you build multi-step email sequences with wait times and conditions, for instance a thank you the next day and a rebooking reminder later, which stops if the client has already rebooked.",
          "Your commission-free booking link and a mobile-optimised salon website built for bookings make it easy for the new clients who find you through your reviews to book straight away, and notes on the client record help the team see who has already been asked. Automations, email reminders and online booking are included in the Booking plan at €59 per month (Basic €39, both excl. VAT). You can try it free for 14 days, without a credit card.",
        ],
      },
    ],
    faq: [
      {
        q: "How do I get a direct link to my salon's Google reviews?",
        a: "Open your Google Business Profile, choose the option to ask for reviews and copy the short link it shows. That link opens the review form directly, so clients can rate you in one or two taps. Use the same link in emails, on aftercare cards and in a QR code.",
      },
      {
        q: "Can I offer a discount in exchange for a Google review?",
        a: "No. Google's policies prohibit incentives for reviews, including discounts, free products or prize draws, even if you accept negative reviews too. Incentivised reviews can be removed and put your profile at risk. Thank clients with great service instead.",
      },
      {
        q: "When is the best time to ask for a review?",
        a: "At the end of the treatment, when the client sees the result, followed by an email the same day or next morning with the direct link. For treatments where results develop over time, such as some laser or skin treatments, a follow-up a little later can make sense.",
      },
      {
        q: "Should I reply to every Google review?",
        a: "Ideally, yes. A short, personal thank you to positive reviews shows appreciation, and a calm, helpful reply to negative ones shows future clients how you handle problems. Keep replies free of personal or health details.",
      },
      {
        q: "Can my staff or family leave reviews for the salon?",
        a: "No. Reviews from employees, owners, relatives or friends are a conflict of interest under Google's policies and can be removed. In the EU and UK, presenting such reviews as genuine client reviews can also breach consumer protection law.",
      },
    ],
    related: [
      { pageKey: "messaging", label: "Automated follow-up emails" },
      { pageKey: "online-booking", label: "Commission-free online booking" },
      { pageKey: "studio-website", label: "A salon website built for bookings" },
    ],
    sources: [
      {
        label: "EUR-Lex: Directive (EU) 2019/2161 (Omnibus Directive)",
        url: "https://eur-lex.europa.eu/eli/dir/2019/2161/oj",
      },
    ],
  },
  {
    topic: "win-back-clients",
    lang: "en",
    slug: "win-back-salon-clients",
    title: "How to Win Back Lapsed Salon Clients: Segments, Timing and Message Templates",
    metaTitle: "How to Win Back Lapsed Salon Clients (With Templates)",
    description:
      "Win back lapsed salon clients: who counts as inactive, when to reach out, email and phone templates, offers without discounting and the GDPR rules to follow.",
    excerpt:
      "Every client list holds people who simply drifted away. With clear segments, a personal message at the right moment and an easy booking link, many of them come back, without heavy discounts.",
    category: "Client retention",
    keywords: [
      "win back salon clients",
      "lapsed clients salon",
      "client reactivation email salon",
      "win back email template beauty salon",
      "how to get old clients back salon",
      "inactive clients beauty business",
    ],
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-24",
    readMinutes: 8,
    answer:
      "To win back lapsed salon clients, first define “inactive” by each treatment's normal rhythm, then sort lapsed clients into a few segments by how long they have been away and how valuable they were. Send each segment a short, personal message with a direct booking link, follow up once, and offer added value rather than deep discounts. Only contact clients you are allowed to email under GDPR and stop as soon as someone rebooks or opts out.",
    takeaways: [
      "“Inactive” depends on the treatment: a lash client who skips two infills is lapsed long before a once-a-year skin client.",
      "Segment by time away and past value; a former regular deserves a phone call, not a mass email.",
      "Short, personal messages with one clear booking link beat long newsletters and big discounts.",
      "Two or three contact attempts per campaign are enough; after that, give people space.",
      "Automated workflows that stop when the client rebooks turn win-back from a one-off campaign into a routine.",
    ],
    intro: [
      "Open your client list and filter by last visit. Most salons find dozens, sometimes hundreds, of people who came regularly and then quietly disappeared. Rarely is it because of a bad experience. Life got busy, a habit broke, a friend recommended someone closer to work, or nobody simply reminded them.",
      "These clients already know your salon, your prices and your work, so bringing them back is usually easier than convincing a stranger to book for the first time. This guide shows how to define inactivity for your treatments, segment lapsed clients, write messages that do not sound like spam, choose offers that do not damage your prices, respect data protection rules and automate the whole process. It is practical guidance, not legal advice.",
    ],
    sections: [
      {
        heading: "When does a client count as inactive?",
        paragraphs: [
          "There is no universal number. A client is inactive when she has clearly missed her usual rhythm. For lash infills every two to three weeks, eight weeks of silence is a warning sign. For a facial every four to six weeks, three months is significant. For laser hair removal, a course that stops halfway is the real signal, while for a yearly skin check twelve months is completely normal.",
          "Start by writing down the typical interval for your main treatments, then define inactive as roughly two to three times that interval. This gives you segments that actually mean something:",
        ],
        table: {
          headers: ["Segment", "Typical definition", "Best approach"],
          rows: [
            ["Overdue", "Missed one or two usual appointments", "Friendly reminder with booking link"],
            ["Lapsed", "Around 3–6 months without a visit", "Personal message, small added-value incentive"],
            ["Lost", "More than 12 months away", "Short, no-pressure check-in, then let go"],
            ["Former VIP", "Used to visit often or spend a lot, now gone", "Personal phone call from the owner or their usual therapist"],
            ["Unfinished course", "Stopped a laser, peel or PMU series midway", "Explain why finishing matters and offer a convenient slot"],
          ],
        },
      },
      {
        heading: "Why do clients stop coming, and why is it worth winning them back?",
        paragraphs: [
          "Understanding the reason helps you choose the right message. The most common reasons are ordinary: a move, a new job, a baby, a tighter budget, a favourite therapist who left, or simply forgetting to rebook after the last visit. Sometimes there was a small disappointment that the client never mentioned.",
          "Win-back is worth the effort because these people already trust you. They do not need to discover you on Google or compare reviews; you have their history, their preferences and their contact details. A well-timed message can fill quiet slots next week, whereas advertising for new clients usually takes longer and costs more. And even when a client does not return, her reply often tells you something useful about your service.",
        ],
        callout:
          "Ask lapsed clients a simple question: “Is there anything we could have done better?” The answers are often more valuable than the bookings.",
      },
      {
        heading: "How do you find lapsed clients in your client records?",
        paragraphs: [
          "Win-back only works if your client data is reliable. If appointments are scattered across a paper diary, a phone and messages, you will not know who is missing. A digital client record with the full visit history makes the list a matter of minutes.",
        ],
        steps: [
          "Filter your clients by last appointment date, for example older than 90 days, and note the treatments they usually booked.",
          "Remove anyone who has asked not to be contacted, has no valid email or has an open complaint you have not resolved.",
          "Sort the rest into the segments above and flag former regulars and unfinished courses separately.",
          "Check notes on the client record: a client who moved away or was unhappy needs a different message from one who simply forgot.",
          "Save the filter or segment so you can repeat the same run every month or quarter.",
        ],
      },
      {
        heading: "What should a win-back message say? Templates for email and phone",
        paragraphs: [
          "Good win-back messages are short, warm and specific. Use the client's name, mention the treatment she used to book and give one direct link to your booking page. Avoid guilt (“We haven't seen you in ages!”) and avoid sounding automated even when the message is.",
          "**Email for overdue or lapsed clients**",
          "Subject: “[First name], time for your next [treatment]?” Text: “Hi [first name], it's been a while since your last [treatment] with us and we wanted to check in. If you'd like to come back, you can see all free appointments here: [booking link]. And if anything wasn't quite right last time, just reply to this email. We'd genuinely like to know. Warm wishes, [name] at [salon name]”",
          "**Follow-up about a week later, if there is no reaction**",
          "“Hi [first name], just a quick note: we still have a few free slots on [days] for your [treatment]. Book here in one minute: [booking link]. If now isn't the right time, no problem at all.”",
          "**Phone script for former VIPs**",
          "“Hi [first name], it's [name] from [salon name]. We noticed we haven't seen you for a while and I just wanted to ask how you are. Is everything okay, and is there anything we can do for you?” Listen first; mention a free appointment only if the conversation invites it.",
        ],
      },
      {
        heading: "Which incentives work without devaluing your prices?",
        paragraphs: [
          "A big percentage discount is tempting, but it teaches clients to wait for the next promotion and attracts people who leave again as soon as it ends. Added value protects your prices and still gives a reason to book now:",
        ],
        bullets: [
          "A free skin analysis or consultation before the treatment to update her plan.",
          "A small upgrade: a longer massage, an extra mask or a treatment add-on.",
          "A product sample or travel-size aftercare product from your retail range.",
          "Priority access to popular evening or Saturday slots for a limited time.",
          "For unfinished courses: a clear explanation of what finishing achieves, plus a convenient appointment.",
          "If you do use a discount, make it small, personal, single-use and time-limited, for example as a discount code for online booking.",
        ],
      },
      {
        heading: "When and how often should you contact lapsed clients?",
        paragraphs: [
          "Timing matters as much as the words. Reach overdue clients soon after they miss their usual rhythm, while the habit is still fresh. For lapsed and lost clients, a regular monthly or quarterly run works well. Avoid your busiest weeks; win-back is most useful for filling quiet periods.",
          "Keep the campaign short: one message, one follow-up about a week later, and for former regulars a phone call. After that, stop. Repeated reminders feel pushy and increase unsubscribes. Then measure what happened so the next run is better:",
        ],
        bullets: [
          "How many clients in each segment were contacted?",
          "How many booked within 30 days, and which treatments?",
          "How many replied, unsubscribed or gave a reason for leaving?",
          "Which subject line, offer or channel worked best?",
        ],
      },
      {
        heading: "What does GDPR mean for win-back emails?",
        paragraphs: [
          "A win-back email is usually direct marketing, so the GDPR (in the UK, UK GDPR and PECR) and the national rules on electronic marketing apply. In many EU countries and in the UK you may email existing clients about similar services you offer if you collected the email address during a sale or booking, told them they could object, and include an easy opt-out in every message. This “soft opt-in” is not available everywhere in the same form, so check the rules in your country, and when in doubt, ask for consent.",
        ],
        bullets: [
          "Only email clients who have not objected or unsubscribed, and honour opt-outs immediately.",
          "Include a clear unsubscribe link and your salon's contact details in every email.",
          "Mention in your privacy notice that you may contact clients about similar treatments.",
          "Never mention health information or sensitive treatment details in marketing emails.",
          "Delete or anonymise clients you have no reason to keep, in line with your retention policy.",
        ],
      },
      {
        heading: "How can salon software automate win-back?",
        paragraphs: [
          "The biggest problem with win-back is not the message but consistency. On a busy week, nobody remembers to send it. In Treatflow, client workflows let you build a multi-step email sequence that starts when a client has not visited for a while, for example after 60 to 90 days, waits, checks whether she has rebooked and only then sends a follow-up. If she books, the sequence stops, so nobody gets a reminder after already booking.",
          "Client records show the full treatment history, notes and last visit, so you can personalise phone calls to former regulars. Your commission-free online booking link takes clients straight to free slots, and email appointment reminders help make sure the returning client actually shows up. Workflows, reminders, discount codes and online booking are part of the Booking plan at €59 per month (Basic €39, both excl. VAT). You can try Treatflow free for 14 days, without a credit card.",
        ],
      },
    ],
    faq: [
      {
        q: "After how long should I contact a lapsed salon client?",
        a: "It depends on the treatment. A good rule of thumb is two to three times the usual interval: about six to eight weeks for lash infills, around three months for regular facials. Many salons send a general win-back message after 60 to 90 days without a visit.",
      },
      {
        q: "Should I offer a discount to win back clients?",
        a: "Not as a first step. Added value such as a free consultation, an upgrade or a product sample protects your prices better. If you use a discount, keep it small, personal, single-use and time-limited.",
      },
      {
        q: "How many times should I contact a lapsed client?",
        a: "Two or three times per campaign is enough: one email, one follow-up about a week later and, for former regulars, a personal call. If there is no reaction, wait several months before the next attempt.",
      },
      {
        q: "Do I need consent to send win-back emails?",
        a: "It depends on your country. In many places you may email existing clients about similar services without separate consent, provided you offered an opt-out when collecting the address and include one in every email. In some countries prior consent is required. Check local rules and never email clients who have opted out.",
      },
      {
        q: "What if a client tells me she left because she was unhappy?",
        a: "Thank her for being honest, apologise for her experience and ask what would make it right. Note the feedback on her client record and share it with the team. Even if she does not return, her answer helps you keep other clients.",
      },
    ],
    related: [
      { pageKey: "customer-workflows", label: "Automated win-back workflows" },
      { pageKey: "client-records", label: "Client records with full visit history" },
      { pageKey: "messaging", label: "Email appointment reminders" },
    ],
    sources: [
      {
        label: "EUR-Lex: Directive 2002/58/EC (ePrivacy Directive)",
        url: "https://eur-lex.europa.eu/eli/dir/2002/58/oj",
      },
    ],
  },
  {
    topic: "open-beauty-salon",
    lang: "en",
    slug: "how-to-open-a-beauty-salon",
    title: "How to Open a Beauty Salon: Costs, Registration, Premises and a Launch Checklist",
    metaTitle: "How to Open a Beauty Salon: Costs, Steps and Checklist",
    description:
      "How to open a beauty salon: what to decide first, start-up costs, registration and insurance, premises, pricing, GDPR and a launch checklist for opening day.",
    excerpt:
      "From concept and start-up costs to registration, premises, prices, client forms and your first bookings: a practical, step-by-step guide to starting a beauty business.",
    category: "Business",
    keywords: [
      "how to open a beauty salon",
      "beauty salon business plan",
      "cost to open a beauty salon",
      "starting a beauty business",
      "opening a salon checklist",
      "how to start a beauty salon uk",
      "beauty salon start up costs",
    ],
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-24",
    readMinutes: 9,
    answer:
      "To open a beauty salon, start with a clear concept: which treatments, for which clients, at what price level and in what kind of space. Then work out your one-off and monthly costs, register the business with the tax authority, get insurance, check local licensing and hygiene rules with your council, and set up booking, client forms and data protection before opening day. Launch with a focused treatment menu and a plan for your first clients.",
    takeaways: [
      "Decide your specialisation, target clients and price level before you look at premises; they shape every other decision.",
      "Budget one-off costs and monthly fixed costs separately, and keep a cash reserve for the first months.",
      "Register the business, get liability insurance and ask your council about licences for special treatments before you sign a lease.",
      "Calculate prices from treatment time, product cost and fixed costs, and start with a short, focused menu.",
      "Have your booking link, digital consultation forms and reminders working before the first client walks in.",
    ],
    intro: [
      "Opening your own salon is exciting, and it is also the moment many good therapists discover how much of the job has nothing to do with treatments: leases, insurance, prices, forms, marketing and a calendar that has to fill up from week one. The salons that get through the first year comfortably are rarely the ones with the most expensive fit-out. They are the ones that planned their costs honestly, chose a clear focus and were ready for clients on opening day.",
      "This guide walks you through the decisions in a sensible order: concept, costs, registration and insurance, premises, treatment menu and pricing, data protection, software and the launch itself. It is written for the UK, Ireland and other English-speaking markets, so legal points are kept general. Always check the details with your local council, tax authority and an accountant. It is practical guidance, not legal or financial advice.",
    ],
    sections: [
      {
        heading: "What should you decide before opening a beauty salon?",
        paragraphs: [
          "Before you look at a single property, write down your concept in a few sentences. Which treatments will you offer? Skin and facials, nails, lashes and brows, waxing, massage, laser or IPL, permanent makeup? Who is your ideal client, and what can she afford? A salon that does everything at mid-range prices competes with everyone; a salon known for one thing, done very well, is easier to market and easier to equip.",
          "These questions form the core of your **beauty salon business plan**. Even if you are not borrowing money, putting the answers on paper forces you to check whether the numbers work.",
        ],
        bullets: [
          "**Specialisation:** which two or three treatment groups will make most of your revenue?",
          "**Target clients:** age, budget, how often they visit, and where they live or work.",
          "**Price positioning:** budget, mid-range or premium, and how your salon will look and feel to match.",
          "**Solo or team:** will you work alone at first, or employ staff or rent chairs to self-employed therapists?",
          "**Type of space:** renting a room or chair in an existing salon, your own premises, a home salon or a mobile service. Starting small keeps risk low; your own premises give you more control and a visible brand.",
        ],
      },
      {
        heading: "How much does it cost to open a beauty salon?",
        paragraphs: [
          "The **cost to open a beauty salon** varies enormously with location, size and specialisation. A mobile nail technician can start with a few thousand in equipment, while a laser clinic with several treatment rooms needs a far larger budget. Rather than relying on someone else's average, get real quotes for each of these categories:",
        ],
        table: {
          headers: ["Cost category", "One-off or monthly", "What to consider"],
          rows: [
            ["Premises", "Deposit (one-off), rent (monthly)", "Rent in advance, service charges, business rates or local property taxes"],
            ["Renovation and furniture", "One-off", "Plumbing, ventilation, lighting, flooring, reception area, treatment beds"],
            ["Equipment", "One-off (or leasing)", "Steamers, lamps, nail stations, laser or IPL devices, sterilisation"],
            ["Initial product stock", "One-off, then ongoing", "Professional products and a small retail range"],
            ["Insurance", "Monthly or yearly", "Public liability, treatment or professional indemnity, contents, employers' liability if you have staff"],
            ["Registrations and fees", "One-off and yearly", "Business registration, council licences, data protection fee, accountant"],
            ["Website and software", "One-off and monthly", "Domain, website, booking and client management software"],
            ["Marketing", "One-off and monthly", "Signage, photos, opening campaign, social media"],
            ["Cash reserve", "One-off", "Several months of fixed costs while the client base grows"],
          ],
        },
        callout:
          "Illustrative break-even example (not market data): if your monthly fixed costs are €3,000 and each treatment leaves you an average of €30 after product costs, you need 100 treatments a month, about 25 a week, before you earn anything for yourself.",
      },
      {
        heading: "What registration, qualifications and insurance do you need?",
        paragraphs: [
          "In the UK you need to register as self-employed with **HMRC** (as a sole trader) or set up a limited company through **Companies House**. In Ireland, you register with **Revenue**, and companies register with the Companies Registration Office. Other countries have their own tax and business registers. An accountant can help you choose the right structure and tell you when VAT registration becomes relevant.",
          "Some local councils in the UK require a **special treatment licence** or registration for treatments such as massage, electrolysis, tattooing, piercing, semi-permanent makeup or laser, and some carry out hygiene inspections. The rules differ from council to council and are changing for some non-surgical cosmetic procedures, so ask your council's licensing or environmental health team before you sign a lease.",
          "Qualifications matter for your clients and your insurer. Most insurers want to see recognised training certificates for every treatment you offer, and treatments such as laser and IPL, injectables and permanent makeup often come with extra training, licensing or medical requirements. If you employ staff in the UK, employers' liability insurance is generally a legal requirement; public liability and treatment insurance are strongly recommended for every salon.",
        ],
      },
      {
        heading: "How do you choose the right location and premises?",
        paragraphs: [
          "Decide whether you need **footfall** or can be a **destination salon**. Walk-in nail bars and brow bars live from passing trade on a busy street. A skin clinic or PMU studio with booked appointments can sit on a first floor or a quieter road, as long as clients can find it and park nearby. Visit the location at different times of day before deciding.",
          "Then check the building itself: a hot and cold water supply in or near the treatment rooms, good ventilation (essential for nails and lashes), enough power for your equipment, rooms that offer privacy and are easy to clean, and step-free access where possible. Before signing a lease, have it reviewed and confirm that the planned use is permitted and that you are allowed to make the changes you need.",
        ],
        bullets: [
          "Is there enough parking or public transport nearby?",
          "Is the salon visible, or can you put up clear signage?",
          "Do treatment rooms have water, ventilation and space for a couch plus a trolley?",
          "Is the planned use allowed, or do you need permission from the council or landlord?",
          "How long is the lease, is there a break clause, and who pays for repairs?",
        ],
      },
      {
        heading: "How should you set your treatment menu and prices?",
        paragraphs: [
          "Start with a **focused menu**. Ten treatments you do brilliantly are easier to explain, stock and sell than forty you rarely book. You can add more once you see what clients actually ask for.",
          "Price each treatment from your real costs, not from what the salon down the road charges. **Underpricing** is one of the most common mistakes new salon owners make, and raising prices later is harder than starting at the right level.",
        ],
        steps: [
          "Measure the full time of each treatment, including consultation, set-up and cleaning.",
          "Add up the product and consumable cost per treatment.",
          "Divide your monthly fixed costs by your realistic bookable hours to get a fixed cost per hour.",
          "Add the time cost, product cost and your profit margin, then add VAT if you are VAT-registered.",
          "Compare the result with the local market and adjust your positioning, not just the price.",
        ],
      },
      {
        heading: "What do you need for data protection and client forms?",
        paragraphs: [
          "From the first client, you collect personal data, and often health data: allergies, skin conditions, medication or pregnancy. Under the **GDPR** (in the UK, the **UK GDPR** and the Data Protection Act 2018), health data is special category data and needs extra care. In the UK, most businesses that process personal data also need to pay an annual data protection fee to the ICO unless an exemption applies.",
          "Prepare your paperwork before opening: a consultation or intake form for each treatment group, consent forms for higher-risk treatments, a privacy notice, and a clear process for storing records securely and deleting them when you no longer need them. Before-and-after photos need explicit permission, and using them on social media needs separate consent. This is general guidance, not legal advice.",
        ],
        callout:
          "Digital forms that clients fill in and sign before their appointment save time at reception and keep health information out of unlocked folders and personal phones.",
      },
      {
        heading: "Which salon software should you set up before opening day?",
        paragraphs: [
          "Set up your booking and client management system weeks before you open, not on the morning of your first appointment. Then you can take bookings during your pre-opening marketing and test everything with friends first.",
          "Treatflow is built for this: you set up services with durations and prices, open your calendar with columns per staff member and room, and share your own commission-free online booking link. Digital consultation and consent forms with digital signature are sent to clients before their visit, and automated email reminders help reduce no-shows. You can import existing contacts from a CSV file. The Booking plan with calendar, online booking, email reminders and client workflows costs €59 per month; Basic, with client records, forms and treatment records but without a calendar, costs €39 per month (both excl. VAT). You can try it free for 14 days, without a credit card.",
        ],
        steps: [
          "Create your treatments with duration, price and description.",
          "Set opening hours, staff and rooms in the calendar.",
          "Add your consultation and consent forms.",
          "Turn on email reminders and test your online booking link.",
          "Import existing contacts and add the booking link to your website, Instagram and Google Business Profile.",
        ],
      },
      {
        heading: "What should your launch plan look like?",
        paragraphs: [
          "A simple timeline keeps the last weeks under control. Adjust it to your situation; a fit-out or licence can take longer than expected.",
        ],
        bullets: [
          "**12 weeks before:** finalise the concept and budget, register the business, ask the council about licences, start looking at premises.",
          "**8 weeks before:** sign the lease, book trades for the fit-out, arrange insurance, order equipment.",
          "**4 weeks before:** set up software, forms and online booking; create your Google Business Profile and Instagram; take photos.",
          "**1 week before:** test every treatment, run a soft opening for friends and family, and ask them for honest feedback and reviews.",
          "**First month:** follow up after each visit, ask happy clients for Google reviews, offer a referral incentive, and track which channels bring bookings.",
        ],
      },
    ],
    faq: [
      {
        q: "How much does it cost to open a beauty salon?",
        a: "It depends on location, size and specialisation. Renting a room in an existing salon or working mobile needs far less capital than fitting out your own premises with specialist equipment. Get quotes for premises, fit-out, equipment, stock, insurance, fees, software and marketing, and keep a reserve for several months of fixed costs.",
      },
      {
        q: "Do I need a licence to open a beauty salon in the UK?",
        a: "There is no single national salon licence, but some councils require a special treatment licence or registration for treatments such as massage, tattooing, semi-permanent makeup, piercing or laser. Ask your council's licensing or environmental health team before signing a lease.",
      },
      {
        q: "Can I open a beauty salon without qualifications?",
        a: "Legally it depends on the treatment and where you are, but in practice insurers usually require recognised training for every treatment you offer, and clients expect it. For higher-risk treatments such as laser, injectables or PMU, extra training and requirements usually apply.",
      },
      {
        q: "Is it better to rent a room or open my own salon?",
        a: "Renting a room or chair is a low-risk way to build a client base without a large investment. Your own premises give you full control over brand, team and opening hours, but come with higher fixed costs and longer commitments.",
      },
      {
        q: "When should I set up booking software?",
        a: "Ideally four weeks or more before opening, so you can take bookings during pre-opening marketing, test your forms and reminders, and import existing contacts.",
      },
    ],
    related: [
      { pageKey: "beauty-salon-software", label: "Beauty salon software" },
      { pageKey: "features", label: "All Treatflow features" },
      { pageKey: "pricing", label: "Treatflow pricing" },
    ],
    sources: [
      {
        label: "EUR-Lex: Regulation (EU) 2016/679 (GDPR)",
        url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      },
      {
        label: "GOV.UK: Set up a business",
        url: "https://www.gov.uk/set-up-business",
      },
      {
        label: "Information Commissioner's Office (ICO)",
        url: "https://ico.org.uk/",
      },
    ],
  },
  {
    topic: "treatment-documentation-guide",
    lang: "en",
    slug: "treatment-records-beauty-salon",
    title: "Treatment Records for Beauty Salons: What to Record After Every Treatment",
    metaTitle: "Treatment Records for Beauty Salons: A Practical Guide",
    description:
      "How to keep treatment records in your beauty salon: what to note per treatment, a quick routine, photos, GDPR, how long to keep client records and templates.",
    excerpt:
      "Good treatment records protect your salon, help you repeat great results and let any team member pick up where a colleague left off. Here is what to record and how.",
    category: "Organisation",
    keywords: [
      "treatment records beauty salon",
      "salon client record card",
      "beauty treatment record form",
      "client treatment notes",
      "aesthetics treatment records",
      "how long to keep client records salon",
      "salon record keeping",
    ],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readMinutes: 8,
    answer:
      "A treatment record is a short note written after every appointment: what was done, with which products and settings, how the skin or nails reacted, what aftercare advice was given and who carried out the treatment. Kept consistently, these notes protect your salon if a client complains, let you repeat results that worked and allow any colleague to continue a course of treatment safely. Because they often contain health information, they must be stored securely and kept only as long as you genuinely need them.",
    takeaways: [
      "The consultation form captures the client's history once; the treatment record captures what happened at each visit. You need both.",
      "Record the same core fields every time: date, practitioner, treatment area, products or device settings, patch test, skin reaction, aftercare and next steps.",
      "Write the record straight after the treatment, not at the end of the day, and keep notes factual and specific.",
      "Before-and-after photos need consent, consistent lighting and angles, and secure storage that is never a personal phone.",
      "Under UK GDPR and the GDPR, treatment notes containing health information are special category data: set a written retention rule and review it.",
    ],
    intro: [
      "Most salons are good at the paperwork that happens before a treatment. The client fills in a consultation form, signs a consent form and you check for contraindications. What often gets forgotten is the record of the treatment itself. A few weeks later, nobody remembers which peel strength was used, how many pulses the laser fired or why the lash stylist switched to a lighter curl.",
      "That gap matters. Good **treatment records** are your best evidence if a client reports a reaction, the reason your results are repeatable, and what lets a colleague take over a course of treatments without starting from scratch. This guide focuses on the record you complete at every visit, not the intake form (for that, see our guide to digital consultation forms). It is written for salons and aesthetics clinics in the UK, Ireland and other English-speaking markets. It is general information, not legal advice.",
    ],
    sections: [
      {
        heading: "Why do treatment records matter in a beauty salon?",
        paragraphs: [
          "**Protection in disputes.** If a client claims a burn, an allergic reaction or a result that was not what was promised, your memory is not evidence. A dated record showing the patch test, the settings used, the skin's reaction and the aftercare advice you gave is. Insurers often ask for exactly this information when a claim is made, so records are also part of keeping your cover meaningful.",
          "**Better, repeatable results.** Skin, hair and nails respond differently from client to client. When you can see that the last peel at a certain strength caused redness for three days, or that a particular lash mapping suited a client's eye shape, you can adjust deliberately instead of guessing. Over a course of laser or skin treatments, the records show progress and help you explain it to the client.",
          "**Continuity in the team.** Clients do not always see the same therapist. When a colleague is ill or a client books at short notice, clear **client treatment notes** mean the next person knows what was done, what to avoid and what was agreed. That is safer for the client and makes your salon look professional.",
        ],
      },
      {
        heading: "What should a treatment record include?",
        paragraphs: [
          "Whether you use a **salon client record card**, a printed **beauty treatment record form** or software, the same core fields belong in every record. Keep them consistent so that anyone in the team can read a record quickly.",
        ],
        bullets: [
          "**Date, time and practitioner:** who carried out the treatment, especially in a team.",
          "**Treatment and area:** for example glycolic peel, full face; laser hair removal, lower legs.",
          "**Pre-treatment check:** any changes since the last visit (new medication, sunburn, pregnancy, recent treatments elsewhere) and whether the consultation form is up to date.",
          "**Patch test:** date, product or settings tested, and the result.",
          "**Products, batch numbers and settings:** product names, concentrations, exposure times, device parameters, pigment or adhesive used.",
          "**Skin or nail reaction:** what you observed during and immediately after the treatment.",
          "**Aftercare advice given:** verbal and written, and any product recommended.",
          "**Next steps:** recommended interval, changes for next time, follow-up call or check.",
          "**Photos and consent:** whether photos were taken and what the client agreed to.",
        ],
      },
      {
        heading: "What should you record for each type of treatment?",
        paragraphs: [
          "The core fields stay the same, but each treatment group has details that make the difference between a useful record and a vague one. Use this table as a starting point for your own templates.",
        ],
        table: {
          headers: ["Treatment", "Key details to record", "Why it matters"],
          rows: [
            ["Facials and chemical peels", "Skin type and condition, product and concentration, layers, exposure time, neutraliser, erythema or frosting observed", "Lets you adjust strength safely and shows what was done if irritation occurs"],
            ["Laser and IPL", "Skin type, hair colour, device, wavelength or filter, fluence, pulse duration, spot size, number of passes, cooling, test patch result, session number", "Essential for safe progression across a course and for any burn or pigmentation complaint"],
            ["Lashes and brows", "Lash type, curl, thickness, lengths or map, adhesive, tint or lamination product and processing time, patch test", "Reproduces a look the client loved and identifies the product if a reaction appears"],
            ["Nails", "System used (gel, acrylic, builder), products and colours, nail condition, any lifting or damage, removal method", "Explains recurring lifting or allergies and speeds up repeat appointments"],
            ["Waxing", "Wax type, areas, skin reaction, any lifting or bruising, recent retinoid or exfoliant use", "Documents that contraindications were checked and supports you if skin is lifted"],
            ["Permanent makeup", "Pigment brand and colour, batch number, needle configuration, technique, area, outline approved by the client, healing notes", "Needed for touch-ups, colour correction and any question about pigments used"],
          ],
        },
      },
      {
        heading: "How do you document a treatment quickly: before, during and after?",
        paragraphs: [
          "The best record is the one that actually gets written. Build a short routine into every appointment so documentation takes two or three minutes, not twenty at the end of the day.",
        ],
        steps: [
          "**Before:** open the client's record, read the last treatment notes and check the consultation form is current. Ask about changes since the last visit and note them.",
          "**Before:** confirm and record the patch test result where relevant, and take before photos if the client has agreed.",
          "**During:** note products, settings and any changes you make as you go, especially if you adjust strength or parameters mid-treatment.",
          "**After:** record the skin or nail reaction, take after photos, and note the aftercare advice you gave and any written aftercare sheet.",
          "**After:** add the next steps (interval, plan for next session) before the client leaves, so the rebooking conversation is based on the record.",
        ],
        callout:
          "Write factually: \"Mild erythema on cheeks, settled within 15 minutes\" is useful. \"Fine\" or \"all OK\" tells nobody anything, including you in six months.",
      },
      {
        heading: "How should you handle before-and-after photos?",
        paragraphs: [
          "Photos are one of the most valuable parts of **aesthetics treatment records**, because they show what words cannot. They are also personal data, and in many cases they reveal health information about the skin. Ask for consent to take photos for the client record, and ask **separately** if you want to use any image on social media or your website. A client can agree to one without the other, and can withdraw consent later.",
          "To make photos comparable, standardise them: same room, same light (ideally a fixed lamp rather than daylight), same distance and angles, plain background, no make-up where possible, and no filters. Take the same set of views every time, for example front, left and right profile.",
          "Never keep client photos on a personal phone or in a messenger chat. Phones get lost, sync to private cloud accounts and leave the salon with the employee. Use a salon device and store images directly in the client's record with access limited to the team members who need them.",
        ],
      },
      {
        heading: "How long should you keep client records, and what does GDPR require?",
        paragraphs: [
          "Treatment records usually contain information about health, such as allergies, skin conditions, medication or reactions. Under the **GDPR**, and in the UK the **UK GDPR** and Data Protection Act 2018, this is **special category data**, which needs a lawful basis plus an additional condition, extra security and a clear purpose. The ICO publishes practical guidance for small businesses on this.",
          "There is no single answer to **how long to keep client records** in a salon. The principle is to keep records only as long as you need them for the purpose: providing safe treatment while someone is a client, and being able to respond to a possible complaint or legal claim. Limitation periods for claims can run for several years, and can be longer where the client was a minor. Many salons therefore set a fixed period after the last visit, agreed with their insurer or a legal adviser.",
        ],
        bullets: [
          "Write down your retention rule (for example, \"X years after the last treatment\") and the reason for it.",
          "Mention it in your privacy notice so clients know how long you keep their data.",
          "Review records regularly and delete or anonymise those that have passed the period.",
          "Limit access: not everyone in the team needs to see every health note.",
          "Lock paper records away, and use strong passwords and two-step login for digital systems.",
          "Make sure you can give a client a copy of their record if they ask for it.",
        ],
        callout:
          "This is general information, not legal advice. Check your retention period with your insurer, professional body or a legal adviser, especially for laser, injectables and other higher-risk treatments.",
      },
      {
        heading: "Paper record cards or digital treatment records?",
        paragraphs: [
          "Paper record cards are cheap and familiar, but they have real weaknesses for **salon record keeping**: handwriting can be hard to read, cards get misfiled, photos live elsewhere, and a locked cabinet is the only protection. Searching for every client who had a particular product batch is practically impossible.",
          "Digital records solve most of this, provided the system is secure. In Treatflow, each treatment gets its own record with notes, parameters, products and before-and-after photos, and you can dictate notes by voice instead of typing with gloves on. Records sit in the client's profile alongside their treatment history and the digital consultation and consent forms they signed via a link before the appointment. Data is encrypted on EU servers in Frankfurt with daily backups, and you can export everything at any time. Existing client lists can be imported from a CSV file. Treatment records are included from the Basic plan at €39 per month (excl. VAT), and you can try it free for 14 days without a credit card.",
        ],
      },
      {
        heading: "How do you set a team standard and avoid common mistakes?",
        paragraphs: [
          "Records only help when everyone in the team writes them the same way. Create a template for each treatment group, agree on the abbreviations you use, and make documentation part of training for new staff. A short monthly spot check of a few records is often enough to keep standards up. Shared team notes and tasks help when something needs following up, for example a call to a client after a strong reaction.",
          "These are the mistakes that most often undermine treatment records:",
        ],
        bullets: [
          "Writing notes at the end of the day from memory instead of straight after the treatment.",
          "Vague entries such as \"as usual\" or \"no problems\" without products or settings.",
          "Not recording the patch test, or recording it without the date and result.",
          "Forgetting to note changes in health or medication since the consultation form was completed.",
          "Keeping photos on staff phones or using them on social media without separate consent.",
          "Changing or adding to an old record without marking it as a later addition with a date.",
          "Keeping records forever because nobody has set a retention rule.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the difference between a consultation form and a treatment record?",
        a: "The consultation form records the client's medical history, contraindications and consent, usually before the first treatment and when something changes. The treatment record documents what happened at each individual appointment: products, settings, reactions and aftercare.",
      },
      {
        q: "What should be on a salon client record card?",
        a: "Client details, relevant health information from the consultation, and for every visit: date, practitioner, treatment and area, patch test, products or device settings, reaction, aftercare advice and next steps. Photos, if taken, should be linked to the visit.",
      },
      {
        q: "How long should a salon keep client records?",
        a: "Only as long as needed for treating the client and for handling possible complaints or claims, which can arise years later. Set a written retention period after the last visit, ideally agreed with your insurer or a legal adviser, and delete records once it has passed.",
      },
      {
        q: "Are treatment notes covered by GDPR?",
        a: "Yes. Treatment notes are personal data, and when they include allergies, skin conditions or medication they are special category data under the GDPR and UK GDPR. They need secure storage, restricted access and a clear retention rule.",
      },
      {
        q: "Can I take before-and-after photos on my phone?",
        a: "It is best not to use a personal phone. Use a salon device, store photos directly in the client record and delete them from the device. Ask for consent to take photos and ask separately before using any image for marketing.",
      },
      {
        q: "Do I need to record batch numbers?",
        a: "For pigments, peels and other products where a reaction could be traced back to a specific batch, recording the batch number is good practice. It lets you identify affected clients quickly if a supplier issues a recall.",
      },
    ],
    related: [
      { pageKey: "treatment-documentation", label: "Treatment records in Treatflow" },
      { pageKey: "client-records", label: "Client records" },
      { pageKey: "forms", label: "Digital consultation and consent forms" },
    ],
    sources: [
      {
        label: "EUR-Lex: Regulation (EU) 2016/679 (GDPR)",
        url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      },
      {
        label: "Information Commissioner's Office (ICO)",
        url: "https://ico.org.uk/",
      },
    ],
  },
];
