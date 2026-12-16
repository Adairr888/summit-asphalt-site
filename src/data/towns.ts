// Town pages for /service-areas/<slug>/. Keep copy specific to each town; add real job photos and reviews as they come in.
export type Review = { text: string; name: string; town: string };
export type Town = {
  slug: string;
  name: string;
  region: 'Willamette Valley' | 'Central Oregon' | 'Southern Oregon';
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
    slug: 'eugene', name: 'Eugene', region: 'Willamette Valley',
    nearby: ['Springfield', 'Pleasant Hill', 'Creswell', 'Junction City', 'Veneta', 'Coburg', 'Lowell'],
    hero: 'hero-ranch', heroAlt: 'Freshly paved ranch entrance in Eugene with a white fence',
    intro: 'Eugene is home turf for Summit. Our base is just down the road in Pleasant Hill, so we cover Eugene neighborhoods, the south hills, River Road, Santa Clara and the farm and acreage properties out toward Coburg and Veneta.',
    climate: 'Months of Willamette Valley rain are what break down Eugene driveways: water gets under the asphalt, the base softens and cracks turn into potholes. We build every job on a compacted base with the grade set so water runs off, then keep it sealed with crack filling and seal coating.',
    popular: ['paving', 'seal-coating', 'crack-filling', 'gravel-conversion'],
    review: R.allen,
  },
  {
    slug: 'springfield', name: 'Springfield', region: 'Willamette Valley',
    nearby: ['Eugene', 'Pleasant Hill', 'Thurston', 'Marcola', 'Jasper', 'Lowell'],
    hero: 'seal', heroAlt: 'Summit crew seal coating a Springfield-area driveway',
    intro: 'From Thurston and Gateway to the rural roads out toward Marcola and Jasper, Summit paves, repairs and maintains driveways, lots and private roads all over Springfield.',
    climate: 'Older Springfield driveways often just need help before they need replacing. Crack filling, patching the soft spots and a fresh seal coat can add years of life for a fraction of the cost of new asphalt, and we will tell you straight which one your driveway needs.',
    popular: ['seal-coating', 'patching', 'paving', 'crack-filling'],
    review: R.kimberly,
  },
  {
    slug: 'salem', name: 'Salem', region: 'Willamette Valley',
    nearby: ['Keizer', 'Turner', 'Stayton', 'Silverton', 'Independence', 'Monmouth', 'Dallas'],
    hero: 'paver1', heroAlt: 'Summit crew paving with a paver fed by a dump truck',
    intro: 'Summit covers Salem, Keizer and the farm country around them, from new residential driveways to commercial lots and long private roads out toward Silverton, Stayton and the Polk County hills.',
    climate: 'Salem sees the same long, wet winters as the rest of the valley. A paved surface is only as good as the base under it, so every Salem job starts with grading, drainage and compaction before any asphalt goes down.',
    popular: ['paving', 'commercial', 'seal-coating', 'gravel-conversion'],
  },
  {
    slug: 'corvallis', name: 'Corvallis', region: 'Willamette Valley',
    nearby: ['Albany', 'Philomath', 'Monroe', 'Adair Village', 'Lebanon', 'Tangent'],
    hero: 'new-home', heroAlt: 'New asphalt driveway in front of a newly built home',
    intro: 'Summit paves and maintains driveways, parking areas and private roads in Corvallis, Albany and the rural properties around Philomath, Monroe and Lebanon.',
    climate: 'Plenty of Benton and Linn County properties sit on long gravel drives that turn to mud every winter. Converting to asphalt or chip seal, built on a proper road base, ends the ruts and the constant regrading.',
    popular: ['gravel-conversion', 'paving', 'chip-sealing', 'seal-coating'],
  },
  {
    slug: 'bend', name: 'Bend', region: 'Central Oregon',
    nearby: ['Redmond', 'Sisters', 'Sunriver', 'La Pine', 'Tumalo', 'Prineville', 'Powell Butte'],
    hero: 'hero-valley', heroAlt: 'Fresh asphalt driveway winding through open country',
    intro: 'Summit brings paving, chip seal and seal coating to Bend and the high desert around it, from in-town driveways to acreage and ranch roads out in Tumalo, Deschutes River Woods and toward Sunriver.',
    climate: 'Central Oregon is hard on pavement: big temperature swings, freeze-thaw cycles all winter and strong high-desert sun. That means a well-compacted base, tight drainage and regular crack filling and seal coating matter even more here.',
    popular: ['paving', 'chip-sealing', 'crack-filling', 'seal-coating'],
    review: R.amy,
  },
  {
    slug: 'redmond', name: 'Redmond', region: 'Central Oregon',
    nearby: ['Bend', 'Terrebonne', 'Prineville', 'Powell Butte', 'Sisters', 'Culver'],
    hero: 'ranch-road', heroAlt: 'Crew working on a long rural drive',
    intro: 'Summit serves Redmond, Terrebonne, Powell Butte and the ranch and acreage properties across the area, paving driveways and building long private roads that hold up to trucks and trailers.',
    climate: 'Long rural drives are a Redmond-area staple. Chip seal is often the sweet spot out here: tough, good traction and a lot less per foot than full paving, built on a road base that handles the freeze-thaw cycles.',
    popular: ['chip-sealing', 'private-roads', 'paving', 'gravel-conversion'],
    review: R.amy,
  },
  {
    slug: 'roseburg', name: 'Roseburg', region: 'Southern Oregon',
    nearby: ['Winston', 'Sutherlin', 'Green', 'Myrtle Creek', 'Oakland', 'Glide'],
    hero: 'valley-2', heroAlt: 'Long paved rural driveway near Roseburg',
    intro: 'Summit paves rural driveways, hillside drives and private roads across Roseburg and the Umpqua Valley, out to Winston, Sutherlin, Green and Glide.',
    climate: 'Douglas County hillside drives take a beating from runoff. Grading and drainage come first on every Roseburg job, so water moves off the driveway and stops washing out the edges and base.',
    popular: ['paving', 'gravel-conversion', 'chip-sealing', 'patching'],
  },
  {
    slug: 'medford', name: 'Medford', region: 'Southern Oregon',
    nearby: ['Central Point', 'Ashland', 'Jacksonville', 'Eagle Point', 'Phoenix', 'Talent', 'Grants Pass'],
    hero: 'pothole-after', heroAlt: 'Freshly resurfaced road after pothole repair',
    intro: 'Summit covers Medford and the Rogue Valley, from Central Point and Eagle Point to Jacksonville and Ashland, with paving, repairs and maintenance for homes, ranches and businesses.',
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
