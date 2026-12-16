// Town pages for /service-areas/<slug>/. Keep copy specific to each town; add real job photos and reviews as they come in.
export type Review = { text: string; name: string; town: string };
export type Town = {
  slug: string;
  name: string;
  region: 'Western Oregon' | 'Central Oregon' | 'Southern Oregon';
  nearby: string[];
  hero: string; // image name in /public/images (webp)
  heroAlt: string;
  intro: string;
  climate: string;
  popular: string[]; // service ids from the services page, most relevant first
  review?: Review;
};

const R = {
  brandon: { text: 'Summit Asphalt paved an area in front of our shop and they did an amazing job! Great team! They listened to me when I had issues without any attitude. Very professional!', name: 'Brandon', town: 'Cottage Grove' },
  kimberly: { text: 'Everyone I spoke with were extremely nice and patiently answered all my questions. The young man who came out to seal the driveway was so nice, noticed places in the driveway that needed to be patched, and did that before I could even ask. He did an absolutely amazing job!', name: 'Kimberly Light', town: 'Springfield' },
  allen: { text: 'Summit Asphalt did an excellent job! The work was done in a timely fashion and was cost effective. I would highly recommend them.', name: 'Allen Olson', town: 'Pleasant Hill' },
  amy: { text: 'Great price, wonderful experienced crew, made us so glad we chose Summit!', name: 'Amy Lamb', town: 'Prineville' },
};

