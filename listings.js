/* Shared 30-location Irish scouting catalogue — curated by Sprout the Scout */
window.OWNER_FEE = 0.10;
window.PROD_FEE = 0.15;
window.MIN_FEE = 75;
window.MIN_HOURS = 3;

window.fmt = n => '€' + Math.round(n).toLocaleString('en-IE');
window.ownerGets = v => v * (1 - window.OWNER_FEE);
window.serviceFee = v => Math.max(window.MIN_FEE, v * window.PROD_FEE);
window.djangoTake = v => v * window.OWNER_FEE + window.serviceFee(v);
window.tierOf = (v, days) => (days >= 2 || v > 2500) ? 'Large / Multi-Day' : 'Standard';
window.durTxt = (days, hrs) => days > 1 ? `${days}d × ${hrs}h (${days * hrs}h)` : `${hrs} hrs`;
window.rateOf = (l, kind) => kind === 'Stills' ? l.stills : l.film;
window.esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));

window.LISTINGS = [
  /* ==================== 1. CLIFF & COASTAL (5) ==================== */
  {
    id: 'cliff_clare',
    name: 'Kilkee Sea-Cliff Glass House',
    area: 'Moveen, Kilkee',
    county: 'Clare',
    province: 'Munster',
    style: 'Cliff & Coastal',
    era: '2022 Contemporary Stone & Glass',
    sqm: 215,
    beds: 3,
    ceilings: '3.2m cedar-lined living · 2.7m bedrooms',
    film: 290,
    stills: 145,
    deposit: 1200,
    host: 'Róisín & Eoin D.',
    hostRole: 'Architect-owners',
    responseTime: 'Usually replies within 2 hours',
    rooms: 'Cliff-edge glass living room, stone-island kitchen, 3 ocean bedrooms, wraparound limestone terrace',
    crew: 35,
    parking: 'Gravel forecourt for 5 tech vans + field overflow',
    power: '3-phase 63A supply + external weatherproof commando socket',
    access: 'Step-free ground-floor sliding doors (2.4m opening) straight from drive',
    sound: 'Isolated Atlantic headland — zero road traffic; triple-glazed acoustic frames cut wind roar indoors',
    light: 'Full west & north-west Atlantic exposure · dramatic storm light and late evening ocean sunsets',
    nearby: '55 min from Troy Studios Limerick · 20 min from Kilkee crew hotels',
    tags: ['Sea cliff', 'Floor-to-ceiling glass', 'Wild Atlantic Way', 'Architectural'],
    summary: 'Built from local Clare dry-stone and marine-grade steel right on a 60-metre Atlantic cliff brow. Gives camera crews uninterrupted ocean and cliff-stack sightlines from every principal room without stepping outdoors in rough weather.',
    photos: [
      { src: 'img/loc/cliff_clare_1.jpg', label: 'Cliff Exterior', caption: 'Wide cliff-top elevation above Atlantic surf with limestone terrace and grassy headland.' },
      { src: 'img/loc/cliff_clare_2.jpg', label: 'Cliff Living Room', caption: 'Corner glazing framing the sea cliffs, dry-stone chimney breast, cast-iron stove and cedar ceiling.' },
      { src: 'img/loc/cliff_clare_3.jpg', label: 'Ocean Kitchen & Dining', caption: 'Stone-clad island and 8-seat oak dining table with direct sightline along the Clare cliff coastline.' },
      { src: 'img/loc/cliff_clare_4.jpg', label: 'Principal Bedroom', caption: 'Exposed Clare rubble-stone feature wall and corner cliff window with limestone flag floors.' }
    ],
    roomSpecs: [
      ['Glass Living Pavilion', '8.4m × 5.6m', '270° cliff & ocean background; room for dolly track along south wall'],
      ['Kitchen & Dining Space', '7.2m × 4.8m', 'Working island sink/hob facing cliffs; pendant lights removable on request'],
      ['Principal Cliff Bedroom', '4.8m × 4.2m', 'Corner frameless window looking down coast; blackout blinds hidden in pelmet'],
      ['Cliffside Terrace & Lawn', '2 acres', 'Fenced setback 8m from cliff edge; safety harness anchor points installed']
    ],
    rules: [
      'Strict safety perimeter beyond the dry-stone terrace wall near the cliff edge (spotter required for exterior crane/drone work).',
      'Protective neoprene mats required under tripod spikes and lighting stands on limestone flags.',
      'Utility room off kitchen available as warm hair/makeup & camera prep room.'
    ]
  },
  {
    id: 'cottage',
    name: 'Malin Head Atlantic Cottage',
    area: 'Ballygorman, Malin Head',
    county: 'Donegal',
    province: 'Ulster',
    style: 'Cliff & Coastal',
    era: '1890s Whitewashed Coastal Cottage',
    sqm: 88,
    beds: 2,
    ceilings: '2.4m exposed timber rafters',
    film: 120,
    stills: 65,
    deposit: 500,
    host: 'Pádraig M.',
    hostRole: 'Local fisherman & homeowner',
    responseTime: 'Usually replies within 4 hours',
    rooms: 'Turf-hearth sitting room, green-dresser cottage kitchen, 2 raftered bedrooms, 3 acres of headland',
    crew: 25,
    parking: 'Hardcore field apron for 6 vehicles + boreen turning bay',
    power: 'Single-phase domestic + flat gravel pad for silenced generator',
    access: 'Ground-floor cottage (82cm traditional timber doorway) + stone yard',
    sound: 'Remote Inishowen headland — distant surf and seabirds only, no flightpath',
    light: 'Crisp northern coastal light; deep-set sash reveals create natural painterly contrast',
    nearby: '35 min from Buncrana · 55 min from Derry airport & crew base',
    tags: ['Coastal', 'Traditional cottage', 'Wild Atlantic Way', 'Turf hearth'],
    summary: 'An authentic limewashed stone fisherman\'s cottage enclosed by dry-stone walls above Ireland\'s northernmost rocky coast. Unspoiled by modern PVC — retains real green timber sash windows, flagstone floors, working turf fire and open Atlantic views.',
    photos: [
      { src: 'img/cottage.jpg', label: 'Headland Exterior', caption: 'Whitewashed Donegal stone cottage in dry-stone walls with Atlantic cliffs and surf behind.' },
      { src: 'img/loc/cottage_2.jpg', label: 'Turf Hearth Parlour', caption: 'Working cast-iron turf fireplace, limewashed stone walls, green sash window and flagstone floor.' },
      { src: 'img/loc/cottage_3.jpg', label: 'Cottage Kitchen', caption: 'Original sage-green timber dresser, Belfast sink, scrubbed pine table and range alcove.' },
      { src: 'img/loc/cottage_4.jpg', label: 'Raftered Bedroom', caption: 'Iron bedstead beneath exposed timber rafters with ocean headland view.' },
      { src: 'img/loc/cottage_5.jpg', label: 'Coastal Boreen', caption: 'Gravel track past the cottage gable leading directly toward the Donegal sea cliffs.' }
    ],
    roomSpecs: [
      ['Hearth Sitting Room', '4.4m × 3.9m', 'Working turf fire; deep stone walls hold natural cool tone on camera'],
      ['Cottage Kitchen', '4.2m × 3.6m', 'Freestanding pine table easily moved for tight 2-camera setups'],
      ['East Sea Bedroom', '3.8m × 3.4m', 'Pitched timber ceiling (2.6m ridge) ideal for period & rural dramas'],
      ['Stone Yard & Headland', '3 acres', 'Private boreen and dry-stone fields included in location fee']
    ],
    rules: [
      'Real turf fires welcome in the main hearth (seasoned Donegal turf supplied on site).',
      'Neighbouring sheep graze the outer headland — gates must stay latched between vehicle moves.',
      'Detached stone shed beside yard available for rain cover, cases and catering.'
    ]
  },
  {
    id: 'cliff_cork',
    name: 'Mizen Head Cliffside Keeper\'s House',
    area: 'Goleen, Mizen Peninsula',
    county: 'Cork',
    province: 'Munster',
    style: 'Cliff & Coastal',
    era: '1905 Former Coastguard & Keeper\'s House',
    sqm: 142,
    beds: 3,
    ceilings: '2.65m downstairs · 2.5m upstairs',
    film: 195,
    stills: 95,
    deposit: 800,
    host: 'Colm & Maeve H.',
    hostRole: 'Marine restorer & writer',
    responseTime: 'Usually replies within 3 hours',
    rooms: 'Timber cliff-watch sunroom, weathered blue range kitchen, parlour, 3 bedrooms, walled cliff walk',
    crew: 28,
    parking: 'Private coastal lane lay-by for 4 vans + village hall base 1.2 km away',
    power: 'Single-phase 40A + external generator cable hatch into scullery',
    access: 'Stone-walled courtyard gate (1.3m wide) + ground-floor storm porch',
    sound: 'Authentic coastal wind & wave atmosphere; sheltered lee-side courtyard for dialogue',
    light: '270° glazed watch-room catches dawn-to-dusk maritime sky over West Cork cliffs',
    nearby: '25 min from Schull · 1 hr 45 min from Cork City & airport',
    tags: ['Sea cliff', 'Lighthouse keeper', 'Maritime', 'Weathered patina'],
    summary: 'Salt-weathered two-storey whitewashed coastguard dwelling standing behind a low stone wall directly above sheer West Cork cliffs. Features an extraordinary peeling-paint timber lookout room and faded blue maritime kitchen.',
    photos: [
      { src: 'img/loc/cliff_cork_1.jpg', label: 'Cliff Brow Exterior', caption: 'Two-storey whitewashed keeper\'s house behind stone sea wall on rocky Mizen cliffs.' },
      { src: 'img/loc/cliff_cork_2.jpg', label: 'Cliff-Watch Sunroom', caption: 'Weathered painted tongue-and-groove lookout room with wraparound glazing over the waves.' },
      { src: 'img/loc/cliff_cork_3.jpg', label: 'Maritime Range Kitchen', caption: 'Distressed blue cupboards, cream solid-fuel cooker and deep ocean-facing sash window.' },
      { src: 'img/loc/cliff_cork_4.jpg', label: 'Headland Bedroom', caption: 'Scuffed painted floorboards, iron bedframe and open casement looking toward distant lighthouse.' }
    ],
    roomSpecs: [
      ['Timber Watch Sunroom', '5.0m × 2.8m', 'Unmatched 180° sea-cliff backdrop; authentic flaking salt-air paint patina'],
      ['Maritime Kitchen', '4.6m × 4.0m', 'Original flagstone floor and distressed blue joinery — zero set dressing needed'],
      ['Upstairs Cliff Bedroom', '4.4m × 3.8m', 'Inward-opening casement window framing rocky headland and lighthouse'],
      ['Walled Cliff Path', '60m frontage', ' waist-high dry-stone wall borders the cliff top for safe camera positions']
    ],
    rules: [
      'Please do not repaint or sand weathered interior woodwork — productions book this house specifically for its natural salt patina.',
      'High-wind call days (>65 km/h gusts) restrict exterior lighting stands on the outer cliff side.',
      'Dry cellar store available for camera cases and wet-weather gear.'
    ]
  },
  {
    id: 'achill_cliff',
    name: 'Keem Bay Cliff Boathouse',
    area: 'Dooagh, Achill Island',
    county: 'Mayo',
    province: 'Connacht',
    style: 'Cliff & Coastal',
    era: '1910 Stone Boathouse (Converted 2019)',
    sqm: 105,
    beds: 2,
    ceilings: '4.6m open pitch to dark timber trusses',
    film: 175,
    stills: 90,
    deposit: 750,
    host: 'Seán Ó C.',
    hostRole: 'Boatbuilder & surf photographer',
    responseTime: 'Usually replies within 3 hours',
    rooms: 'Arched cliff-window main hall, slate-and-driftwood galley kitchen, mezzanine loft bedroom',
    crew: 20,
    parking: 'Cliff track turning bay for 3 vans; main unit parking 400m up headland road',
    power: 'Single-phase + solar battery bank (silent off-grid backup for LED lighting)',
    access: 'Steep 90m stone track (4×4 vehicle access for heavy cases right to the door)',
    sound: 'Completely isolated cove — dramatic crashing surf outside, thick 60cm stone walls inside',
    light: 'Giant arched former boat-launch window acts as a soft north-facing coastal light box',
    nearby: '55 min from Westport crew hotels · bridge access onto Achill Island (no ferry needed)',
    tags: ['Cliff boathouse', 'Achill Island', 'Stone & timber', 'Thriller / indie'],
    summary: 'A dark Mayo sandstone boathouse wedged into the steep green cliff face above Keem headland. Inside, a tall arched window drops straight to Atlantic surf — tailor-made for thrillers, moody commercials and fashion editorials.',
    photos: [
      { src: 'img/loc/achill_cliff_1.jpg', label: 'Headland Exterior', caption: 'Stone boathouse with corrugated dark roof clinging to steep green Mayo sea cliffs.' },
      { src: 'img/loc/achill_cliff_2.jpg', label: 'Arched Cliff Hall', caption: 'Exposed stone interior with tall arched window over crashing cove, stove and leather armchairs.' },
      { src: 'img/loc/achill_cliff_3.jpg', label: 'Slate Galley Kitchen', caption: 'Limewashed stone, Welsh-slate worktop, Belfast sink and ocean sash window.' },
      { src: 'img/loc/achill_cliff_4.jpg', label: 'Timber Mezzanine Loft', caption: 'Elevated sleeping gallery under heavy dark rafters with gable cliff view — great high camera angle.' }
    ],
    roomSpecs: [
      ['Main Boathouse Hall', '6.8m × 4.9m', 'Mezzanine balcony gives instant overhead/high-angle master shot of main room'],
      ['Galley Kitchen', '3.6m × 2.5m', 'Textured limewash, brass taps and raw stone walls'],
      ['Sleeping Mezzanine', '4.9m × 3.4m', 'Open timber balustrade overlooking main room + sea-cliff gable window'],
      ['Cliff Ledge & Path', '0.5 acre', 'Dramatic steep green mountain-meets-sea backdrop on all sides']
    ],
    rules: [
      'Host provides 4×4 shuttle up and down the final 90m stone track for heavy grip & lighting carts.',
      'Max 20 crew indoors at one time due to mezzanine layout.',
      'Wood-burning stove ready to light for atmospheric interior takes.'
    ]
  },
  {
    id: 'copper_coast',
    name: 'Dunabrattin Cliff Fisherman\'s Cottage',
    area: 'Bunmahon, Copper Coast',
    county: 'Waterford',
    province: 'Munster',
    style: 'Cliff & Coastal',
    era: '1870s Ochre Lime-Rendered Cottage',
    sqm: 82,
    beds: 2,
    ceilings: '2.35m painted beam ceilings',
    film: 115,
    stills: 60,
    deposit: 500,
    host: 'Bridie W.',
    hostRole: 'Retired teacher & potter',
    responseTime: 'Usually replies within 5 hours',
    rooms: 'Open-hearth parlour with half-door, country kitchen, 2 cottage bedrooms, cliff-top stone garden',
    crew: 22,
    parking: 'Gravel lane & field gate space for 5 vans right outside stone wall',
    power: 'Single-phase domestic + easy external cable run through half-door',
    access: 'Level gravel lane right up to traditional red half-door',
    sound: 'Peaceful coastal parish road (<10 cars/hour); gentle surf below red sea stacks',
    light: 'Sunny south-east facing front; warm ochre lime plaster glows in morning & afternoon sun',
    nearby: '25 min from Waterford City · 20 min from Dungarvan',
    tags: ['Sea cliff', 'Half-door cottage', 'Copper Coast', 'Warm patina'],
    summary: 'Warm ochre-rendered cottage with a classic red half-door perched above the rust-red cliffs and sea stacks of Waterford\'s Copper Coast. Beloved by food, heritage and drama shoots for its flaking yellow lime walls and cliffside stone benches.',
    photos: [
      { src: 'img/loc/copper_coast_1.jpg', label: 'Cottage & Sea Stacks', caption: 'Ochre-yellow cottage and dry-stone wall overlooking red Copper Coast sea cliffs.' },
      { src: 'img/loc/copper_coast_2.jpg', label: 'Hearth Parlour', caption: 'Open fire, timber plank door, flaking yellow-and-lime plaster and sea-stack window view.' },
      { src: 'img/loc/copper_coast_3.jpg', label: 'Country Scullery Kitchen', caption: 'Scrubbed pine table, crockery rack, range cooker and whitewashed flagstone kitchen.' },
      { src: 'img/loc/copper_coast_4.jpg', label: 'Cliff-Edge Garden', caption: 'Stone benches behind the gable looking straight down the Copper Coast headlands.' }
    ],
    roomSpecs: [
      ['Front Hearth Parlour', '4.3m × 3.8m', 'Working coal/turf fireplace; split red half-door opens toward lane & sea'],
      ['Country Kitchen', '4.1m × 3.5m', 'Connecting doorway gives clean two-room depth of field'],
      ['Cliff-Lawn Garden', '0.4 acre', 'Unfenced cliff drop beyond outer stone wall — clear sightlines to sea stacks']
    ],
    rules: [
      'Original lime-wash walls mark easily — please do not use adhesive tape on interior plaster.',
      'Pottery studio outbuilding across the lane can be used as crew catering & warm base.'
    ]
  },

  /* ==================== 2. OLD & PERIOD (5) ==================== */
  {
    id: 'georgian',
    name: 'Merrion Square Georgian Townhouse',
    area: 'Merrion Square, Dublin 2',
    county: 'Dublin',
    province: 'Leinster',
    style: 'Old & Period',
    era: '1792 Georgian Townhouse',
    sqm: 340,
    beds: 4,
    ceilings: '4.1m piano nobile · ornate stucco roses',
    film: 240,
    stills: 110,
    deposit: 1500,
    host: 'Siobhán B.',
    hostRole: 'Architectural historian',
    responseTime: 'Usually replies within 2 hours',
    rooms: 'Drawing room, formal dining room, 2 four-poster bedrooms, granite entrance hall, brick-walled garden',
    crew: 30,
    parking: 'Dublin City Council suspension bay for 2 tech trucks out front + rear lane loading',
    power: '3-phase 63A distribution board in basement vault',
    access: '6 granite front steps (1.2m doorway) or level rear mews garden gate',
    sound: 'Heavy original timber shutters & secondary acoustic glazing tame city-centre street noise',
    light: 'Triple full-height 2.8m Georgian sash windows flood the sage drawing room with soft east/west light',
    nearby: 'Central Dublin 2 · 30 min from Ardmore Studios Bray',
    tags: ['Georgian', 'Period drama', 'Dublin 2', 'Herringbone parquet'],
    summary: 'Intact 1790s Dublin Georgian townhouse overlooking red-brick streetscapes. Features museum-grade Adam plasterwork ceilings, sage-green panelled walls, original Statuary marble chimneypieces and interconnected drawing and dining rooms.',
    photos: [
      { src: 'img/georgian.jpg', label: 'First-Floor Drawing Room', caption: 'Triple sash windows with oak shutters, stucco ceiling rose, parquet floor and marble hearth.' },
      { src: 'img/loc/georgian_2.jpg', label: 'Georgian Brick Facade', caption: 'Classic four-storey Dublin Georgian red-brick street elevation with iron railings and fanlight door.' },
      { src: 'img/loc/georgian_3.jpg', label: 'Formal Dining Room', caption: 'Matching sage-green panelled dining salon with 8-seat mahogany table and tall sash windows.' },
      { src: 'img/loc/georgian_4.jpg', label: 'Four-Poster Bedroom', caption: 'Period principal bedroom with mahogany four-poster bed, marble mantel and Dublin brick view.' },
      { src: 'img/loc/georgian_5.jpg', label: 'Walled City Garden', caption: 'Private ivy-draped brick-walled rear courtyard garden with York flagstones.' }
    ],
    roomSpecs: [
      ['Drawing Room (1st Floor)', '8.2m × 5.8m', '4.1m ceiling allows high softboxes & overhead menace arms clear of frame'],
      ['Formal Dining Salon', '6.6m × 5.4m', 'Double folding doors open into Drawing Room for 14.8m continuous throw'],
      ['Four-Poster Bedroom', '5.8m × 5.0m', 'Period-accurate 18th/19th-century sightlines out window onto Georgian brick opposite'],
      ['Walled Rear Garden', '14m × 9m', 'Rear lane access for lighting stands or exterior rain towers']
    ],
    rules: [
      'Tennis balls or rubber cups mandatory on all C-stands and tripods on the herringbone oak parquet.',
      'No water-based haze around the 1792 plaster ceiling roses (dry atmosphere by prior approval only).',
      'Basement family kitchen available as green room and crew tea station.'
    ]
  },
  {
    id: 'terrace',
    name: 'Portobello Red-Brick Victorian Terrace',
    area: 'Portobello, Dublin 8',
    county: 'Dublin',
    province: 'Leinster',
    style: 'Old & Period',
    era: '1888 Victorian Red-Brick',
    sqm: 158,
    beds: 3,
    ceilings: '3.2m parlour level · original cornicing',
    film: 150,
    stills: 75,
    deposit: 800,
    host: 'Aoife K.',
    hostRole: 'Book editor',
    responseTime: 'Usually replies within 2 hours',
    rooms: 'Encaustic-tiled hall, double-parlour living rooms, skylit brick kitchen extension, walled patio',
    crew: 20,
    parking: 'Pay-and-display street bays; council film parking permits arranged with 5 days notice',
    power: 'Single-phase 63A consumer unit under hall stairs',
    access: '6 granite front steps to parlour floor + lower-ground door under steps',
    sound: 'Quiet leafy Grand Canal pocket street — no bus routes on road',
    light: 'Through-light from east front sash window straight through double parlour to west rear return',
    nearby: '10 min from Dublin city centre · 28 min from Ardmore Studios',
    tags: ['Victorian', 'Dublin red-brick', 'Period & modern mix', 'Canal quarter'],
    summary: ' quintessential Dublin 8 Victorian red-brick home combining intact period front rooms (stained-glass fanlight, encaustic hall tiles, black marble fireplaces) with a bright contemporary brick-and-skylight rear family kitchen.',
    photos: [
      { src: 'img/terrace.jpg', label: 'Red-Brick Street', caption: 'Row of Portobello Victorian red-brick terraces with colourful fanlight doors and granite steps.' },
      { src: 'img/loc/terrace_2.jpg', label: 'Tiled Entrance Hall', caption: 'Original Victorian geometric floor tiles, stained-glass fanlight and painted baluster stairs.' },
      { src: 'img/loc/terrace_3.jpg', label: 'Double Reception Parlour', caption: 'Interconnected front and back sitting rooms with bookshelves, marble hearth and sash window.' },
      { src: 'img/loc/terrace_4.jpg', label: 'Skylit Kitchen Return', caption: 'Exposed brick wall, timber island, long skylight and crittall doors to garden.' },
      { src: 'img/loc/terrace_5.jpg', label: 'Brick Rear Courtyard', caption: 'Enclosed Dublin red-brick patio garden with terracotta pots and ivy.' }
    ],
    roomSpecs: [
      ['Front & Rear Parlours', '8.6m × 4.1m combined', 'Wide timber archway lets camera track from street window deep into house'],
      ['Entrance Hall', '6.4m × 1.7m', 'Classic Dublin doorstep arrival & hallway dialogue shots'],
      ['Extended Kitchen-Diner', '6.2m × 4.4m', 'Overhead roof glazing delivers bright natural top-light even on grey Dublin days']
    ],
    rules: [
      'Max 20 crew indoors to protect narrow Victorian hallway plasterwork.',
      'Top-floor child\'s bedroom is kept off-limits unless specifically agreed in advance.'
    ]
  },
  {
    id: 'rectory_sligo',
    name: 'Drumcliffe Old Stone Rectory',
    area: 'Drumcliffe, beneath Benbulben',
    county: 'Sligo',
    province: 'Connacht',
    style: 'Old & Period',
    era: '1846 Faded Victorian Limestone Rectory',
    sqm: 295,
    beds: 5,
    ceilings: '3.6m ground floor · faded plaster patina',
    film: 210,
    stills: 105,
    deposit: 1000,
    host: 'Arthur & Helen V.',
    hostRole: 'Antiquarian booksellers',
    responseTime: 'Usually replies within 4 hours',
    rooms: 'Peeling-wallpaper library study, flagged hall & dark oak stair, green Aga scullery, gravel sweep',
    crew: 40,
    parking: 'Private walled gravel sweep & paddock for 12+ crew vehicles and tech trucks',
    power: 'Single-phase 80A + 32A outbuilding feed for lighting/catering truck',
    access: 'Wide 1.4m front double doors + direct stone courtyard door into scullery',
    sound: 'Whisper-quiet rural parish set back 200m from road behind mature beech trees',
    light: 'Tall uncurtained sash windows cast atmospheric moody shafts across worn parquet and stone flags',
    nearby: '12 min from Sligo Town hotels · 50 min from Knock Airport',
    tags: ['Faded grandeur', 'Gothic / period', 'Benbulben view', 'Peeling wallpaper'],
    summary: 'An extraordinarily atmospheric, gently decaying 1840s limestone rectory with Benbulben rising directly behind its chimneys. Untouched peeling damask wallpaper, floor-to-ceiling antique bookcases, flagged stone halls and worn green scullery joinery.',
    photos: [
      { src: 'img/loc/rectory_sligo_1.jpg', label: 'Rectory & Benbulben', caption: 'Ivy-draped 1840s grey limestone rectory and gravel drive with Benbulben table mountain behind.' },
      { src: 'img/loc/rectory_sligo_2.jpg', label: 'Faded Library Study', caption: 'Peeling floral wallpaper, tall antique bookshelves, marble fireplace and herringbone floor.' },
      { src: 'img/loc/rectory_sligo_3.jpg', label: 'Flagged Entrance Hall', caption: 'Worn stone flags, peeling lime walls, dark mahogany staircase and fanlight door.' },
      { src: 'img/loc/rectory_sligo_4.jpg', label: 'Period Scullery Kitchen', caption: 'Distressed dark-green cupboards, black cast-iron range, stone flags and walk-in larder.' }
    ],
    roomSpecs: [
      ['Library & Drawing Room', '7.4m × 5.5m', 'Authentic 80-year-old faded wallpaper patina — dream texture for Gothic & period dramas'],
      ['Flagged Staircase Hall', '7.8m × 3.4m', 'Landing window above stairs gives natural backlight down the hallway'],
      ['Old Scullery & Pantry', '5.8m × 4.6m', 'Walk-in crockery pantry offers deep background layer behind range'],
      ['Gravel Sweep & Grounds', '4 acres', 'Iconic Benbulben mountain backdrop straight over the roof ridge']
    ],
    rules: [
      'Delicate historic peeling wallpaper — zero tape, pins or putty anywhere on walls.',
      'Unrestored east wing attic provides dry storage and holding space for art department props.'
    ]
  },
  {
    id: 'thatch_clare',
    name: 'Ballyvaughan Thatched Hearth Cottage',
    area: 'Ballyvaughan, The Burren',
    county: 'Clare',
    province: 'Munster',
    style: 'Old & Period',
    era: 'c. 1815 Reed-Thatched Vernacular Cottage',
    sqm: 76,
    beds: 2,
    ceilings: '2.25m traditional stained pine boards',
    film: 135,
    stills: 70,
    deposit: 600,
    host: 'Tomás Ó L.',
    hostRole: 'Master thatcher & heritage custodian',
    responseTime: 'Usually replies within 4 hours',
    rooms: 'Open turf hearth room with iron crane & settle bed, whitewashed bedroom, dry-stone Burren boreen',
    crew: 22,
    parking: 'Private stone-walled field 40m down boreen fits 8 vehicles out of camera shot',
    power: 'Hidden modern 32A board concealed inside wooden press (zero visible modern sockets in main room!)',
    access: 'Level gravel boreen right to traditional red split half-door',
    sound: 'Zero modern hum — isolated Burren limestone valley, birdsong only',
    light: 'Authentic small deep-splayed cottage windows + warm firelight from open turf hearth',
    nearby: '45 min from Galway City · 50 min from Ennis & Shannon Airport',
    tags: ['Thatched cottage', '19th-century period', 'No modern fixtures', 'The Burren'],
    summary: 'A museum-authentic 1815 reed-thatched cottage at the foot of terraced Burren limestone hills. Modern electrical sockets are hidden inside wooden presses so period film crews can shoot 360° Famine, War of Independence or folk scenes with zero paint-out.',
    photos: [
      { src: 'img/loc/thatch_clare_1.jpg', label: 'Thatched Facade', caption: 'Golden reed thatch, limewashed stone walls, red half-door and dry-stone Burren wall.' },
      { src: 'img/loc/thatch_clare_2.jpg', label: 'Open Turf Hearth', caption: 'Swinging iron kettle crane over glowing turf fire, flagstone floor and pine settle bench.' },
      { src: 'img/loc/thatch_clare_3.jpg', label: 'Alcove Bedroom', caption: 'Iron bedstead with patchwork quilt, limewashed stone walls and timber plank ceiling.' },
      { src: 'img/loc/thatch_clare_4.jpg', label: 'Burren Boreen View', caption: 'Wildflower boreen approaching the thatched cottage with terraced grey Burren hills behind.' }
    ],
    roomSpecs: [
      ['Main Hearth Kitchen', '5.4m × 4.2m', 'Zero visible modern switches, radiators or PVC anywhere in camera sightlines'],
      ['West Alcove Bedroom', '3.8m × 3.5m', 'Original wide pine floorboards and deep-set 4-pane timber window'],
      ['Private Boreen & Paddock', '1.5 acres', 'Overhead power line stops behind rear trees — clean period exterior horizon']
    ],
    rules: [
      'Strictly NO HMI or hot tungsten lamps within 1.5m of the reed thatch eaves (LED fixtures only near roof).',
      'No open flames outside the stone hearth chimney.'
    ]
  },
  {
    id: 'shop_kerry',
    name: 'Dingle Old Pub & Parlour House',
    area: 'Upper Main Street, Dingle',
    county: 'Kerry',
    province: 'Munster',
    style: 'Old & Period',
    era: '1924 Country Pub-Grocery & Family Quarters',
    sqm: 175,
    beds: 3,
    ceilings: '3.0m ground-floor shop · 2.7m upstairs parlour',
    film: 185,
    stills: 95,
    deposit: 900,
    host: 'Niamh & Gearóid F.',
    hostRole: 'Third-generation family owners',
    responseTime: 'Usually replies within 3 hours',
    rooms: '1920s timber-snug grocery bar (closed to public), 1950s upstairs family parlour, wallpapered stair & 3 bedrooms',
    crew: 26,
    parking: 'Rear yard off side lane holds 3 tech vans + town car park 120m away',
    power: 'Single-phase 63A commercial supply (formerly pub supply) — clean & stable',
    access: 'Double timber street shop doors + separate side domestic doorway to upstairs',
    sound: 'Closed former premises — no trading customers or fridge compressors! Quiet outside peak summer',
    light: 'Large north-facing shopfront windows downstairs; lace-curtained street sash windows upstairs',
    nearby: '45 min from Tralee · 1 hr from Kerry Airport',
    tags: ['Vintage Irish pub', '1950s parlour', 'Shopfront', 'Time capsule'],
    summary: 'Retired family Spirit & Grocery premises preserved exactly as it closed thirty years ago. Downstairs has dark pitch-pine snugs, worn terrazzo floor and shelves of vintage tins; upstairs is an untouched 1950s Irish family parlour overlooking the sloping Dingle street.',
    photos: [
      { src: 'img/loc/shop_kerry_1.jpg', label: '1920s Green Shopfront', caption: 'Hand-painted dark green timber Spirit-Grocery facade on a sloping Dingle town street.' },
      { src: 'img/loc/shop_kerry_2.jpg', label: 'Timber Snug & Counter', caption: 'Untouched pitch-pine snugs with frosted glass, long shop counter and vintage stocked shelves.' },
      { src: 'img/loc/shop_kerry_3.jpg', label: '1950s Upstairs Parlour', caption: 'Tiled fireplace, patterned wallpaper, china cabinet, plush armchairs and lace street curtains.' },
      { src: 'img/loc/shop_kerry_4.jpg', label: 'Vintage Stairwell', caption: 'Worn timber stairs and floral-wallpapered landing connecting shop floor to family quarters.' }
    ],
    roomSpecs: [
      ['Spirit-Grocery & Snugs', '8.0m × 5.2m', 'Two timber snugs with removable partition panels for side camera angles'],
      ['Upstairs Street Parlour', '5.2m × 4.3m', 'Authentic mid-century Irish town domestic set with street view'],
      ['Staircase & Landing', '4.8m × 2.2m', 'Top light well illuminates worn runner-less timber treads']
    ],
    rules: [
      'Vintage tins, bottles and ledger books on shop shelves are cleared for background use on camera.',
      'Rear dry store room works cleanly as wardrobe, makeup and kit lock-up.'
    ]
  },

  /* ==================== 3. NEW & MODERN (4) ==================== */
  {
    id: 'modern',
    name: 'Glencree Woodland Glass House',
    area: 'Enniskerry',
    county: 'Wicklow',
    province: 'Leinster',
    style: 'New & Modern',
    era: '2021 Cedar & Steel Forest Pavilion',
    sqm: 260,
    beds: 4,
    ceilings: '5.1m monopitch timber living space',
    film: 280,
    stills: 130,
    deposit: 1200,
    host: 'Ciara & Tom L.',
    hostRole: 'Film colourist & industrial designer',
    responseTime: 'Usually replies within 1 hour',
    rooms: 'Double-height forest glass living room, black-stone island kitchen, 4 cedar bedrooms, woodland deck',
    crew: 35,
    parking: 'Private woodland gravel drive for 4 tech trucks + 8 cars',
    power: '3-phase 63A supply (installed specifically with film shoots in mind)',
    access: 'Wide gravel path and full-width sliding glass doors onto ground-floor polished concrete',
    sound: 'Secluded 5-acre Wicklow pine and birch glade — dead silent for sync dialogue',
    light: 'Soaring 5m glass elevation surrounded by dappled forest canopy — soft natural diffusion all day',
    nearby: '18 min from Ardmore Studios · 25 min from Ashford Studios · 40 min from Dublin',
    tags: ['Contemporary', 'Wicklow forest', 'Near Ardmore Studios', '3-phase power'],
    summary: 'Architect-designed larch, black steel and glass pavilion tucked into a private Wicklow mountain pine forest just 18 minutes from Ardmore Studios. Polished concrete floors, cantilevered oak stairs and zero neighbouring houses in sight.',
    photos: [
      { src: 'img/modern.jpg', label: 'Woodland Exterior', caption: 'Cedar and black-steel glazed house nestled among Wicklow pines and heather hills.' },
      { src: 'img/loc/modern_2.jpg', label: 'Double-Height Living', caption: 'Polished concrete floor, suspended wood stove, floating oak stair and pine forest backdrop.' },
      { src: 'img/loc/modern_3.jpg', label: 'Forest Island Kitchen', caption: 'Oak cabinetry and honed black stone island framed by double-height woodland glazing.' },
      { src: 'img/loc/modern_4.jpg', label: 'Canopy Bedroom', caption: 'Cedar-panelled upstairs bedroom with corner picture window looking straight into birch trees.' },
      { src: 'img/loc/modern_5.jpg', label: 'Deck & Pine Glade', caption: 'Cantilevered timber deck and gravel woodland approach with Wicklow mountains behind.' }
    ],
    roomSpecs: [
      ['Main Glass Pavilion', '10.5m × 6.2m', '5.1m ridge height + upstairs gallery landing for clean high-angle camera positions'],
      ['Island Kitchen Zone', '5.4m × 4.6m', 'Silent induction hob & integrated appliances; island faces camera with forest behind'],
      ['Upper Cedar Bedroom', '4.8m × 4.2m', 'Warm timber walls absorb echo for intimate bedroom dialogue'],
      ['Private Pine Woodland', '5 acres', 'Cleared forest trails suitable for exterior tracking & Steadicam walks']
    ],
    rules: [
      'Hosts work in post-production and know crew workflows well — pre-light afternoon before shoot available at 50% hourly prep rate.',
      'Underfloor heating manifold is silent; polished concrete takes heavy doorway dolly easily.'
    ]
  },
  {
    id: 'newbuild_kildare',
    name: 'Naas A-Rated Family New-Build',
    area: 'Ballymore Road, Naas',
    county: 'Kildare',
    province: 'Leinster',
    style: 'New & Modern',
    era: '2025 A2-Rated Suburban Semi-Detached',
    sqm: 148,
    beds: 4,
    ceilings: '2.7m crisp modern plaster',
    film: 145,
    stills: 75,
    deposit: 650,
    host: 'Shane & Orla M.',
    hostRole: 'Pharmacist & primary teacher',
    responseTime: 'Usually replies within 2 hours',
    rooms: 'Navy-shaker island kitchen-diner, herringbone sitting room, 4 bedrooms, cobblelock EV driveway & neat garden',
    crew: 24,
    parking: '2 cars on cobblelock driveway + wide quiet cul-de-sac visitor bay for 3 tech vans',
    power: 'Modern 63A single-phase board + 7kW outdoor socket feed',
    access: 'Step-free level threshold front door and 3.6m wide rear patio slider',
    sound: 'Triple-glazed A2 airtight build — whisper-quiet interior even when garden crew are setting up',
    light: 'Bright south-facing rear kitchen-diner with 3.6m sliding glass doors onto paved patio',
    nearby: '30 min from Dublin M50 · 40 min from Ardmore Studios',
    tags: ['Everyday modern family', 'TV commercials', 'A-rated new-build', 'Kitchen island'],
    summary: 'The quintessential modern young-family Irish suburban home — requested non-stop by supermarket, banking, telecom and retail TV commercials. Spotless navy-and-quartz island kitchen, herringbone oak living room, EV charger driveway and fenced lawn.',
    photos: [
      { src: 'img/loc/newbuild_kildare_1.jpg', label: 'Suburban Exterior', caption: 'Crisp 2025 brick-and-render A-rated Irish semi-D with cobblelock drive, solar PV and EV charger.' },
      { src: 'img/loc/newbuild_kildare_2.jpg', label: 'Navy Island Kitchen', caption: 'Bright open-plan family kitchen-diner with quartz island, pendants and wide garden sliders.' },
      { src: 'img/loc/newbuild_kildare_3.jpg', label: 'Family Living Room', caption: 'Contemporary sitting room with herringbone floor, grey L-sofa and recessed media wall.' },
      { src: 'img/loc/newbuild_kildare_4.jpg', label: 'Patio & Fenced Garden', caption: 'Clean sandstone patio and level fenced lawn — easy exterior backlight platform into kitchen.' }
    ],
    roomSpecs: [
      ['Open-Plan Kitchen-Diner', '6.4m × 5.8m', 'L-shaped island gives clean 3-angle coverage for commercial cooking & family table scenes'],
      ['Front Family Lounge', '5.1m × 3.9m', 'Neutral warm-white walls ready for quick art-department brand colour swaps'],
      ['South Patio & Lawn', '11m × 8m', 'Side gate (1.1m wide) allows direct lighting cable & stand load-in from driveway']
    ],
    rules: [
      'Estate management prefers tech trucks parked in the wide turning bay 30m from front drive (neighbours already shoots-friendly).',
      'Garage / large utility room available for agency client monitor village.'
    ]
  },
  {
    id: 'dalkey_villa',
    name: 'Killiney Bay Concrete Villa',
    area: 'Vico Hillside, Dalkey',
    county: 'Dublin',
    province: 'Leinster',
    style: 'New & Modern',
    era: '2023 Board-Formed Concrete & Oak Villa',
    sqm: 390,
    beds: 4,
    ceilings: '3.5m timber soffit main level · 6.4m stair atrium',
    film: 410,
    stills: 195,
    deposit: 2000,
    host: 'Gavin R.',
    hostRole: 'Tech founder & homeowner',
    responseTime: 'Usually replies within 3 hours',
    rooms: 'Panoramic bay living salon, architectural concrete stair atrium, minimalist kitchen, infinity plunge terrace',
    crew: 40,
    parking: 'Gated granite courtyard inside electric gates holds 6 vans off-street',
    power: '3-phase 100A plant room feed',
    access: 'Gated level upper courtyard enters atrium; internal passenger lift serves all 3 terraced floors',
    sound: 'Solid cast-in-situ concrete walls + acoustic Schüco glazing; distant DART line invisible & inaudible inside',
    light: 'East & south panoramic glass looking across Killiney Bay to Bray Head and Dalkey Island',
    nearby: '20 min from Ardmore Studios · 30 min from Dublin City Centre',
    tags: ['Luxury modern', 'Sea view', 'Concrete architecture', 'Plunge pool'],
    summary: 'International-calibre brutalist-warm concrete and oak cliffside villa terraced into Dalkey\'s granite hillside. Sweeping views over Killiney Bay and Dalkey Island, travertine floors, skylit concrete stairwell and heated coastal plunge terrace.',
    photos: [
      { src: 'img/loc/dalkey_villa_1.jpg', label: 'Hillside Villa Exterior', caption: 'Cantilevered concrete and cedar tiers set into granite rocks above Killiney Bay.' },
      { src: 'img/loc/dalkey_villa_2.jpg', label: 'Bay-View Living Salon', caption: 'Travertine limestone floor, board-formed concrete walls and panoramic glass to Dalkey Island.' },
      { src: 'img/loc/dalkey_villa_3.jpg', label: 'Skylit Concrete Stairwell', caption: 'Sculptural oak-and-glass stairs cutting through double-height board-formed concrete shaft.' },
      { src: 'img/loc/dalkey_villa_4.jpg', label: 'Infinity Sea Terrace', caption: 'Travertine terrace and heated coastal plunge pool overlooking the sweep of Killiney Bay.' }
    ],
    roomSpecs: [
      ['Panoramic Living Level', '11.8m × 6.8m', 'Frameless corner sliders retract 4m wide onto sea terrace'],
      ['Concrete Stair Atrium', '5.2m × 4.4m', 'Exposed granite boulder integrated into lower stair base — iconic thriller / luxury ad shot'],
      ['Sea Terrace & Pool', '14m × 6m', 'Glass balustrade keeps sea horizon clean at seated camera height']
    ],
    rules: [
      'Protective felt booties & floor runners provided on site for travertine stone.',
      'Drone take-off from terrace permitted subject to IAA coastal airspace check.'
    ]
  },
  {
    id: 'lough_passive',
    name: 'Lough Derg Larch Passive House',
    area: 'Tuamgraney / Killaloe Shore',
    county: 'Tipperary',
    province: 'Munster',
    style: 'New & Modern',
    era: '2024 Charred-Larch Passive House',
    sqm: 185,
    beds: 3,
    ceilings: '4.9m birch-ply gabled living room',
    film: 220,
    stills: 110,
    deposit: 900,
    host: 'Fionnuala & Mark S.',
    hostRole: ' Furniture maker & marine biologist',
    responseTime: 'Usually replies within 3 hours',
    rooms: 'Birch-ply lakefront living room, matt-black oak kitchen, lakeside deck bedroom, private timber jetty',
    crew: 28,
    parking: 'Woodland gravel clearing 25m behind house fits 7 vehicles',
    power: '3-phase workshop supply from adjacent joinery shed (60m cable run)',
    access: 'Level woodland track + wide deck doors + direct boat mooring at private jetty',
    sound: 'sheltered wooded bay on Lough Derg — lapping water and woodland quiet',
    light: 'Scandinavian-Irish warmth: birch plywood walls bounce soft golden light across every skin tone',
    nearby: '25 min from Troy Studios Limerick · 40 min from Shannon Airport',
    tags: ['Lakefront', 'Private jetty', 'Charred timber', 'Near Troy Studios'],
    summary: 'Sleek black Shou Sugi Ban charred-larch gabled cabin-house sitting right on the water\'s edge of Lough Derg with its own timber jetty. Only 25 minutes from Troy Studios — ideal for contemporary drama, wellness commercials and Nordic-noir doubling.',
    photos: [
      { src: 'img/loc/lough_passive_1.jpg', label: 'Lakeshore & Jetty', caption: 'Charred-black larch gable facade right on misty Lough Derg with private timber jetty.' },
      { src: 'img/loc/lough_passive_2.jpg', label: 'Birch-Ply Living Room', caption: 'Warm birch-plywood vaulted interior, wood stove and full-height gable glazing over the lake.' },
      { src: 'img/loc/lough_passive_3.jpg', label: 'Lakeside Kitchen', caption: 'Matt-black and oak island kitchen framing reed beds and open water.' },
      { src: 'img/loc/lough_passive_4.jpg', label: 'Waterfront Bedroom', caption: 'Minimalist birch bedroom sliding open onto covered waterside deck.' }
    ],
    roomSpecs: [
      ['Gabled Lake Living Room', '7.6m × 5.4m', 'Birch-ply panelling eliminates harsh white-wall glare and sounds acoustically warm'],
      ['Kitchen & Island', '5.0m × 4.2m', 'Picture window sits at eye height over sink looking across Lough Derg'],
      ['Timber Jetty & Shoreline', '18m jetty', 'Sturdy enough for 6 crew + dolly/tripod for water-level reverse shots back to house']
    ],
    rules: [
      'Lifejackets stored in boathouse required for camera/grip crew working on the end of the jetty.',
      'Adjacent 50m² heated joinery barn available as spacious unit base, wardrobe & catering hall.'
    ]
  },

  /* ==================== 4. GRITTY & MODEST ("POOR HOUSES" / REALIST DRAMA) (5) ==================== */
  {
    id: 'council_limerick',
    name: 'Garryowen 1950s Pebble-Dash Terrace',
    area: 'Garryowen, Limerick City',
    county: 'Limerick',
    province: 'Munster',
    style: 'Gritty & Modest',
    era: '1954 Unrenovated Local-Authority Terrace',
    sqm: 78,
    beds: 3,
    ceilings: '2.45m original plaster',
    film: 95,
    stills: 50,
    deposit: 400,
    host: 'Pat J.',
    hostRole: 'Homeowner (inherited family house, kept vacant for shoots)',
    responseTime: 'Usually replies within 2 hours',
    rooms: 'Faded-wallpaper sitting room with gas fire, chipped Formica & lino kitchen, 3 modest bedrooms, concrete yard & washing line',
    crew: 18,
    parking: 'Free unrestricted street parking directly out front + back lane access gate',
    power: 'Updated safe 40A breaker board hidden in hall cupboard (vintage Bakelite switches kept on walls)',
    access: 'Short concrete front path + rear concrete yard lane gate',
    sound: 'Quiet residential terrace daytime; double-glazed front, original single-glazed rear',
    light: 'Net-curtained north-east front parlour; raw overcast daylight in rear scullery kitchen and concrete yard',
    nearby: '10 min from Troy Studios Limerick · 5 min from Limerick City centre',
    tags: ['Working-class drama', 'Pebble-dash', 'Unrenovated 1950s/80s', 'Vacant & dressable'],
    summary: 'Vacant, genuinely unrenovated 1950s pebble-dash terrace kept exactly as it stood in the late 1980s — worn floral armchair, old gas fire in tiled hearth, peeling Formica kitchen units, lino floor and concrete back yard with clothes line. Pure gold for social-realist Irish drama and period 1970s–2000s shoots.',
    photos: [
      { src: 'img/loc/council_limerick_1.jpg', label: 'Pebble-Dash Street', caption: 'Weathered grey pebble-dash terrace frontage with concrete wall, iron gate and damp footpath.' },
      { src: 'img/loc/council_limerick_2.jpg', label: 'Gas-Fire Sitting Room', caption: 'Faded wallpaper, old radiant gas heater in tiled hearth, floral armchair and net curtains.' },
      { src: 'img/loc/council_limerick_3.jpg', label: 'Chipped Formica Kitchen', caption: 'Worn cream melamine cupboards, mottled lino floor, washing machine and net-curtain sink window.' },
      { src: 'img/loc/council_limerick_4.jpg', label: 'Concrete Back Yard', caption: 'Block-walled rear yard with clothes pegs on washing line, weathered timber shed and plastic chairs.' }
    ],
    roomSpecs: [
      ['Front Sitting Room', '4.1m × 3.6m', 'Vacant property — art department may re-dress, age or re-paper walls with prior sign-off'],
      ['Rear Scullery Kitchen', '3.6m × 2.8m', 'Doorway from hall & window from concrete yard allow external lighting through net curtain'],
      ['Concrete Rear Yard', '7.5m × 5.2m', 'Back lane gate allows grip & lighting load-in unseen from front street']
    ],
    rules: [
      'Because the house is currently vacant between family uses, art-department wall painting or temporary ageing is allowed (restore or agree leave-behind).',
      '10 minutes from Troy Studios — ideal multi-day drama character home.'
    ]
  },
  {
    id: 'bedsit_dublin',
    name: 'North Circular Faded Bedsit Flat',
    area: 'North Circular Road, Phibsborough',
    county: 'Dublin',
    province: 'Leinster',
    style: 'Gritty & Modest',
    era: '1970s Divided Georgian Bedsit',
    sqm: 36,
    beds: 1,
    ceilings: '3.35m water-stained corniced plaster',
    film: 90,
    stills: 48,
    deposit: 400,
    host: 'Mick D.',
    hostRole: 'Building owner (renovating floor-by-floor; top floor kept for film)',
    responseTime: 'Usually replies within 2 hours',
    rooms: 'Peeling stairwell with electric meters, single-room bedsit with 2-ring kitchenette, rain-streaked sash window, dated tiled bathroom',
    crew: 14,
    parking: 'Private rear mews yard off lane holds 3 tech vans securely behind gates',
    power: 'Dedicated clean 32A circuit run up from basement (old wall meters are prop-preserved)',
    access: '2nd-floor walk-up via wide worn-lino Georgian staircase (1.15m wide)',
    sound: 'Authentic inner-city Dublin atmosphere; rear room available for quiet holding',
    light: 'Single tall 2.4m unrenovated sash window casts stark dramatic chiaroscuro across peeling wallpaper',
    nearby: '8 min from Dublin City Centre · 5 min from Mater / Phibsborough',
    tags: ['Gritty bedsit', 'Social-realist', 'Inner-city Dublin', 'Indie film'],
    summary: 'Almost impossible to find left in Dublin: a genuine unrenovated single-room bedsit preserved on the upper floor of a divided North Circular house before restoration. Peeling floral wallpaper, single iron-frame mattress, two-ring hotplate corner, old electric meters in the hall and rain-streaked Dublin rooftop views.',
    photos: [
      { src: 'img/loc/bedsit_dublin_1.jpg', label: 'Peeling Meter Stairwell', caption: 'Flaking cream paint, worn linoleum treads and bank of vintage electric meters in communal hall.' },
      { src: 'img/loc/bedsit_dublin_2.jpg', label: 'Single-Room Bedsit', caption: 'Single bed, worn floral armchair, mini-fridge with two-ring hotplate and stained ceiling cornice.' },
      { src: 'img/loc/bedsit_dublin_3.jpg', label: 'Dublin Rooftop Window', caption: 'Frayed curtain and worn sash frame looking out over wet North Dublin brick terraces.' },
      { src: 'img/loc/bedsit_dublin_4.jpg', label: 'Dated Shared Bathroom', caption: 'Chipped enamel pedestal sink, pull-cord wall heater and stained 1970s white wall tiles.' }
    ],
    roomSpecs: [
      ['Main Bedsit Room', '5.2m × 4.4m', 'High 3.35m Georgian ceiling gives space to rig overhead soft-box even in a gritty cramped set'],
      ['Meter Hall & Stairwell', '6.0m × 2.3m', 'Dramatic gritty arrival & corridor shots with authentic patina'],
      ['Vacant Adjacent Room', '5.0m × 4.2m', 'Empty room right across the landing included free for video village, sound & camera carts!']
    ],
    rules: [
      'Adjacent vacant room on the same landing is included free so a 14-person crew never crowds the bedsit.',
      'Art-department dressing, temporary grime/water-fx and prop swaps fully welcome.'
    ]
  },
  {
    id: 'bungalow_roscommon',
    name: 'Castlerea Unrenovated 1970s Bungalow',
    area: 'Loughglynn Road, Castlerea',
    county: 'Roscommon',
    province: 'Connacht',
    style: 'Gritty & Modest',
    era: '1976 Rural Dash-Rendered Bungalow',
    sqm: 112,
    beds: 3,
    ceilings: '2.45m acoustic tile & timber board',
    film: 100,
    stills: 55,
    deposit: 450,
    host: 'Brendan G.',
    hostRole: 'Farmer & nephew of late owner',
    responseTime: 'Usually replies within 4 hours',
    rooms: 'Swirl-carpet 70s sitting room with CRT TV, cream Stanley range kitchen with lino, candlewick bedrooms, concrete drive',
    crew: 25,
    parking: 'Concrete drive + hardstanding farmyard next door for 10+ vehicles & catering truck',
    power: 'Single-phase 63A + 3-phase milking parlour supply 45m away if required',
    access: 'Step-free ground-floor bungalow with front & back doors',
    sound: 'Silent Midlands country road — maybe 4 tractors an hour',
    light: 'Large 1970s picture windows diffused through original net curtains onto warm brown & cream tones',
    nearby: '25 min from Roscommon Town · 35 min from Knock Airport · 1 hr 50 min from Dublin',
    tags: ['1970s/80s time capsule', 'Rural Ireland', 'Stanley range', 'Midlands'],
    summary: 'A complete 1970s rural Irish Midlands time capsule that has not had a single modern renovation in fifty years. Swirling brown Wilton carpet, teak veneer display cabinet with boxy television, cream solid-fuel Stanley range, patterned lino, oilcloth table and pink candlewick bedspreads.',
    photos: [
      { src: 'img/loc/bungalow_roscommon_1.jpg', label: '1970s Bungalow Exterior', caption: 'Weathered cream dash-rendered bungalow, cracked concrete drive, iron gate and flat wet pastures.' },
      { src: 'img/loc/bungalow_roscommon_2.jpg', label: 'Swirl-Carpet Parlour', caption: 'Original 1970s brown swirl carpet, teak wall unit with CRT TV, tiled turf hearth and velour suite.' },
      { src: 'img/loc/bungalow_roscommon_3.jpg', label: 'Stanley Range Kitchen', caption: 'Cream solid-fuel range, timber tongue-and-groove ceiling, patterned lino and oilcloth table.' },
      { src: 'img/loc/bungalow_roscommon_4.jpg', label: 'Candlewick Bedroom', caption: 'Untouched spare bedroom with pink candlewick bedspread, teak wardrobe and net curtains.' }
    ],
    roomSpecs: [
      ['Front Sitting Room', '4.8m × 3.9m', 'Zero modern clutter — instant 1975–1998 rural Ireland without changing a stick of furniture'],
      ['Stanley Range Kitchen', '4.6m × 3.8m', 'Working solid-fuel range + back scullery door for exterior backlight'],
      ['Central Bungalow Corridor', '7.2m × 1.2m', 'Classic long Irish bungalow hallway linking all 5 doors']
    ],
    rules: [
      'Unoccupied family house — multi-day drama locking off props & continuity overnight is completely fine.',
      'Dry haybarn next door available for unit catering in wet weather.'
    ]
  },
  {
    id: 'border_cavan',
    name: 'Blacklion Weathered Smallholding House',
    area: 'Glangevlin / Blacklion',
    county: 'Cavan',
    province: 'Ulster',
    style: 'Gritty & Modest',
    era: '1930s Roughcast Borderlands Smallholding',
    sqm: 98,
    beds: 2,
    ceilings: '2.5m raw damp-patina lime & board',
    film: 105,
    stills: 55,
    deposit: 400,
    host: 'Dessie McG.',
    hostRole: 'Hill farmer (lives in newer house 400m down lane)',
    responseTime: 'Usually replies within 5 hours',
    rooms: 'Peeling-plaster front room with bare bulb & vinyl sofa, red-quarry-tile scullery, rusty tin lean-to & haybarn, muddy yard',
    crew: 30,
    parking: 'Hardcore farm lane & yard space for 10+ 4×4s and tech vans',
    power: 'Basic 20A meter supply on site — silenced generator recommended for heavy film lighting (flat pad in yard)',
    access: 'Private 300m gravel/mud farm lane completely hidden from public road',
    sound: 'Total borderlands wilderness silence — drumlin hills, wind in rushes, zero modern traffic',
    light: 'Stark moody northern light through uncurtained sash panes onto raw peeling ochre-grey plaster',
    nearby: '25 min from Enniskillen · 45 min from Cavan Town & Sligo',
    tags: ['Bleak & gritty', 'Borderlands', 'Derelict chic', 'Rural noir / drama'],
    summary: 'Raw, bleak and cinema-ready: a damp-stained roughcast two-storey smallholding house with a rusted corrugated-iron lean-to and curved red tin haybarn at the end of a muddy Cavan drumlin lane. Unmatched atmosphere for rural noir, border dramas, historical pieces and gritty music videos.',
    photos: [
      { src: 'img/loc/border_cavan_1.jpg', label: 'Smallholding & Muddy Yard', caption: 'Damp-mottled grey roughcast farmhouse with rusted tin lean-to shed and puddle-strewn yard.' },
      { src: 'img/loc/border_cavan_2.jpg', label: 'Peeling Front Room', caption: 'Flaking plaster walls, bare pendant bulb, cracked lino, black vinyl sofa and cast-iron turf stove.' },
      { src: 'img/loc/border_cavan_3.jpg', label: 'Quarry-Tile Scullery', caption: 'Chipped cream cupboards, red quarry floor tiles, gas bottle, kettle and wellies by the back door.' },
      { src: 'img/loc/border_cavan_4.jpg', label: 'Rusted Tin Haybarn', caption: 'Iconic curved corrugated-iron Irish haybarn, wire gate and rushy drumlin pasture.' }
    ],
    roomSpecs: [
      ['Stark Front Room', '4.5m × 4.0m', 'Incredible natural damp-plaster wall texture; dry roof repaired 2024 so completely weather-tight!'],
      ['Old Scullery', '4.2m × 3.5m', 'Split timber door opens directly onto muddy yard for indoor-outdoor tracking shots'],
      ['Tin Haybarn & Yard', '12m × 7m barn', 'Dry covered space for rain rigs, stunts, props or crew shelter']
    ],
    rules: [
      'Roof was discreetly re-felted beneath original slates in 2024 — looks derelict on camera, stays 100% dry & safe inside.',
      'Smoke, haze, mud FX and art-department set dressing fully permitted.'
    ]
  },
  {
    id: 'flat_waterford',
    name: 'Ballybricken Working-Class Maisonette',
    area: 'Ballybricken, Waterford City',
    county: 'Waterford',
    province: 'Munster',
    style: 'Gritty & Modest',
    era: '1984 Red-Brick Deck-Access Flat',
    sqm: 66,
    beds: 2,
    ceilings: '2.4m stippled plaster',
    film: 85,
    stills: 45,
    deposit: 400,
    host: 'Kayleigh & Dan P.',
    hostRole: 'Bus driver & SNA',
    responseTime: 'Usually replies within 3 hours',
    rooms: 'External concrete stair & balcony walkway, lived-in family lounge, narrow white galley kitchen, GAA-poster bunk bedroom',
    crew: 15,
    parking: 'Estate courtyard bays directly below stairwell + wide kerbside parking on adjacent green',
    power: 'Single-phase 40A modern MCB board in hallway',
    access: '1st-floor open concrete stairwell and exterior deck walkway (great exterior camera angles!)',
    sound: 'Authentic urban estate ambience; weekday mornings 9:30am–2:30pm are very quiet',
    light: 'Open concrete deck outside kitchen & lounge windows allows lights on stands directly outside 1st-floor glass!',
    nearby: '5 min from Waterford City station · 1 hr 45 min from Dublin / Cork',
    tags: ['Council flat', 'Deck-access block', 'Working-class family', 'Youth drama'],
    summary: 'Authentic lived-in 1st-floor flat in a 1980s brick-and-concrete external-walkway block. Because an open balcony walkway runs past the windows, gaffers can place lights right outside on the 1st-floor deck without scaffolding — a dream practical setup for gritty urban family and youth dramas.',
    photos: [
      { src: 'img/loc/flat_waterford_1.jpg', label: 'Deck-Access Block Exterior', caption: '3-storey 1980s brick-and-concrete walkway flats with external stairs and laundry on railings.' },
      { src: 'img/loc/flat_waterford_2.jpg', label: 'Family Living Room', caption: 'Cosy lived-in lounge with patterned sofa, schoolbags, gas hearth and corner TV stand.' },
      { src: 'img/loc/flat_waterford_3.jpg', label: 'Narrow Galley Kitchen', caption: 'White melamine units, dish rack, lino floor and window looking onto the concrete stair deck.' },
      { src: 'img/loc/flat_waterford_4.jpg', label: 'Bunk-Bed Teen Room', caption: 'Wooden bunk beds, GAA hurling posters, chest of drawers and net-curtained window.' }
    ],
    roomSpecs: [
      ['Living Room', '4.4m × 3.5m', 'Laminate timber floor + wide window accessible from exterior walkway'],
      ['Galley Kitchen', '3.4m × 2.1m', 'Shoot through doorway from hall or through window from outer walkway'],
      ['Bunk Bedroom', '3.5m × 2.8m', 'Ready-dressed Irish kid/teenager bedroom']
    ],
    rules: [
      'Keep shared external concrete walkway passable for the two neighbouring flats on the landing (both friendly & pre-notified before shoots).',
      'Best booked Monday–Friday 8:30am–6:00pm.'
    ]
  },

  /* ==================== 5. REGULAR APARTMENTS (3) ==================== */
  {
    id: 'apt_docklands',
    name: 'Grand Canal Two-Bed Balcony Apartment',
    area: 'Grand Canal Dock, Dublin 4',
    county: 'Dublin',
    province: 'Leinster',
    style: 'Apartment',
    era: '2014 Modern Waterfront Apartment',
    sqm: 82,
    beds: 2,
    ceilings: '2.6m smooth white plaster',
    film: 140,
    stills: 75,
    deposit: 650,
    host: 'Cian O\'S.',
    hostRole: 'Software product manager',
    responseTime: 'Usually replies within 1 hour',
    rooms: 'Open-plan living-diner with glass canal balcony, handleless white kitchen, 2 double bedrooms (tech-district view)',
    crew: 18,
    parking: '1 underground basement bay (2.1m height limit) + 3 pay-and-display bays on waterfront quay',
    power: 'Single-phase 63A apartment board; plenty of separate kitchen & living ring circuits',
    access: 'Step-free lobby + oversized 8-person passenger lift (fits Magliner cart & cased sticks)',
    sound: 'Pedestrianised waterside boardwalk below — zero bus/truck rumble, modern acoustic glazing',
    light: 'Floor-to-ceiling south-west balcony sliders bouncing bright water reflections onto pale walls',
    nearby: 'Central Dublin 4 tech quarter · 25 min from Ardmore Studios',
    tags: ['Regular modern flat', 'Dublin Docklands', 'Canal balcony', 'Young professional'],
    summary: 'Clean, believable contemporary Dublin young-professional 2-bed apartment overlooking Grand Canal Dock. No over-styled billionaire penthouse clichés — just a bright, realistic modern flat with oak laminate floors, grey corner sofa, white fitted kitchen and water-facing balcony.',
    photos: [
      { src: 'img/loc/apt_docklands_1.jpg', label: 'Canal-Side Building', caption: 'Modern brick-and-glass Docklands apartment block fronting onto Grand Canal basin.' },
      { src: 'img/loc/apt_docklands_2.jpg', label: 'Living & Canal Balcony', caption: 'Everyday open-plan living-dining space sliding open to glass balcony over the water.' },
      { src: 'img/loc/apt_docklands_3.jpg', label: 'White Fitted Kitchen', caption: 'Standard modern handleless white L-kitchen with stone counter and integrated appliances.' },
      { src: 'img/loc/apt_docklands_4.jpg', label: 'Docklands Bedroom', caption: 'Clean double bedroom with built-in wardrobe and glass Dublin tech-quarter skyline backdrop.' }
    ],
    roomSpecs: [
      ['Open Living / Dining / Kitchen', '7.2m × 4.3m', 'Recessed covered balcony (3.8m × 1.6m) lets you place an LED panel outside glass pointing in!'],
      ['Main Canal Bedroom', '3.9m × 3.2m', 'Modern office blocks outside window instantly establish contemporary Dublin'],
      ['Spare Bedroom / WFH Study', '3.4m × 2.8m', 'Works either as second set or dedicated hair/makeup & DIT room']
    ],
    rules: [
      'Filming strictly inside the private apartment & private balcony (communal lobby filming requires management co sign-off).',
      'Lift doors must not be wedged open for more than 2 minutes during load-in.'
    ]
  },
  {
    id: 'apt_cork',
    name: 'Shandon Riverview Brick Apartment',
    area: 'North Mall / River Lee, Cork City',
    county: 'Cork',
    province: 'Munster',
    style: 'Apartment',
    era: '1880s Warehouse (Converted 2008)',
    sqm: 79,
    beds: 2,
    ceilings: '2.85m exposed timber joists in bedroom',
    film: 125,
    stills: 65,
    deposit: 550,
    host: 'Sadhbh N.',
    hostRole: 'Radio producer',
    responseTime: 'Usually replies within 2 hours',
    rooms: 'Exposed-brick living room with bookshelves & plants, butcher-block L-kitchen, beamed river-view bedroom',
    crew: 18,
    parking: 'Quayside loading bay right outside front door + multi-storey car park 180m across footbridge',
    power: 'Single-phase 50A modern board',
    access: '2nd-floor apartment served by wide warehouse goods-style stairwell (1.35m wide) + small lift',
    sound: 'Thick 50cm historic limestone & brick outer walls keep city sound pleasantly muted',
    light: 'Twin tall south-facing sash windows look straight over the River Lee and Cork\'s hillside rooftops',
    nearby: 'Central Cork City · 15 min from Cork Airport & Kent Station',
    tags: ['Character apartment', 'Cork City', 'Exposed brick', 'Creative lived-in'],
    summary: 'Warm, characterful everyday apartment inside a converted 19th-century Cork quayside grain store. Half-limewashed brick walls, packed IKEA bookcases, houseplants, timber floors and sash windows looking across the River Lee — perfect for creative, journalist or thirty-something drama leads.',
    photos: [
      { src: 'img/loc/apt_cork_1.jpg', label: 'Quayside Warehouse', caption: 'Converted red-brick and limestone warehouse fronting directly onto the River Lee in Cork.' },
      { src: 'img/loc/apt_cork_2.jpg', label: 'Brick & Bookshelf Lounge', caption: 'Lived-in apartment living room with half-painted brick, plants, bookshelves and Cork roof view.' },
      { src: 'img/loc/apt_cork_3.jpg', label: 'Butcher-Block Kitchen', caption: 'Warm U-shaped cream and oak kitchen with subway tiles and sash window.' },
      { src: 'img/loc/apt_cork_4.jpg', label: 'Beamed River Bedroom', caption: 'Cosy double bedroom with exposed ceiling joists, pine floorboards and River Lee view.' }
    ],
    roomSpecs: [
      ['Exposed-Brick Living Room', '5.6m × 4.4m', 'Rich natural wall texture & book spines look great shallow-focus right out of the box'],
      ['U-Shaped Kitchen', '3.3m × 2.9m', 'Open arch to living room allows shooting straight across counter into lounge'],
      ['River Bedroom', '4.1m × 3.5m', '2.85m beamed ceiling and deep timber window frame']
    ],
    rules: [
      'Felt pads under furniture and tripod shoes on the sanded pitch-pine floorboards.',
      'Second spare room cleared on shoot days for wardrobe rails & kit cases.'
    ]
  },
  {
    id: 'apt_sandyford',
    name: 'Sandyford Suburban Commuter Flat',
    area: 'Sandyford, Dublin 18',
    county: 'Dublin',
    province: 'Leinster',
    style: 'Apartment',
    era: '2006 Celtic-Tiger Suburban Block',
    sqm: 54,
    beds: 1,
    ceilings: '2.45m standard plasterboard',
    film: 100,
    stills: 55,
    deposit: 500,
    host: 'Lukasz K.',
    hostRole: 'Accountant',
    responseTime: 'Usually replies within 2 hours',
    rooms: 'Everyday beige-sofa living room with storage heater & laptop table, beech-veneer kitchen, modest 1-bed room, courtyard balcony',
    crew: 14,
    parking: '2 surface visitor spaces at block entrance + overflow business-park parking 100m away',
    power: 'Single-phase 40A board in entrance closet',
    access: '1st-floor flat via lift or wide tiled stairwell',
    sound: 'Quiet landscaped internal courtyard away from M50 & Luas line',
    light: 'East-facing French doors onto small railed balcony overlooking birch trees and sibling apartment blocks',
    nearby: '4 min walk from Sandyford Luas · 18 min from Ardmore Studios via M50',
    tags: ['Everyday 1-bed flat', 'Celtic Tiger era', 'Relatable renter', 'South Dublin'],
    summary: 'Instantly recognisable to anyone who has ever rented in Ireland: a completely ordinary, unpretentious 2006 1-bedroom suburban apartment with beech laminate floors, cream storage heater, beige two-seater sofa, beech-veneer kitchen and laptop on a small wooden dining table.',
    photos: [
      { src: 'img/loc/apt_sandyford_1.jpg', label: '2006 Apartment Courtyard', caption: 'Cream-render and cedar-clad Celtic-Tiger suburban apartment block with landscaped courtyard.' },
      { src: 'img/loc/apt_sandyford_2.jpg', label: 'Everyday Living Room', caption: 'Beige sofa, wall storage heater, beech laminate floor, small laptop table and balcony doors.' },
      { src: 'img/loc/apt_sandyford_3.jpg', label: 'Beech-Veneer Kitchen', caption: 'Classic mid-2000s Irish rental U-kitchen with black laminate worktop and washer-dryer.' },
      { src: 'img/loc/apt_sandyford_4.jpg', label: 'Standard Double Bedroom', caption: 'Cream carpet, divan bed, pine locker and suburban Dublin view.' }
    ],
    roomSpecs: [
      ['Living / Dining Room', '5.1m × 3.6m', 'Small railed balcony outside French doors fits 1 compact LED panel for daylight fill'],
      ['Recessed Kitchenette', '2.6m × 2.4m', 'Open directly off living room for clean two-shot dialogue across room'],
      ['Double Bedroom', '3.6m × 3.0m', 'Neutral magnolia walls and built-in beech wardrobe']
    ],
    rules: [
      'Max 14 crew inside flat; host works nearby and leaves flat completely clear from 7:30am.',
      'Ideal single-day drama, short film or relatable everyday commercial set.'
    ]
  },

  /* ==================== 6. STUDENT FLATS (3) ==================== */
  {
    id: 'student_galway',
    name: 'Bohermore 4-Bed Student House-Share',
    area: 'Bohermore, near Eyre Square',
    county: 'Galway',
    province: 'Connacht',
    style: 'Student Flat',
    era: '1960s Town Terrace (Lived-In Student Let)',
    sqm: 104,
    beds: 4,
    ceilings: '2.55m magnolia plaster',
    film: 95,
    stills: 50,
    deposit: 450,
    host: 'Conor, Aisling & housemates (with landlord sign-off)',
    hostRole: 'Final-year film & arts students (written landlord consent on file)',
    responseTime: 'Usually replies within 1 hour',
    rooms: 'Bike-lined narrow hallway, clothes-horse living room with gig posters, cluttered shared pine-table kitchen, fairy-light study bedroom',
    crew: 18,
    parking: 'Back lane driveway space for 2 vans + Dyna park-and-load bay 50m away',
    power: 'Single-phase 50A modern safety board',
    access: 'Ground-floor street entrance + rear yard gate',
    sound: 'Set back on side terrace off Bohermore; solid block party walls',
    light: 'Soft west-Ireland rain light through net curtains + practical warm tungsten & fairy-light ambience',
    nearby: '8 min walk from Galway Eyre Square & University of Galway',
    tags: ['Student house', 'Galway', 'Gig posters & bikes', 'Coming-of-age drama'],
    summary: 'Real lived-in Galway student house-share (with written landlord filming permission on file!) — no fake art-department "student mess" needed. Two bikes in the scuffed hallway, hoodies drying on a folding clothes horse, indie gig posters, mismatched mugs, sticky-note fridge and laptop study desks.',
    photos: [
      { src: 'img/loc/student_galway_1.jpg', label: 'Bike-Lined Hallway', caption: 'Scuffed floorboards, two commuter bikes, rain jackets on hooks and frosted front door.' },
      { src: 'img/loc/student_galway_2.jpg', label: 'Clothes-Horse Lounge', caption: 'Folding laundry airer, saggy sofa with throws, gig posters, acoustic guitar and mug-strewn coffee table.' },
      { src: 'img/loc/student_galway_3.jpg', label: 'Shared Student Kitchen', caption: 'Cereal boxes on worn pine table, flyer-covered fridge, mismatched mugs and gas cooker.' },
      { src: 'img/loc/student_galway_4.jpg', label: 'Fairy-Light Study Room', caption: 'Unmade single divan, stacked textbooks & laptop desk by rainy Galway rooftop window.' }
    ],
    roomSpecs: [
      ['Student Sitting Room', '4.3m × 3.7m', 'Every poster on the wall is local/cleared independent Irish band & student theatre art!'],
      ['Shared Eat-In Kitchen', '4.2m × 3.5m', 'Fits 4 actors around pine breakfast table with camera shooting from doorway or yard window'],
      ['Study Bedroom', '3.6m × 3.1m', 'Warm fairy lights & desk lamp look great on fast prime lenses']
    ],
    rules: [
      'Signed landlord location release included with booking.',
      'Two of the four bedrooms are cleared on shoot days for crew kit, monitors and cast changes.',
      'Best availability Fridays, weekends, reading weeks and May–August.'
    ]
  },
  {
    id: 'student_dublin',
    name: 'Rathmines Attic Student Flat',
    area: 'Rathmines Road Lower, Dublin 6',
    county: 'Dublin',
    province: 'Leinster',
    style: 'Student Flat',
    era: '1890s Victorian House — Top-Floor Attic Flat',
    sqm: 48,
    beds: 1,
    ceilings: '2.7m ridge sloping down to 1.4m eaves',
    film: 105,
    stills: 55,
    deposit: 450,
    host: 'Tara M. (landlord-owner)',
    hostRole: 'Illustrator & property owner',
    responseTime: 'Usually replies within 2 hours',
    rooms: 'Velux-lit attic living room with corduroy sofa & stacked books, sloped-eaves kitchenette, chimney-view student bedroom',
    crew: 14,
    parking: '1 off-street gravel spot in front drive + pay-and-display bays on side avenue',
    power: 'Dedicated 40A top-floor distribution board',
    access: '3rd-floor walk-up via wide carpeted Victorian house stairs',
    sound: 'High above street level — remarkably quiet attic acoustics, rain patter on skylight only in downpours',
    light: 'Large angled Velux roof window acts like a natural overhead softbox across the corduroy sofa & book stacks',
    nearby: '12 min from Trinity College / St Stephen\'s Green · 30 min from Ardmore',
    tags: ['Dublin 6 student flat', 'Attic eaves', 'Normal People vibe', 'Indie drama'],
    summary: 'Pure Dublin literary/university drama atmosphere: a cosy top-floor sloped-ceiling attic flat in a Rathmines red-brick Victorian house. Scuffed white-painted floorboards, mustard corduroy sofa, stacks of paperbacks, tiny under-eaves kitchenette with mug rack and Dublin chimney-pots outside the window.',
    photos: [
      { src: 'img/loc/student_dublin_1.jpg', label: 'Rathmines Red-Brick Street', caption: 'Victorian red-brick terrace with attic dormer above and student bikes chained to iron railings.' },
      { src: 'img/loc/student_dublin_2.jpg', label: 'Skylit Attic Lounge', caption: 'Sloped eaves, Velux skylight, corduroy sofa, stacked paperbacks and painted floorboards.' },
      { src: 'img/loc/student_dublin_3.jpg', label: 'Under-Eaves Kitchenette', caption: 'Compact sloped-roof student kitchen with mini-fridge, mug rack, French press and cereal boxes.' },
      { src: 'img/loc/student_dublin_4.jpg', label: 'Chimney-View Bedroom', caption: 'Low pine bed under pitched ceiling with wooden study desk and Dublin slate-roof view.' }
    ],
    roomSpecs: [
      ['Attic Living Room', '4.8m × 4.2m', 'Overhead Velux skylight gives gorgeous cinematic top-light right onto sofa'],
      ['Sloped Kitchenette', '2.7m × 2.3m', 'Quirky diagonal rafters frame tight 35mm/50mm character shots'],
      ['Attic Study Bedroom', '3.8m × 3.3m', 'Authentic Dublin 6 red-brick chimney-pot skyline out casement window']
    ],
    rules: [
      'Ground-floor hall room in the same house (also owned by host!) is included as crew base & catering room so only camera/sound need climb to the attic.',
      'Max 12–14 people on top floor at once.'
    ]
  },
  {
    id: 'student_belfast',
    name: 'Holylands Red-Brick Student Terrace',
    area: 'Queen\'s Quarter, Belfast',
    county: 'Antrim',
    province: 'Ulster',
    style: 'Student Flat',
    era: '1902 Belfast Red-Brick Parlour Terrace',
    sqm: 108,
    beds: 4,
    ceilings: '2.95m bay-window lounge',
    film: 100,
    stills: 52,
    deposit: 450,
    host: 'Rory & Clare K.',
    hostRole: 'Music promoter & owner',
    responseTime: 'Usually replies within 3 hours',
    rooms: 'Bay-window vinyl & band-poster lounge, narrow tiled galley kitchen, enclosed red-brick mural yard, 3 student bedrooms',
    crew: 20,
    parking: 'Unrestricted kerbside street parking + rear alleyway loading gate',
    power: 'Single-phase 63A UK/NI 13A ring circuits throughout',
    access: 'Level street pavement straight into front hall + back entry alley gate',
    sound: 'Quiet during summer & mid-week daytime shoot hours; bay window double-glazed',
    light: 'Three-pane timber bay window wraps soft light around the front music lounge',
    nearby: '10 min from Titanic Studios / Belfast Harbour Studios · 4 min from Queen\'s University',
    tags: ['Belfast red-brick', 'Music & vinyl student house', 'Near Titanic Studios', 'Enclosed brick yard'],
    summary: 'Classic Queen\'s Quarter Belfast red-brick two-up-two-down student house bursting with music-scene character — crates of vinyl under the timber bay window, bass guitar, band flyers, narrow rear-return galley kitchen and high-walled red-brick Belfast back yard with string lights.',
    photos: [
      { src: 'img/loc/student_belfast_1.jpg', label: 'Belfast Red-Brick Row', caption: 'Classic Victorian red-brick bay-window terraced street in Queen\'s Quarter Belfast.' },
      { src: 'img/loc/student_belfast_2.jpg', label: 'Bay-Window Vinyl Lounge', caption: 'Worn leather sofa, vinyl record crates in timber bay window, bass guitar and gig flyers.' },
      { src: 'img/loc/student_belfast_3.jpg', label: 'Rear-Return Galley Kitchen', caption: 'Narrow white-tiled student kitchen leading out to the back yard door.' },
      { src: 'img/loc/student_belfast_4.jpg', label: 'Red-Brick Belfast Yard', caption: 'High-walled brick back yard with faded chalk mural, café chairs and overhead festoon lights.' }
    ],
    roomSpecs: [
      ['Front Bay Lounge', '4.6m × 3.8m', '2.95m ceiling + knock-through doorway to dining room gives 8.2m camera throw'],
      ['Galley Kitchen Return', '4.1m × 2.1m', 'Back glass-paned door gives crisp backlight down the length of the counter'],
      ['Walled Brick Yard', '5.5m × 4.2m', 'Unmistakable Belfast red-brick alley entry & yard architecture']
    ],
    rules: [
      'Rates quoted in Euro for all-island Django simplicity (SEPA or sterling equivalent settled automatically via Stripe).',
      'All gig flyers on lounge wall are original local designs cleared for camera.'
    ]
  },

  /* ==================== 7. ESTATE & MANOR (2) ==================== */
  {
    id: 'estate',
    name: 'Castlecomer Palladian Country Estate',
    area: 'Castlecomer Demesne',
    county: 'Kilkenny',
    province: 'Leinster',
    style: 'Estate & Manor',
    era: '1748 Palladian Limestone Mansion',
    sqm: 1450,
    beds: 10,
    ceilings: '6.8m stair hall · 4.8m faded ballroom',
    film: 450,
    stills: 200,
    deposit: 2500,
    host: 'Declan R.',
    hostRole: 'Resident estate manager',
    responseTime: 'Usually replies within 2 hours',
    rooms: 'Cantilevered stone stair hall, faded-gilt period ballroom, vaulted copper-pan basement kitchen, stone stable yard & 40-acre parkland',
    crew: 80,
    parking: 'Hardcore courtyard & parkland unit base for 25+ trucks, trailers &honeywagons',
    power: '3-phase 125A estate supply + dedicated unit-base generator hook-up',
    access: 'Private 600m tree-lined avenue + level courtyard loading straight into basement & hall',
    sound: '40-acre walled demesne — total period acoustic isolation from 21st-century roads',
    light: 'Tall 18-pane Georgian sashes across all four compass elevations + misty ancient oak parkland',
    nearby: '20 min from Kilkenny City crew hotels · 1 hr 20 min from Dublin & Ardmore',
    tags: ['Country estate', 'Ballroom', 'Unit base on site', 'Feature film scale'],
    summary: 'Full-scale 1748 Irish Palladian limestone country house set in 40 acres of mist-draped oak parkland. Combines grand architectural set-pieces — a checkered-marble cantilevered stair hall, faded blue-and-gilt ballroom, vaulted stone basement kitchen and cobbled stable courtyard — in one self-contained unit base.',
    photos: [
      { src: 'img/estate.jpg', label: 'Palladian Facade & Avenue', caption: 'Sweeping gravel avenue through ancient oaks to the three-storey 1748 limestone mansion.' },
      { src: 'img/loc/estate_2.jpg', label: 'Cantilevered Stair Hall', caption: 'Checkered marble floor, sweeping stone staircase with iron balustrade and ancestral portraits.' },
      { src: 'img/loc/estate_3.jpg', label: 'Faded Gilt Ballroom', caption: 'Distressed duck-egg plaster, tall pier mirrors, crystal chandeliers and wide oak boards.' },
      { src: 'img/loc/estate_4.jpg', label: 'Vaulted Basement Kitchen', caption: 'Barrel-vaulted limewash ceiling, iron range, copper pans and 3.5m scrubbed pine table.' },
      { src: 'img/loc/estate_5.jpg', label: 'Cobbled Stable Courtyard', caption: 'Archway carriage clock-block, loose boxes and misty walled parkland beyond.' }
    ],
    roomSpecs: [
      ['Faded Period Ballroom', '16.5m × 8.2m', 'Five tall sash windows overlooking parkland; holds 60+ costumed extras comfortably'],
      ['Marble Staircase Hall', '9.4m × 7.6m', 'First-floor gallery allows 360° high-angle coverage of grand entrances'],
      ['Vaulted Basement Kitchen', '9.0m × 6.4m', 'Ready-dressed 18th/19th-century downstairs servants\' kitchen'],
      ['Stable Yard & Parkland', '40 acres', 'Full unit base, horse box access and period carriage avenue on site']
    ],
    rules: [
      'On-site estate manager included during shoot hours to assist with 3-phase power, gates and room turnarounds.',
      'Period fireplaces may burn smokeless logs or gas-bar flicker rigs; floor protection required in marble hall.'
    ]
  },
  {
    id: 'castle_meath',
    name: 'Boyne Valley Gothic Tower House',
    area: 'Slane / Beauparc',
    county: 'Meath',
    province: 'Leinster',
    style: 'Estate & Manor',
    era: '15th-Century Anglo-Norman Keep & 1830 Gothic Wing',
    sqm: 620,
    beds: 6,
    ceilings: '5.4m stone barrel-vaulted Great Hall',
    film: 380,
    stills: 175,
    deposit: 2000,
    host: 'Lady Eleanor & Sam C.',
    hostRole: 'Custodians & organic orchardists',
    responseTime: 'Usually replies within 3 hours',
    rooms: 'Barrel-vaulted medieval stone Great Hall, worn limestone spiral turret stair, Gothic four-poster bedchamber, misty beech grounds',
    crew: 60,
    parking: 'Gravel stable paddock holds 15+ tech trucks & catering base 80m behind tower',
    power: '3-phase 63A in manor wing + concealed cable ducts into stone Great Hall',
    access: 'Ground-floor arched oak doors directly off gravel forecourt into Great Hall',
    sound: '1.4-metre thick medieval limestone walls — zero outside sound penetrates the keep',
    light: 'Deep Gothic lancet & mullioned stone embrasures carve dramatic natural directional beams',
    nearby: '40 min from Dublin Airport · 55 min from Ardmore Studios',
    tags: ['Medieval castle', 'Fantasy & historical', 'Vaulted stone hall', 'Boyne Valley'],
    summary: 'Authentic 15th-century crenellated limestone tower keep joined to an ivy-clad Gothic Revival manor wing in the misty Boyne Valley, 40 minutes from Dublin Airport. Features a real stone barrel-vaulted banquet hall, worn spiral turret stairs and carved oak bedchambers.',
    photos: [
      { src: 'img/loc/castle_meath_1.jpg', label: 'Tower Keep & Manor Wing', caption: 'Crenellated medieval stone keep and Gothic gable wing framed by misty Boyne Valley beeches.' },
      { src: 'img/loc/castle_meath_2.jpg', label: 'Barrel-Vaulted Great Hall', caption: 'Ribbed stone vault, walk-in medieval hearth, oak trestle banquet table and iron candelabrum.' },
      { src: 'img/loc/castle_meath_3.jpg', label: 'Limestone Spiral Turret', caption: 'Centuries-worn stone spiral steps lit by deep-splayed arrow-slit turret window.' },
      { src: 'img/loc/castle_meath_4.jpg', label: 'Gothic State Bedchamber', caption: 'Exposed rubble-stone walls, stone window seats, carved dark oak four-poster and Persian rug.' }
    ],
    roomSpecs: [
      ['Vaulted Stone Great Hall', '12.2m × 6.5m', 'Concealed floor power traps let gaffers light without running cables across doorway'],
      ['Turret Spiral Staircase', '2.4m diameter', 'Three window embrasures give natural side-light on climbs'],
      ['Gothic Four-Poster Chamber', '6.8m × 5.6m', '1st-floor level via wide manor stairs (no need to haul heavy kit up narrow turret!)']
    ],
    rules: [
      'Beeswax candles and water-based atmospheric haze ARE permitted inside the stone Great Hall!',
      'Heavy camera/lighting carts reach upper bedrooms via the wider 1830 manor staircase rather than the medieval spiral.'
    ]
  },

  /* ==================== 8. RURAL & FARM (3) ==================== */
  {
    id: 'farmhouse',
    name: 'Ballinhassig Stone Farmhouse',
    area: 'Ballinhassig',
    county: 'Cork',
    province: 'Munster',
    style: 'Rural & Farm',
    era: '1860s Two-Storey Limewashed Farmhouse',
    sqm: 190,
    beds: 4,
    ceilings: '2.55m exposed pine beams',
    film: 110,
    stills: 60,
    deposit: 600,
    host: 'Mairéad O.',
    hostRole: 'Artisan baker & dairy smallholder',
    responseTime: 'Usually replies within 2 hours',
    rooms: 'Cream-Aga flagstone kitchen with pine dresser, piano parlour, patchwork quilt bedroom, cobbled yard & red-door barns',
    crew: 30,
    parking: 'Cobbled & gravel farmyard fits 10 vehicles + adjacent dry machinery shed',
    power: 'Single-phase 63A farmhouse + 32A farmyard workshop socket',
    access: 'Private farm lane off quiet boreen; wide double doors into courtyard & kitchen',
    sound: 'Rolling green Cork pasture valley — birdsong, zero road hum',
    light: 'Warm south-facing sash windows across both kitchen flagstones and beamed parlour',
    nearby: '16 min from Cork Airport · 20 min from Cork City',
    tags: ['Traditional farmhouse', 'Aga kitchen', 'Food & drama shoots', 'Cork'],
    summary: 'Warm, deeply photogenic 19th-century Cork stone farmhouse just 16 minutes from Cork Airport. Its cream Aga kitchen — with worn flagstones, blue-willow pine dresser and timber ceiling joists — is one of Munster\'s finest food-commercial and period family locations.',
    photos: [
      { src: 'img/farmhouse.jpg', label: 'Aga Farmhouse Kitchen', caption: 'Cream Aga cooker in limewashed stone inglenook, flagstone floor, pine dresser and farmhouse table.' },
      { src: 'img/loc/farmhouse_2.jpg', label: 'Stone Farmhouse Exterior', caption: 'Two-storey limewashed stone farmhouse with gravel yard and rolling green Cork pastures.' },
      { src: 'img/loc/farmhouse_3.jpg', label: 'Beamed Piano Parlour', caption: 'Upright timber piano, whitewashed fireplace, exposed beams and sash window to fields.' },
      { src: 'img/loc/farmhouse_4.jpg', label: 'Patchwork Farmhouse Bedroom', caption: 'Painted white floorboards, pitched rafters, pine bedstead and deep window reveal.' },
      { src: 'img/loc/farmhouse_5.jpg', label: 'Cobbled Yard & Red Barns', caption: 'Cobbled farmyard with whitewashed stone outbuildings, red timber doors and vintage tractor shed.' }
    ],
    roomSpecs: [
      ['Flagstone Aga Kitchen', '6.2m × 5.0m', 'Plenty of width behind the 8-seat pine table for 2-camera food or family dialogue setups'],
      ['Farmhouse Parlour', '4.9m × 4.4m', 'Tuned upright piano cleared for live sync-sound playing on camera'],
      ['Cobbled Stone Farmyard', '22m × 18m', '360° period agricultural courtyard — vintage tractor can stay in frame or roll out']
    ],
    rules: [
      'Aga stays warm year-round; modern backup oven in back utility room available for food stylists!',
      'Dry whitewashed granary loft serves as crew catering and client room.'
    ]
  },
  {
    id: 'barn_wexford',
    name: 'Blackstairs Converted Granite Barn',
    area: 'Rathnure, near Enniscorthy',
    county: 'Wexford',
    province: 'Leinster',
    style: 'Rural & Farm',
    era: '1850s Granite Coach Barn (Converted 2021)',
    sqm: 235,
    beds: 3,
    ceilings: '5.8m open Douglas-fir king-post trusses',
    film: 205,
    stills: 100,
    deposit: 950,
    host: 'Darragh & Julie B.',
    hostRole: 'Landscape architect & ceramicist',
    responseTime: 'Usually replies within 3 hours',
    rooms: 'Soaring granite-and-truss living hall with arched cart window, oak-and-Aga barn kitchen with meadow doors, glass-balustrade loft bedroom',
    crew: 35,
    parking: 'Walled gravel courtyard & meadow gate holds 12+ vehicles',
    power: '3-phase 63A (former grain-dryer supply retained on property!)',
    access: '2.6m wide double timber barn doors open flat onto meadow & gravel drive — roll largest carts straight in',
    sound: 'Sunny Southeast foothills location 400m up private lane — complete rural quiet',
    light: '3.8m tall arched cart-bay glazing + meadow barn doors flood textured granite walls with soft daylight',
    nearby: '18 min from Enniscorthy · 1 hr 10 min from Ardmore Studios down M11',
    tags: ['Converted barn', 'Granite & timber trusses', 'Lifestyle & commercials', '3-phase power'],
    summary: 'Warm Wexford granite agricultural barn transformed with soaring Douglas-fir king-post trusses, polished concrete floors, tall steel-framed arched cart glazing and wide timber doors opening straight onto Blackstairs wildflower meadows.',
    photos: [
      { src: 'img/loc/barn_wexford_1.jpg', label: 'Granite Barn Courtyard', caption: 'Long 1850s Wexford granite barn with arched steel cart-bay window and dry-stone courtyard.' },
      { src: 'img/loc/barn_wexford_2.jpg', label: 'Trussed Barn Great Room', caption: '5.8m Douglas-fir timber trusses, exposed granite masonry, polished concrete and steel stair.' },
      { src: 'img/loc/barn_wexford_3.jpg', label: 'Meadow-Door Kitchen', caption: 'Black Aga in granite lintel hearth, oak dining table and double barn doors open to green hills.' },
      { src: 'img/loc/barn_wexford_4.jpg', label: 'Mezzanine Loft Bedroom', caption: 'Glass-fronted loft bedroom under heavy timber rafters with skylight and granite gable.' }
    ],
    roomSpecs: [
      ['Vaulted Barn Living Hall', '11.4m × 6.0m', 'Timber roof trusses & mezzanine give rock-solid high camera and lighting vantage points'],
      ['Barn Kitchen & Dining', '6.8m × 5.6m', '2.4m wide double timber doors open directly to meadow for seamless indoor-outdoor shots'],
      ['Mezzanine Bedroom', '6.0m × 4.4m', 'Frameless glass balustrade overlooks the full length of the barn']
    ],
    rules: [
      'Direct M11 motorway run from South Dublin / Ardmore Studios in ~70 minutes.',
      'Pottery barn annex next door has 3-phase power, WC and trestle tables ready for crew catering.'
    ]
  },
  {
    id: 'bog_connemara',
    name: 'Maam Cross Turf-Cutter\'s Croft',
    area: 'Recess / Maam Cross',
    county: 'Galway',
    province: 'Connacht',
    style: 'Rural & Farm',
    era: 'c. 1900 Corrugated-Roof Bogland Stone Croft',
    sqm: 64,
    beds: 1,
    ceilings: '3.4m open corrugated tin & rough rafters',
    film: 130,
    stills: 70,
    deposit: 500,
    host: 'Máirtín Ó F.',
    hostRole: 'Sheep farmer & Gaeltacht guide',
    responseTime: 'Usually replies within 4 hours',
    rooms: 'Smoky stone-hearth room with red sugan chairs, bog-window wash table, ladder sleeping loft, turf stack & Twelve Bens bogland',
    crew: 25,
    parking: 'Hardcore forestry lay-by 60m behind hill ridge holds 8 tech vehicles completely hidden from 360° horizon!',
    power: 'Off-grid location — gravel pad behind peat bank hides silenced generator with 50m cable run',
    access: 'Firm stone bog track right to cottage gable',
    sound: 'Complete Connemara wilderness — wind over bog cotton and distant curlews, zero modern hum',
    light: 'Iconic shifting Connemara cloud shadows racing across golden bogland and Twelve Bens peaks',
    nearby: '45 min from Galway City · 25 min from Clifden & Peacockes Hotel base',
    tags: ['Connemara bogland', '360° period horizon', 'Twelve Bens mountains', 'Western / folk cinema'],
    summary: 'An iconic, isolated stone-and-rusted-tin croft sitting alone in golden Connemara blanket bog with the Twelve Bens mountains rising behind and a stack of black turf at the gable. Zero modern buildings or pylons in sight — a breathtaking 360° cinematic exterior and sparse period interior.',
    photos: [
      { src: 'img/loc/bog_connemara_1.jpg', label: 'Croft & Twelve Bens', caption: 'Isolated stone cottage with rusted tin roof and black turf stack amid Connemara bog pools and mountains.' },
      { src: 'img/loc/bog_connemara_2.jpg', label: 'Smoky Hearth Room', caption: 'Soot-darkened limewashed stone chimney, iron pot over turf embers and traditional red sugan chairs.' },
      { src: 'img/loc/bog_connemara_3.jpg', label: 'Bog-Lough Window', caption: 'Enamel washbasin on worn pine table beside deep-set sash framing bogland and lough.' },
      { src: 'img/loc/bog_connemara_4.jpg', label: 'Ladder Sleeping Loft', caption: 'Wooden ladder ascending to rough-sawn pine loft platform beneath exposed corrugated iron roof.' }
    ],
    roomSpecs: [
      ['Main Hearth Room', '4.8m × 4.0m', 'Soot-patina stone hearth & red chairs look like an Irish painting straight out of camera'],
      ['Timber Sleeping Loft', '4.0m × 2.4m', 'Elevated platform gives dramatic wide top-shot down onto hearth and doorway'],
      ['Surrounding Blanket Bog', '360° clear horizon', 'Hidden rear ridge hides crew vehicles 60m away so drone & wide 18mm shots see zero modern trace']
    ],
    rules: [
      'Crew vehicles must stay on the firm stone track and hardcore lay-by (do not drive onto soft blanket bog).',
      'Portable toilet trailer required on multi-hour crew shoots (host coordinates local delivery from Clifden if needed).'
    ]
  }
];

