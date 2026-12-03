// BUSINESS FACTS — the one file to edit when the business changes something.
// Name, address, phone, hours, services, reviews, social links, and images
// live here exactly once; the page, the booking form, the footer lists, and
// the JSON-LD schema are all generated from them. Prose lives in copy.js.
// Where each fact came from, and what's still unconfirmed:
// docs/content-brief.md.

import { base } from '$app/paths';

// The wordmark spells NAME in a Latin display face, so the Chinese name sits
// beside it (logo line, page title, schema) rather than inside it.
export const NAME = 'Heidy Spa';
export const NAME_ZH = '养生堂';
// as the Google listing writes it
export const LISTED_NAME = 'Heidy &养生堂 Spa';

export const ADDRESS = {
	street: '35-26 Union St',
	city: 'Flushing',
	region: 'NY',
	zip: '11354',
	geo: { lat: 40.7646588, lng: -73.8282839 },
	// a line under the address: floor, entrance, buzzer
	unitNote: 'Basement level, down the stairs — look for the Heidy sign and the OPEN light.',
	transit: 'About a 10-minute walk from the Flushing–Main St 7 train.'
};
ADDRESS.lines = [ADDRESS.street, `${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.zip}`];
ADDRESS.oneLine = ADDRESS.lines.join(', ');

export const PHONE = {
	display: '(929) 888-3116',
	e164: '+19298883116'
};
PHONE.tel = `tel:${PHONE.e164}`;
PHONE.sms = `sms:${PHONE.e164}`;
// '' while WhatsApp is unconfirmed: hides the WhatsApp links. Set it to
// `https://wa.me/${PHONE.e164.slice(1)}` once they confirm.
PHONE.whatsapp = '';

// Linked from Reviews, Visit and the footer when present; the footer draws
// icons for instagram, facebook and tiktok. None are known yet.
export const SOCIAL = {};

export const LINKS = {
	// the Google Business Profile listing itself (reviews, photos, directions)
	google: 'https://maps.app.goo.gl/7ky9zc3MbygERrDs7',
	directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS.oneLine)}`,
	mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS.oneLine)}&output=embed`
};

// Google rating — a snapshot; update the count now and then.
export const RATING = { score: '4.7', count: 751, source: 'Google', asOf: '2026-12-03' };

// 24-hour "HH:MM"; a close past midnight is fine.
export const HOURS = [
	{
		label: 'Every day',
		days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
		opens: '10:00',
		closes: '01:30'
	}
];
export const HOURS_NOTE = 'Open late, every day. Call ahead to book your time.';

// From the price list on the wall: the tip floor per hour of massage, and
// the hour after which the handwritten late-night rates apply.
export const POLICIES = { tipPerHour: 15, lateFrom: '23:00' };

// Booking calendar. Time slots are generated from HOURS — the form collects
// a request and the business confirms it by message, so these only shape
// what a guest can pick.
export const BOOKING = {
	timeZone: 'America/New_York',
	slotMinutes: 30, // a slot every half hour
	sessionMinutes: 60, // latest start = closing time − this
	leadMinutes: 60, // today, the earliest slot is at least this far out
	daysAhead: 60, // how far ahead guests can book
	// true: the business also comes to the guest (home / hotel). Shows the
	// Out-calls section, its nav links, and the studio-or-out-call choice in
	// the booking form. false hides all of them.
	outcalls: false,
	// true: a demo site — Confirm sends nothing and shows a thank-you that
	// says so. false: Confirm opens WhatsApp (PHONE.whatsapp) with the request.
	demo: true
};

