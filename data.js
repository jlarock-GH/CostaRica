// All the site's content lives here. Edit this file to change text, towns or phrases.

// Local drivers. PLACEHOLDERS: replace with real people before sharing the site.
// If the list is empty, the page says it is coming soon.
const DRIVERS = [
  { name: '[DRIVER NAME]', towns: '[TOWNS COVERED]', whatsapp: '[WHATSAPP]' },
  { name: '[DRIVER NAME]', towns: '[TOWNS COVERED]', whatsapp: '[WHATSAPP]' },
  { name: '[DRIVER NAME]', towns: '[TOWNS COVERED]', whatsapp: '[WHATSAPP]' }
];

const G = 'https://jlarock-gh.github.io/CostaRica/cities/';

// home / zoom: label offset in px from the pin, for the whole-coast and zoomed-in map
const TOWNS = [
  { id: 'lascatalinas', name: 'Las Catalinas', lat: 10.4817, lon: -85.7885, home: [-46, -52], zoom: [-30, -14], url: G + 'lascatalinas.html',
    tag: 'Car-free beach town',
    intro: 'A completely car-free, Mediterranean-style village tucked into the Guanacaste hillsides, with quiet trails and ocean views.',
    facts: [
      { k: 'The beach', v: 'Enter near the restaurants, where you will find hammocks and a few toys for the kids.' },
      { k: 'Don’t miss', v: 'The walking trail to north beach: beautiful sand and plenty of open space.' },
      { k: 'At sunset', v: 'Take a table at the beachfront restaurant.' },
      { k: 'Heads up', v: 'Give north beach a few hours, and head back before the tide comes in.' }],
    hero: 'images/lascatalinas-1.jpg', heroAlt: 'Las Catalinas on its hillside, seen across the rocks from north beach',
    img2: 'images/lascatalinas-2.jpg', alt2: 'Clear shallow water with islands on the horizon',
    img3: 'images/lascatalinas-3.jpg', alt3: 'The dirt walking trail to north beach' },
  { id: 'potrero', name: 'Playa Potrero', lat: 10.4505, lon: -85.7745, home: [-66, -27], zoom: [30, 2], url: G + 'potrero.html',
    tag: 'Tranquil bay with dark sand',
    intro: 'A calm crescent bay with a small-town feel, friendly locals and more good places to eat than you would expect.',
    facts: [
      { k: 'The beach', v: 'Dark sand and warm water, with two restaurants right on the sand.' },
      { k: 'Don’t miss', v: 'Walk the beach to Nita Coffee in the morning.' },
      { k: 'Where to eat', v: 'Indian food in town, or the roadside soda on the way to Flamingo.' },
      { k: 'Heads up', v: 'Venomous sea snakes are rare: one sighting in three years, by the boats at the far end. Keep your distance.' }],
    hero: 'images/potrero-1.jpg', heroAlt: 'Pink and orange sunset over the whole of Potrero bay',
    img2: 'images/potrero-2.jpg', alt2: 'Someone photographing the sunset from the dark sand',
    img3: 'images/potrero-3.jpg', alt3: 'Waves rolling in after sundown' },
  { id: 'flamingo', name: 'Playa Flamingo', lat: 10.4325, lon: -85.7935, home: [-46, 1], zoom: [-30, 16], url: G + 'flamingo.html',
    tag: 'White sand and a marina',
    intro: 'Bright white sand, clearer water than most Costa Rican beaches, and a marina for catamaran cruises and deep-sea fishing.',
    facts: [
      { k: 'The beach', v: 'The south side is calm and never busy. The north side gets livelier, but there is usually space.' },
      { k: 'In the water', v: 'Never too rough, and good for body surfing.' },
      { k: 'Don’t miss', v: 'Monkeys in the trees on the way to the marina.' },
      { k: 'Heads up', v: 'Bring your own shade. The south side is a good spot to pitch a beach tent.' }],
    hero: 'images/flamingo-1.jpg', heroAlt: 'Golden sunset over the water at Playa Flamingo',
    img2: 'images/flamingo-2.jpg', alt2: 'Wide pale beach with a driftwood log',
    img3: 'images/flamingo-3.jpg', alt3: 'White sand under a deep blue sky' },
  { id: 'grande', name: 'Playa Grande', lat: 10.334, lon: -85.849, home: [-34, 4], zoom: [-30, 0], url: G + 'grande.html',
    tag: 'Surf and turtle haven',
    intro: 'A huge protected beach across the inlet from Tamarindo, known for nesting sea turtles and a serious beach break.',
    facts: [
      { k: 'The beach', v: 'Almost an hour to walk end to end, and far less crowded than Tamarindo.' },
      { k: 'In the water', v: 'Surfing is good. Swimming is just OK.' },
      { k: 'Don’t miss', v: 'Watching turtles dig their nests at night.' },
      { k: 'Heads up', v: 'Crocodiles are said to live in the inlet, so don’t wade across. There are fewer restaurants here too.' }],
    hero: 'images/grande-1.jpg', heroAlt: 'Red sun setting behind lines of surf at Playa Grande',
    img2: 'images/grande-2.jpg', alt2: 'Evening light on an empty stretch of sand',
    img3: 'images/grande-3.jpg', alt3: 'The wide beach at dusk' },
  { id: 'samara', name: 'Playa Sámara', lat: 9.8805, lon: -85.529, home: [-34, 32], zoom: [-34, 40], url: G + 'samara.html',
    tag: 'Gentle reef coast',
    intro: 'A reef breaks the swell before it reaches shore, which makes this one of the safest places in the country for a first surf lesson.',
    facts: [
      { k: 'The beach', v: 'Stretches for miles, and gets even bigger at low tide.' },
      { k: 'In the water', v: 'Shallow and largely free of undertows.' },
      { k: 'Don’t miss', v: 'Playa Carrillo, 10 minutes along the coast road. Spend the morning there and be back for dinner.' },
      { k: 'Heads up', v: 'Scorpions can turn up indoors. A sting isn’t deadly, but get it looked at.' }],
    hero: 'images/samara-1.jpg', heroAlt: 'Rippled sand and green hills at Playa Sámara',
    img2: 'images/samara-2.jpg', alt2: 'Sea stack silhouetted at low tide',
    img3: 'images/samara-3.jpg', alt3: 'Sunset over the waves at Sámara' },
  { id: 'jaco', name: 'Jacó Beach', lat: 9.615, lon: -84.632, home: [-34, 24], zoom: [-34, 20], url: G + 'jaco.html',
    tag: 'Lively surf town',
    intro: 'The biggest and loudest stop on the map: easy surf, busy restaurants and plenty of nightlife.',
    facts: [
      { k: 'The town', v: 'Markets, fresh fruit, good places to eat and a wide range of places to stay.' },
      { k: 'In the water', v: 'Beginners should surf the south side. Only some spots are good for swimming.' },
      { k: 'Don’t miss', v: 'Playa Blanca, just north of town, for monkeys and a great view.' },
      { k: 'Heads up', v: 'Family friendly by day. After dark it is bars, gambling and parties.' }],
    hero: 'images/jaco-1.jpg', heroAlt: 'People and dogs on Jacó beach at sunset',
    img2: 'images/jaco-2.jpg', alt2: 'A white-faced capuchin monkey in the trees at Playa Blanca',
    img3: 'images/jaco-3.jpg', alt3: 'Swimmers in the cove at Playa Blanca, seen from above' }
];