window.L = id => window.LISTINGS.find(l => l.id === id);

/* Persist newly requested bookings & status modifications across location.html <-> index.html */
window.BOOKING_REF_START = 1843;
window.SEEDED_BOOKINGS_COUNT = 31; // seeded refs: 1843 .. 1873
window.refTxt = id => `n: ${id}`;

window.EXTRA_BOOKINGS_KEY = 'django_extra_bookings_v2';
window.BOOKING_STATUS_KEY = 'django_booking_status_v2';
window.SHORTLIST_KEY = 'django_scout_shortlist_v1';

window.loadExtraBookings = function(){
  try { return JSON.parse(localStorage.getItem(window.EXTRA_BOOKINGS_KEY) || '[]'); }
  catch(_){ return []; }
};
window.nextBookingRef = function(){
  const list = window.loadExtraBookings();
  const maxExtra = list.reduce((m, b) => Math.max(m, +b.id || 0), 0);
  return Math.max(window.BOOKING_REF_START + window.SEEDED_BOOKINGS_COUNT - 1, maxExtra) + 1;
};
window.saveExtraBooking = function(b){
  const list = window.loadExtraBookings();
  if (!b.id || b.id < window.BOOKING_REF_START) b.id = window.nextBookingRef();
  list.push(b);
  try { localStorage.setItem(window.EXTRA_BOOKINGS_KEY, JSON.stringify(list)); } catch(_){}
  return b;
};
window.loadStatusOverrides = function(){
  try { return JSON.parse(localStorage.getItem(window.BOOKING_STATUS_KEY) || '{}'); }
  catch(_){ return {}; }
};
window.saveStatusOverride = function(id, status){
  const map = window.loadStatusOverrides();
  map[id] = status;
  try { localStorage.setItem(window.BOOKING_STATUS_KEY, JSON.stringify(map)); } catch(_){}
};
window.loadShortlist = function(){
  try { return JSON.parse(localStorage.getItem(window.SHORTLIST_KEY) || '[]'); }
  catch(_){ return []; }
};
window.toggleShortlist = function(id){
  const s = window.loadShortlist();
  const idx = s.indexOf(id);
  if (idx >= 0) s.splice(idx, 1); else s.push(id);
  try { localStorage.setItem(window.SHORTLIST_KEY, JSON.stringify(s)); } catch(_){}
  return s.includes(id);
};