/** "23:00" → "11:00 PM" */
export function formatTime(hhmm) {
	const [h, m] = hhmm.split(':').map(Number);
	return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

// Order here is the order on the menu, in the booking form, and in the
// footer. `group` picks the menu card: 'primary' (the large card) or
// 'secondary' (the side card); card titles are in copy.js → services.
// `prices: [{ min: 60, price: 90 }, …]` shows a price per length (leave out
// `min` for a flat add-on price); leave it empty and the menu shows a Book
// button instead ("call for rates").
export const SERVICES = [
	{
		id: 'body',
		group: 'primary',
		name: 'Body Work',
		note: '全身按摩 · Full-body massage, deep and strong',
		prices: [
			{ min: 30, price: 25 },
			{ min: 60, price: 40 },
			{ min: 90, price: 60 }
		]
	},
	{
		id: 'foot',
		group: 'primary',
		name: 'Foot Rub',
		note: '脚底按摩 · Foot reflexology after a warm soak',
		prices: [{ min: 60, price: 20 }]
	},
	{
		id: 'lymphatic',
		group: 'primary',
		name: 'Lymphatic Massage',
		note: 'Lymphatic drainage massage',
		prices: [{ min: 60, price: 60 }]
	},
	{
		id: 'scraping',
		group: 'secondary',
		name: 'Scraping (Gua Sha)',
		note: '刮痧 · Traditional skin scraping',
		prices: [{ price: 20 }]
	},
	{
		id: 'cupping',
		group: 'secondary',
		name: 'Cupping',
		note: '拔罐 · Glass cups on the back',
		prices: [{ price: 20 }]
	},
	{
		id: 'oils',
		group: 'secondary',
		name: 'Essential Oils',
		note: '精油 · Aromatic oil with your massage',
		prices: [{ price: 20 }]
	}
];

export const serviceById = (id) => SERVICES.find((s) => s.id === id);

// Real Google reviews, quoted verbatim; "…" marks a trim. Names are
// shortened to a first name and initial.
export const REVIEWS = [
	{
		source: 'google',
		name: 'Francis D.',
		text: "It was me and my wife's first time here. We came for the one hour foot massage. The staff was friendly and attentive. Heidy (the owner) was great as well. Offered us water and snacks during our massage and made sure everything was going well. Literally the best foot massage we've ever had. … Left the place with our feet feeling brand new."
	},
	{
		source: 'google',
		name: 'Jason C.',
		text: 'Great foot massages. Strong pressure and great prices. There’s a tv you can watch while massaging or just close your eyes and relax.'
	},
	{
		source: 'google',
		name: 'Som B.',
		text: 'Great massage here! I’ve been coming here for a long time and always have a wonderful experience. The massages are excellent, and the place is always clean, comfortable, and well maintained. Highly recommend!'
	},
	{
		source: 'google',
		name: 'Trifon G.',
		text: 'This place is amazing! The owner is super sweet and checks on you in the first 15 minutes of your massage to make sure it’s to your liking. I always enjoy a strong massage and for sure know how to work out all the kinks in my body. The prices are fantastic as well. … It’s ALWAYS a fantastic massage! Definitely go treat yourself!!'
	},
	{
		source: 'google',
		name: 'Arkei A.',
		text: 'Hidden gem! I’ve been going to Ken for massages for a long time, and the experience is always excellent. He’s professional, knowledgeable, and does a great job targeting areas of tension. I always leave feeling much better than when I arrived. Highly recommended!'
	},
	{
		source: 'google',
		name: 'Warton D.',
		text: "I came with my girlfriend based on the great Google reviews and I was blown away. I got a 30 minute foot massage and a 60 minute back massage and had one of the best massages I've ever had from Can. He was incredibly knowledgeable and helped fix my tennis shoulder pains. The pricing was very reasonable as well! Would recommend"
	},
	{
		source: 'google',
		name: 'Jessica D.',
		text: 'I’ve been here at least 3x times with my friends and also by myself! … The owner is very sweet and hospitable and I would say all the massage therapists I’ve had were excellent! I have a desk job and take ballet class very often so I love coming here to relax! I usually fall asleep in the middle of the massage and leave very happy.'
	},
	{
		source: 'google',
		name: 'Lindsay R.',
		text: "Went today for the first time. I am a singer and just did 8 shows in a row. Needless to say my feet were tired. The massage was amazing!! Thank you Lewis. I will definitely be returning soon. … It's clean and relaxing. I got 30 minute foot And 30 minutes body work. Both were amazing. Next time I will do full body!"
	}
];

// The business's own photo (about) and free-license stock — sources and
// licenses in static/assets/images/README.md.
const ASSETS = `${base}/assets`;
const IMG = `${ASSETS}/images`;
export const IMAGES = {
	// the logo mark, an SVG used as a CSS mask so the page can colour it per
	// background (keep the business's original logo file in docs/brand/)
	logoMark: `${ASSETS}/brand/logo-mark.svg`,
	hero: `${IMG}/hero.jpg`,
	about: `${IMG}/about.jpg`,
	outcalls: `${IMG}/feature.jpg`,
	details: [1, 2, 3, 4].map((n) => `${IMG}/detail-${n}.jpg`)
};

// The reviews wall: written reviews and still-life photos in one masonry.
// `i` indexes REVIEWS / IMAGES.details; `ratio` follows each photo's own
// orientation.
export const FEED = [
	{ kind: 'review', i: 0 },
	{ kind: 'photo', i: 0, ratio: '2 / 3' },
	{ kind: 'review', i: 1 },
	{ kind: 'review', i: 2 },
	{ kind: 'review', i: 3 },
	{ kind: 'photo', i: 1, ratio: '4 / 5' },
	{ kind: 'review', i: 4 },
	{ kind: 'photo', i: 2, ratio: '1 / 1' },
	{ kind: 'review', i: 5 },
	{ kind: 'review', i: 6 },
	{ kind: 'photo', i: 3, ratio: '1 / 1' },
	{ kind: 'review', i: 7 }
];

// LocalBusiness structured data, generated from the facts above.
export const SCHEMA = {
	'@context': 'https://schema.org',
	// the closest schema.org type: DaySpa, BeautySalon, NailSalon, HairSalon,
	// HealthAndBeautyBusiness, or plain LocalBusiness
	'@type': 'HealthAndBeautyBusiness',
	name: `${NAME} ${NAME_ZH}`,
	alternateName: LISTED_NAME,
	description: 'Deep, strong body massage, foot reflexology, cupping and gua sha in a basement spa on Union St in Flushing, Queens. Open every day until 1:30 AM; call to book.',
	priceRange: '$',
	telephone: PHONE.e164,
	address: {
		'@type': 'PostalAddress',
		streetAddress: ADDRESS.street,
		addressLocality: ADDRESS.city,
		addressRegion: ADDRESS.region,
		postalCode: ADDRESS.zip,
		addressCountry: 'US'
	},
	geo: { '@type': 'GeoCoordinates', latitude: ADDRESS.geo.lat, longitude: ADDRESS.geo.lng },
	hasMap: LINKS.google,
	sameAs: Object.values(SOCIAL).map((s) => s.url),
	openingHoursSpecification: HOURS.map((h) => ({
		'@type': 'OpeningHoursSpecification',
		dayOfWeek: h.days,
		opens: h.opens,
		closes: h.closes
	}))
};