// Plain place names printed on the map
const PLACES = [
  { name: 'Pacific Ocean', lat: 9.6, lon: -86.0, sea: 1 },
  { name: 'Liberia airport (LIR)', lat: 10.593, lon: -85.544, air: 1 },
  { name: 'Nicoya', lat: 10.148, lon: -85.452 },
  { name: 'Puntarenas', lat: 9.9763, lon: -84.80 },
  { name: 'Lake Arenal', lat: 10.56, lon: -84.86 },
  { name: 'San José airport (SJO)', lat: 9.994, lon: -84.209, air: 1, left: 1 },
  { name: 'Tamarindo', lat: 10.2993, lon: -85.8371, near: 1 },
  { name: 'Playa Carrillo', lat: 9.872, lon: -85.493, near: 1 },
  { name: 'Playa Blanca', lat: 9.704, lon: -84.665, near: 1 }
];

// [situation, Spanish, how to say it, meaning]
const PHRASES = [
  ['Basics', 'Buenas', 'BWEH-nahs', 'Hi. Works any time of day.'],
  ['Basics', 'Con mucho gusto', 'kohn MOO-cho GOOS-toh', 'You’re welcome. Ticos say this instead of “de nada.”'],
  ['Basics', '¿Habla inglés?', 'AH-blah een-GLEHS', 'Do you speak English?'],
  ['At the soda', 'Soda', 'SOH-dah', 'A local, inexpensive Costa Rican restaurant. Not a drink.'],
  ['At the soda', 'Un casado, por favor', 'oon kah-SAH-doh, pohr fah-VOHR', 'The set plate of the day: rice, beans, salad and a main.'],
  ['At the soda', 'La cuenta, por favor', 'lah KWEHN-tah, pohr fah-VOHR', 'The bill, please.'],
  ['Getting around', '¿Cuánto cuesta ir a Sámara?', 'KWAHN-toh KWEHS-tah eer ah SAH-mah-rah', 'How much to go to Sámara? Ask before you get in.'],
  ['Getting around', '¿Dónde alquilan carritos de golf?', 'DOHN-deh ahl-KEE-lahn kah-REE-tohs deh golf', 'Where can I rent a golf cart?'],
  ['Where you’re staying', '¿Tiene aire acondicionado?', 'TYEH-neh EYE-reh ah-kohn-dee-syoh-NAH-doh', 'Do you have air conditioning? Crucial on the coast.'],
  ['Where you’re staying', '¿Se puede tomar el agua?', 'seh PWEH-deh toh-MAHR el AH-gwah', 'Is the water OK to drink?'],
  ['At the beach', '¿Es seguro nadar aquí?', 'ehs seh-GOO-roh nah-DAHR ah-KEE', 'Is it safe to swim here?'],
  ['At the beach', '¡Ayuda!', 'ah-YOO-dah', 'Help!']
];