/* ==================== ACCOUNTS, AUTH & CUSTOM HOMEOWNER LISTINGS ==================== */
window.CUSTOM_LISTINGS_KEY = 'django_custom_listings_v1';
window.LISTING_EDITS_KEY   = 'django_listing_edits_v1';
window.ACCOUNTS_KEY        = 'django_accounts_v1';
window.SESSION_KEY         = 'django_session_v1';
window.BOOKING_NOTES_KEY   = 'django_booking_owner_notes_v1';
window.HOST_LEADS_KEY      = 'django_host_leads_v1';
window.LIST_DRAFT_KEY      = 'django_list_draft_v1';

window.loadHostLeads = function(){
  try { return JSON.parse(localStorage.getItem(window.HOST_LEADS_KEY) || '[]'); }
  catch(_){ return []; }
};
window.saveHostLead = function(lead){
  const list = window.loadHostLeads();
  list.unshift(Object.assign({ id: 'ld_' + Date.now(), createdAt: new Date().toISOString() }, lead));
  try { localStorage.setItem(window.HOST_LEADS_KEY, JSON.stringify(list)); } catch(_){}
  return list[0];
};

window.loadCustomListings = function(){
  try { return JSON.parse(localStorage.getItem(window.CUSTOM_LISTINGS_KEY) || '[]'); }
  catch(_){ return []; }
};
window.saveCustomListing = function(listing){
  const list = window.loadCustomListings();
  const idx = list.findIndex(x => x.id === listing.id);
  if (idx >= 0) list[idx] = listing; else list.push(listing);
  try { localStorage.setItem(window.CUSTOM_LISTINGS_KEY, JSON.stringify(list)); } catch(_){}
  const memIdx = window.LISTINGS.findIndex(x => x.id === listing.id);
  if (memIdx >= 0) Object.assign(window.LISTINGS[memIdx], listing);
  else window.LISTINGS.unshift(listing);
  return listing;
};