export const towns: Town[] = [
  {
    slug: 'eugene', name: 'Eugene', region: 'Western Oregon',
    nearby: ['Springfield', 'Pleasant Hill', 'Creswell', 'Cottage Grove', 'Junction City', 'Veneta', 'Coburg', 'Lowell'],
    hero: 'hero-ranch', heroAlt: 'Freshly paved ranch entrance in Eugene with a white fence',
    intro: 'Eugene and Springfield are home turf for Summit. Our base is just down the road in Pleasant Hill, so we cover Eugene neighborhoods, the south hills, River Road and Santa Clara, Springfield from Thurston to Gateway, and the farm and acreage properties out toward Coburg, Veneta, Marcola and Jasper.',
    climate: 'Months of Willamette Valley rain are what break down Eugene driveways: water gets under the asphalt, the base softens and cracks turn into potholes. We build every job on a compacted base with the grade set so water runs off, then keep it sealed with crack filling and seal coating.',
    popular: ['paving', 'seal-coating', 'crack-filling', 'gravel-conversion'],
    review: R.allen,
  },
  {
    slug: 'salem', name: 'Salem', region: 'Western Oregon',
    nearby: ['Keizer', 'Silverton', 'Stayton', 'Turner', 'Woodburn', 'Independence', 'Monmouth', 'Dallas'],
    hero: 'paver1', heroAlt: 'Summit crew paving with a paver fed by a dump truck',
    intro: 'Summit covers Salem, Keizer and the farm country around them, from new residential driveways to commercial lots and long private roads out toward Silverton, Stayton and the Polk County hills.',
    climate: 'Salem sees the same long, wet winters as the rest of the valley. A paved surface is only as good as the base under it, so every Salem job starts with grading, drainage and compaction before any asphalt goes down.',
    popular: ['paving', 'commercial', 'seal-coating', 'gravel-conversion'],
  },
  {
    slug: 'corvallis', name: 'Corvallis', region: 'Western Oregon',
    nearby: ['Albany', 'Philomath', 'Lebanon', 'Monroe', 'Tangent', 'Adair Village'],
    hero: 'new-home', heroAlt: 'New asphalt driveway in front of a newly built home',
    intro: 'Summit paves and maintains driveways, parking areas and private roads in Corvallis, Albany and the rural properties around Philomath, Monroe and Lebanon.',
    climate: 'Plenty of Benton and Linn County properties sit on long gravel drives that turn to mud every winter. Converting to asphalt or chip seal, built on a proper road base, ends the ruts and the constant regrading.',
    popular: ['gravel-conversion', 'paving', 'chip-sealing', 'seal-coating'],
  },
  {
    slug: 'bend', name: 'Bend', region: 'Central Oregon',
    nearby: ['Sunriver', 'La Pine', 'Sisters', 'Tumalo', 'Deschutes River Woods', 'Three Rivers'],
    hero: 'hero-valley', heroAlt: 'Fresh asphalt driveway winding through open country',
    intro: 'Summit brings paving, chip seal and seal coating to Bend and the south end of Central Oregon, from in-town driveways to acreage and ranch roads in Tumalo, Deschutes River Woods, Sunriver, La Pine and Sisters.',
    climate: 'Central Oregon is hard on pavement: big temperature swings, freeze-thaw cycles all winter and strong high-desert sun. That means a well-compacted base, tight drainage and regular crack filling and seal coating matter even more here.',
    popular: ['paving', 'chip-sealing', 'crack-filling', 'seal-coating'],
  },
  {
    slug: 'redmond', name: 'Redmond', region: 'Central Oregon',
    nearby: ['Terrebonne', 'Prineville', 'Powell Butte', 'Crooked River Ranch', 'Culver', 'Madras'],
    hero: 'ranch-road', heroAlt: 'Crew working on a long rural drive',
    intro: 'Summit serves Redmond and the north end of Central Oregon, from Terrebonne and Crooked River Ranch to Powell Butte, Prineville and Madras, paving driveways and building long private roads that hold up to trucks and trailers.',
    climate: 'Long rural drives are a Redmond-area staple. Chip seal is often the sweet spot out here: tough, good traction and a lot less per foot than full paving, built on a road base that handles the freeze-thaw cycles.',
    popular: ['chip-sealing', 'private-roads', 'paving', 'gravel-conversion'],
    review: R.amy,
  },
  {
    slug: 'roseburg', name: 'Roseburg', region: 'Western Oregon',
    nearby: ['Sutherlin', 'Winston', 'Myrtle Creek', 'Oakland', 'Glide', 'Canyonville'],
    hero: 'valley-2', heroAlt: 'Long paved rural driveway near Roseburg',
    intro: 'Summit paves rural driveways, hillside drives and private roads across Roseburg and the Umpqua Valley, from Sutherlin and Oakland down to Winston, Myrtle Creek and Canyonville, and up the North Umpqua to Glide.',
    climate: 'Douglas County hillside drives take a beating from runoff. Grading and drainage come first on every Roseburg job, so water moves off the driveway and stops washing out the edges and base.',
    popular: ['paving', 'gravel-conversion', 'chip-sealing', 'patching'],
  },
  {
    slug: 'medford', name: 'Medford', region: 'Southern Oregon',
    nearby: ['Central Point', 'Ashland', 'Jacksonville', 'Eagle Point', 'Phoenix', 'Talent', 'White City', 'Grants Pass'],
    hero: 'pothole-after', heroAlt: 'Freshly resurfaced road after pothole repair',
    intro: 'Summit covers Medford and the Rogue Valley, from Central Point, White City and Eagle Point to Jacksonville, Talent and Ashland, plus Grants Pass, with paving, repairs and maintenance for homes, ranches and businesses.',
    climate: 'Hot, dry Rogue Valley summers bake asphalt and fade it to gray, which opens it up to cracking. Seal coating and crack filling on a regular schedule protect the surface and keep a driveway or lot looking sharp.',
    popular: ['seal-coating', 'crack-filling', 'paving', 'commercial'],
  },
];

export const serviceInfo: Record<string, { title: string; text: string; href: string }> = {
  paving: { title: 'Asphalt paving', text: 'New driveways, parking areas and private roads on a compacted base.', href: '/services/#paving' },
  'chip-sealing': { title: 'Chip seal', text: 'Tough, lower-cost surface for long rural drives and ranch roads.', href: '/services/#chip-sealing' },
  'seal-coating': { title: 'Seal coating', text: 'Protect your asphalt and bring back the deep black finish.', href: '/services/#seal-coating' },
  'crack-filling': { title: 'Crack filling', text: 'Hot rubberized fill that keeps water out of the base.', href: '/services/#crack-filling' },
  patching: { title: 'Patching and potholes', text: 'Failed spots cut out, filled and compacted for good.', href: '/services/#patching' },
  'gravel-conversion': { title: 'Gravel, millings and grading', text: 'Road base, millings and drainage that end mud and ruts.', href: '/services/#gravel-conversion' },
  commercial: { title: 'Commercial lots', text: 'Paving, repairs and maintenance for business and HOA lots.', href: '/services/#paving' },
  'private-roads': { title: 'Private roads', text: 'Paved and chip-sealed roads built for trucks and trailers.', href: '/services/#chip-sealing' },
};
