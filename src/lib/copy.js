// PAGE COPY — the sentences on the page, section by section (English, plus
// the Chinese the business uses on its own signs).
// Facts (phone, address, hours, services, rating, reviews) come from
// business.js; anything here that mentions one is derived, not retyped.
// Voice: write it in the business's own voice — take the adjectives from
// their Google Business Profile description and social bios, and note the
// voice in docs/content-brief.md.
// Heidy Spa: plain, warm and direct — deep,
// strong massage that relieves pain and stress, fair prices, open late.

import { NAME, NAME_ZH, ADDRESS, PHONE, RATING, HOURS, POLICIES, BOOKING, serviceById, formatTime } from '$lib/business.js';

const openDaily = HOURS.reduce((n, h) => n + h.days.length, 0) === 7;
const closes = formatTime(HOURS[0].closes); // "1:30 AM"
const footPrice = `$${serviceById('foot').prices[0].price}`;
const names = (...ids) => ids.map((id) => serviceById(id).name).join(' · ');

export const COPY = {
	announcement: {
		text: `Open every day until ${closes} · Call to book`,
		// phones: one line
		short: `Open till ${closes} · Call`,
		cta: PHONE.display
	},
	nav: [
		{ label: 'About', href: '#about' },
		{ label: 'Reviews', href: '#reviews' },
		{ label: 'Services', href: '#services' },
		{ label: 'Visit', href: '#visit' },
		// hidden automatically when BOOKING.outcalls is false
		{ label: 'Out-calls', href: '#outcalls' }
	],
	book: 'Book an Appointment',
	bookShort: 'Book',
	// small spaced line under the header wordmark
	logoSub: `${NAME_ZH} · ${ADDRESS.city.toUpperCase()}`,
	hero: {
		// the two giant display lines in the hero (keep each short)
		line1: 'Deep pressure,',
		line2: 'open late.',
		eyebrow: `${NAME_ZH} · ${ADDRESS.city}, ${ADDRESS.region}`,
		sub: `Strong, deep body work and ${footPrice} hour-long foot rubs in the heart of ${ADDRESS.city} — made to work out pain, stress and tight muscles. Open every day until ${closes}.`,
		view: 'See Services',
		// visually hidden SEO H1
		h1: `${NAME} ${NAME_ZH} — Massage in ${ADDRESS.city}, ${ADDRESS.region}`,
		imageAlt: 'A therapist rubbing a client’s foot on a towel-draped lap',
		// proof points under the hero buttons (the first links to Google)
		trust: [`${RATING.score} on ${RATING.source} · ${RATING.count} reviews`, `Open daily till ${closes}`, 'Foot and body massage']
	},
	about: {
		eyebrow: `About ${NAME}`,
		title: 'Massage that works out the knots.',
		paragraphs: [
			`${NAME} ${NAME_ZH} is a massage spa down the stairs at ${ADDRESS.street} in ${ADDRESS.city}, run by owner Heidy and the team. Our methods are deep and hard on purpose — to relieve pain, stress and the tension you carry around all week.`,
			'Tell us where it hurts and how much pressure you like. Foot rubs start with a warm soak; body work moves from the shoulders and back down to the legs. Your therapist checks in on the pressure as they go.',
			`We keep it simple: honest work at fair prices, every day until ${closes}. Come after work, after a show, or after a long day on your feet.`
		],
		quote: '“Deep, hard massage — to relieve your pain and stress.”',
		cta: 'Plan Your Visit',
		imageAlt: 'Heidy Spa’s reception corner: a vase of fresh flowers on the table, red chairs and a shelf of gold ornaments',
		stats: [
			{ stat: `${RATING.score}★`, label: `${RATING.source} rating` },
			{ stat: String(RATING.count), label: `${RATING.source} reviews` },
			{ stat: footPrice, label: 'Hour-long foot rub' },
			openDaily ? { stat: '7', label: 'Days a week' } : { stat: closes, label: 'Open late' }
		]
	},
	marquee: ['Deep pressure, open late', names('body', 'foot', 'cupping', 'scraping'), `${ADDRESS.street}, ${ADDRESS.city}`],
	reviews: {
		eyebrow: 'Guest reviews',
		title: 'In their words',
		rating: `${RATING.score} on ${RATING.source} · ${RATING.count} reviews`,
		google: 'Read All Reviews on Google',
		srGoogle: 'Review from Google'
	},
	services: {
		eyebrow: '价目表 · Price list',
		title: 'Services',
		// titles of the two menu cards (SERVICES `group` in business.js)
		primaryTitle: 'Massage',
		secondaryTitle: 'Add-ons',
		// shown in the price column for any service without `prices` yet
		noPrice: 'Call for rates',
		ratesNote: `Tip is at least $${POLICIES.tipPerHour} for each hour of massage. After ${formatTime(POLICIES.lateFrom)}, late-night rates apply (tip included) — ask when you call.`,
		outcallsNote: 'Prefer to stay in? Most services are also available as an out-call.',
		outcallsLink: 'About out-calls'
	},
	visit: {
		eyebrow: 'Visit',
		title: `Find us in ${ADDRESS.city}`,
		directions: 'Get Directions',
		labels: { call: 'Call to book', whatsapp: 'WhatsApp', instagram: 'Instagram' },
		hoursTitle: 'Hours',
		bookOnline: 'Book an Appointment',
		text: 'Call Us'
	},
	// only shown when BOOKING.outcalls is true
	outcalls: {
		eyebrow: 'Out-calls',
		title: 'We’ll come to you.',
		body: `Can’t make it to ${ADDRESS.city}? Book an out-call and ${NAME} comes to your home or hotel.`,
		perks: ['Home and hotel visits', 'Send your address or hotel with a preferred time'],
		claim: 'Book an Out-call',
		whatsapp: 'Message on WhatsApp',
		reassurance: 'Travel times and availability vary — we’ll confirm by phone.',
		imageAlt: 'A client lying face-down with hot stones along her spine'
	},
	footer: {
		tagline: 'Deep pressure, open late.',
		servicesTitle: 'Services',
		studioTitle: 'Spa',
		studio: [
			{ label: 'About', href: '#about' },
			{ label: 'Reviews', href: '#reviews' },
			{ label: 'Services', href: '#services' },
			{ label: 'Visit', href: '#visit' },
			{ label: 'Out-calls', href: '#outcalls' }
		],
		visitTitle: 'Visit',
		hoursTitle: 'Hours',
		legal: `© ${new Date().getFullYear()} ${NAME} ${NAME_ZH}. All rights reserved.`,
		// a one-line note the business's field needs (health, results), or ''
		disclaimer: 'Therapeutic massage only — no sexual services. Please keep your underwear on during body work.'
	},
	booking: {
		steps: ['Service', 'Date & time', 'Your details'],
		back: 'Back',
		close: 'Close',
		// step 1
		serviceTitle: 'Choose a service',
		where: 'Where would you like your session?',
		whereStudio: 'At the spa',
		whereStudioNote: `${ADDRESS.street}, ${ADDRESS.city}`,
		whereOutcall: 'Out-call',
		whereOutcallNote: 'Your home or hotel',
		ratesByText: 'Rates by text',
		// step 2
		dateTitle: 'Pick a date & time',
		// keep these two in line with BOOKING.timeZone in business.js
		timezone: 'Times are shown in New York time (ET).',
		tzShort: 'New York time (ET)',
		prevWeek: 'Previous week',
		nextWeek: 'Next week',
		prevMonth: 'Previous month',
		nextMonth: 'Next month',
		showMonth: 'Show the full month',
		showWeek: 'Show one week',
		today: 'Today',
		tomorrow: 'Tomorrow',
		periods: { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening' },
		noAvailability: 'No availability',
		// step 3
		detailsTitle: 'Your details',
		name: 'Full name',
		phone: 'Phone',
		phonePlaceholder: '(555) 555-5555',
		email: 'Email (optional)',
		emailPlaceholder: 'name@example.com',
		address: 'Address or hotel',
		addressPlaceholder: 'Street, apt / hotel and room number',
		notes: 'Notes (optional)',
		notesPlaceholder: 'Pressure (strong, medium, light), sore spots, anything to avoid…',
		notesLeft: (n) => `${n} character${n === 1 ? '' : 's'} left`,
		errName: 'Please tell us your name.',
		errPhone: 'Please enter a 10-digit US phone number we can text.',
		errEmail: 'Please check your email address.',
		errAddress: 'Please add the address or hotel for your out-call.',
		fine: BOOKING.demo
			? 'This is a preview of the booking form: nothing is sent or charged.'
			: 'We’ll confirm your time by phone. Nothing is charged online.',
		confirm: 'Confirm Booking',
		// summary panel
		summaryTitle: 'Appointment summary',
		edit: 'Edit',
		pickService: 'No service chosen yet',
		pickTime: 'Date & time not chosen yet',
		// after Confirm
		doneTitle: BOOKING.demo ? 'Thank you!' : 'Almost done!',
		doneBody: BOOKING.demo
			? `This booking form is a preview, so no request was sent. To book now, call ${PHONE.display}.`
			: 'WhatsApp is open with your booking request — tap send and we’ll call or text to confirm your time.',
		doneFallback: 'WhatsApp didn’t open?',
		doneFallbackLink: 'Open it here',
		// the message the studio receives; `r` is the finished request
		message: (r) =>
			[
				`Hi ${NAME}! I’d like to book an appointment.`,
				'',
				`Service: ${r.service}`,
				`When: ${r.when}`,
				`Where: ${r.where}`,
				'',
				`Name: ${r.name}`,
				`Phone: ${r.phone}`,
				r.email ? `Email: ${r.email}` : null,
				r.notes ? `Notes: ${r.notes}` : null
			]
				.filter((line) => line !== null)
				.join('\n')
	},
	seo: {
		// "<Name> | <what it is> in <neighbourhood>, <city>" — under ~60 characters
		title: `${NAME} ${NAME_ZH} | Massage in ${ADDRESS.city}, ${ADDRESS.region}`,
		// ~150 characters: services, place, proof, how to book
		description: `Deep body work, ${footPrice} foot rubs, cupping and gua sha at ${ADDRESS.street}, ${ADDRESS.city}. ${RATING.score}★ on ${RATING.source}. Open daily till ${closes}. Call ${PHONE.display}.`
	}
};