window.loadListingEdits = function(){
  try { return JSON.parse(localStorage.getItem(window.LISTING_EDITS_KEY) || '{}'); }
  catch(_){ return {}; }
};
window.saveListingEdit = function(listingId, patch){
  const all = window.loadListingEdits();
  all[listingId] = Object.assign({}, all[listingId] || {}, patch);
  try { localStorage.setItem(window.LISTING_EDITS_KEY, JSON.stringify(all)); } catch(_){}
  const target = window.L(listingId);
  if (target) Object.assign(target, patch);
  return target;
};

window.loadOwnerBookingNotes = function(){
  try { return JSON.parse(localStorage.getItem(window.BOOKING_NOTES_KEY) || '{}'); }
  catch(_){ return {}; }
};
window.saveOwnerBookingNote = function(bookingId, data){
  const all = window.loadOwnerBookingNotes();
  all[bookingId] = Object.assign({}, all[bookingId] || {}, data, { updatedAt: new Date().toISOString() });
  try { localStorage.setItem(window.BOOKING_NOTES_KEY, JSON.stringify(all)); } catch(_){}
  return all[bookingId];
};

/* Hydrate custom homeowner listings and saved edits into window.LISTINGS on startup */
(function hydrateListings(){
  const custom = window.loadCustomListings();
  for (let i = custom.length - 1; i >= 0; i--){
    const c = custom[i];
    if (c && c.id && !window.LISTINGS.some(x => x.id === c.id)){
      window.LISTINGS.unshift(c);
    }
  }
  const edits = window.loadListingEdits();
  window.LISTINGS.forEach(l => {
    if (!l.minHours) l.minHours = window.MIN_HOURS;
    if (!l.blockedDates) l.blockedDates = [];
    if (!l.listingStatus) l.listingStatus = 'live';
    if (edits[l.id]) Object.assign(l, edits[l.id]);
  });
})();

/* Simple deterministic password hash (sync fallback + SHA-256 support) so plain passwords aren't stored raw */
window.hashPass = function(pw){
  const s = 'django_ie_salt_v1::' + String(pw || '');
  let h1 = 0xdeadbeef ^ s.length, h2 = 0x41c6ce57 ^ s.length;
  for (let i = 0; i < s.length; i++){
    const ch = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 'djh1$' + (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
};

window.DEFAULT_FOUNDER_EMAIL = 'hadi@django.ie';
window.DEFAULT_FOUNDER_PASS  = 'django-founder';

window.loadAccounts = function(){
  let list = [];
  try { list = JSON.parse(localStorage.getItem(window.ACCOUNTS_KEY) || '[]'); }
  catch(_){ list = []; }
  let changed = false;
  if (!list.some(a => a.role === 'founder')){
    list.unshift({
      id: 'acc_founder',
      role: 'founder',
      name: 'Hadi (Django Founder)',
      email: window.DEFAULT_FOUNDER_EMAIL,
      phone: '+353 87 000 0000',
      pwHash: window.hashPass(window.DEFAULT_FOUNDER_PASS),
      listingIds: [],
      createdAt: '2026-12-29T12:00:00Z'
    });
    changed = true;
  }
  if (!list.some(a => a.id === 'acc_demo_siobhan')){
    list.push({
      id: 'acc_demo_siobhan',
      role: 'homeowner',
      name: 'Siobhán Brennan',
      publicHost: 'Siobhán B.',
      email: 'siobhan@merrionhouse.ie',
      phone: '+353 87 214 6610',
      address: '14 Merrion Square North, Dublin 2, D02 X000',
      iban: 'IE29 AIBK 9311 5212 3456 78',
      pwHash: window.hashPass('merrion90'),
      listingIds: ['georgian'],
      createdAt: '2026-12-30T10:00:00Z'
    });
    changed = true;
  }
  if (changed){
    try { localStorage.setItem(window.ACCOUNTS_KEY, JSON.stringify(list)); } catch(_){}
  }
  return list;
};

window.saveAccounts = function(list){
  try { localStorage.setItem(window.ACCOUNTS_KEY, JSON.stringify(list)); } catch(_){}
  return list;
};

window.getSession = function(){
  try {
    const raw = JSON.parse(localStorage.getItem(window.SESSION_KEY) || 'null');
    if (!raw || !raw.accountId) return null;
    const acc = window.loadAccounts().find(a => a.id === raw.accountId);
    return acc || null;
  } catch(_){ return null; }
};

window.setSession = function(accountId){
  if (!accountId){
    try { localStorage.removeItem(window.SESSION_KEY); } catch(_){}
    return null;
  }
  try { localStorage.setItem(window.SESSION_KEY, JSON.stringify({ accountId, ts: Date.now() })); } catch(_){}
  return window.getSession();
};

window.signInDjango = function(email, password){
  const em = String(email || '').trim().toLowerCase();
  const accounts = window.loadAccounts();
  const acc = accounts.find(a => a.email.toLowerCase() === em || (a.role === 'founder' && em === 'founder@django.ie'));
  if (!acc) return { ok:false, error:'No account found with that email address.' };
  if (acc.pwHash !== window.hashPass(password)) return { ok:false, error:'Incorrect password. Please try again.' };
  window.setSession(acc.id);
  return { ok:true, account:acc };
};

window.registerHomeownerAccount = function({ name, email, phone, password, address, iban, listingId }){
  const em = String(email || '').trim().toLowerCase();
  if (!em || !em.includes('@')) return { ok:false, error:'Please enter a valid email address.' };
  if (!password || String(password).length < 6) return { ok:false, error:'Please choose a password of at least 6 characters.' };
  const accounts = window.loadAccounts();
  const existing = accounts.find(a => a.email.toLowerCase() === em);
  if (existing){
    return { ok:false, error:'An account with this email already exists. Sign in first to add another home.' };
  }
  const parts = String(name || 'Homeowner').trim().split(/\s+/);
  const publicHost = parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.` : parts[0];
  const acc = {
    id: 'acc_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    role: 'homeowner',
    name: String(name || 'Homeowner').trim(),
    publicHost,
    email: em,
    phone: String(phone || '').trim(),
    address: String(address || '').trim(),
    iban: String(iban || '').trim(),
    pwHash: window.hashPass(password),
    listingIds: listingId ? [listingId] : [],
    createdAt: new Date().toISOString()
  };
  accounts.push(acc);
  window.saveAccounts(accounts);
  window.setSession(acc.id);
  return { ok:true, account:acc };
};

window.attachListingToAccount = function(accountId, listingId){
  const accounts = window.loadAccounts();
  const acc = accounts.find(a => a.id === accountId);
  if (!acc) return null;
  if (!acc.listingIds) acc.listingIds = [];
  if (!acc.listingIds.includes(listingId)) acc.listingIds.push(listingId);
  window.saveAccounts(accounts);
  return acc;
};

window.updateAccountDetails = function(accountId, patch){
  const accounts = window.loadAccounts();
  const acc = accounts.find(a => a.id === accountId);
  if (!acc) return null;
  if (patch.email){
    const em = String(patch.email).trim().toLowerCase();
    if (accounts.some(a => a.id !== accountId && a.email.toLowerCase() === em)){
      return { ok:false, error:'That email is already used by another account.' };
    }
    acc.email = em;
  }
  ['name', 'phone', 'address', 'iban', 'publicHost'].forEach(k => {
    if (patch[k] !== undefined) acc[k] = String(patch[k]).trim();
  });
  if (patch.newPassword && String(patch.newPassword).length >= 6){
    acc.pwHash = window.hashPass(patch.newPassword);
  }
  window.saveAccounts(accounts);
  return { ok:true, account:acc };
};

window.accountForListing = function(listingId){
  return window.loadAccounts().find(a => a.role === 'homeowner' && Array.isArray(a.listingIds) && a.listingIds.includes(listingId)) || null;
};

/* Access control checks:
   - Founder: can access Your Console AND every homeowner's dashboard.
   - Homeowner: can ONLY access their own listingId(s); never Your Console or other homeowners.
   - Visitor / Production: can NEVER access Your Console or any homeowner's dashboard. */
window.canAccessConsole = function(session){
  const s = session === undefined ? window.getSession() : session;
  return !!(s && s.role === 'founder');
};
window.canAccessHostDashboard = function(listingId, session){
  const s = session === undefined ? window.getSession() : session;
  if (!s) return false;
  if (s.role === 'founder') return true;
  if (s.role === 'homeowner'){
    if (!listingId) return Array.isArray(s.listingIds) && s.listingIds.length > 0;
    return Array.isArray(s.listingIds) && s.listingIds.includes(listingId);
  }
  return false;
};
window.maskIban = function(iban){
  const clean = String(iban || '').replace(/\s+/g, '');
  if (!clean) return 'Not added yet';
  if (clean.length <= 8) return clean;
  return clean.slice(0, 4) + ' •••• •••• ' + clean.slice(-4);
};
