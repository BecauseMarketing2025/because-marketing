// Makes public/tools/phone-words.txt, the word list behind /what-does-my-phone-number-spell.
// Only needed to change the list. In an empty folder: npm i wordlist-english@1.2.1 cuss@2.2.0 naughty-words@1.2.0
// then from the repo: node scripts/make-phone-words.mjs <that folder>/node_modules
// Words come from SCOWL by Kevin Atkinson (wordlist-english, free to use with its notice, kept in public/tools/phone-words-license.txt).
// The other two packages are only used to leave rude words out.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const dir = process.argv[2];
if (!dir) throw new Error('Pass the node_modules folder that holds the word packages.');
const { cuss } = await import(pathToFileURL(`${dir}/cuss/index.js`));
const naughty = new Set(JSON.parse(readFileSync(`${dir}/naughty-words/en.json`, 'utf8')));
const list = (s) => s.trim().split(/\s+/);

// Short words need choosing by hand: most two- and three-letter entries in a dictionary read as noise on a phone number.
const TWO = list('am an as at be by do go he hi if in is it me my no of on or so to up us we');
const NOT_THREE = list('con doe eke ere hat hes huh nay nil thy ado apt ups ids ail ale bop cob cox coy cur dun ebb eel elf ewe fen fez fib fro gab gnu gob goo hew hoe icy ifs ilk ins ire ivy keg lob lop lug mar mas mat mes mew mow mys nab nit nod non ode ohm ohs ore ova pap pas pep pew pis ply pry pus qua rib rue rum rut sag sic sod sop sup tat tot urn vex vie wad wan wok woo wot yak yam yen yew eon');
// Words people put on trucks and signs, plus places and first names. They rank above everything else (level 6).
const EXTRA = list(`
  got hvac bbq diy seo atm spa vet gym web app law pet car cpa llc usa taxi tow roof roofs roofer roofing plumb plumber drain drains pipe
  pipes repair floor floors tile paint painter fence deck decks pool pools lawn lawns mow tree trees pest bugs maid maids clean cleaner build builder remodel
  solar electric cool heat heating cooling air home homes house house sold loan loans realty rent legal lawyer injury hurt help dentist dental smile doctor
  health clinic chiro therapy yoga fitness pizza taco tacos burger coffee cafe eats food wings donuts cake cakes catering flowers gifts jewelry
  auto autos cars truck trucks tires brakes mechanic towing movers moving haul junk storage photo photos video music party events studio design print signs brand fire hot
  phone cell sleep mattress bed beds insure tax taxes money cash bank gold travel tours cruise hotel golf boat boats fish hunt ranch cowboy
  texas houston katy dallas austin plano waco laredo humble spring conroe miami boston denver vegas chicago atlanta phoenix florida nola
  brandon stephen james john robert michael david william richard joseph thomas charles chris daniel matt matthew anthony mark steven paul andrew josh kenneth kevin brian george tim ron
  jason ryan jacob gary eric jon scott justin larry frank greg ray sam ben alex jack henry adam nathan peter kyle noah ethan carl keith roger terry sean jesse joe bryan billy
  bruce ralph roy eugene louis philip bobby johnny randy howard carlos juan luis jose mike dave steve tom jim bob rob rick dan tony jeff nick zach luke seth cody travis dylan
  mary patty linda barbara susan jessica sarah karen lisa nancy betty sandra ashley emily donna carol amanda melissa debbie laura rebecca sharon cindy kathy amy angela anna
  emma nicole helen katie rachel janet maria heather diane julie joyce olivia kelly lauren megan andrea hannah jackie martha gloria teresa ann sara madison julia
  grace judy abby denise beth amber marilyn brittany danielle sophia natalie diana brooke kayla alexis lori tammy tina wendy crystal erin holly stacy tracy kim
  jen liz sue meg pam jill jenny becky mandy lucy claire chloe zoe mia ella ava lily ruby stella laurie
`);
const KEEP = new Set(list('chug chugs chunky jig jigs triplex tinker tinkers stringer rigger yank yanks kumquat sooty drug drugs radical gable gables nook pistol pixie smack spade spades swallow greaser god sexy tang whiz fruitcake'));
const RUDE = /fuck|shit|nigg|cunt|fag|whor|slut|rapi|raping|rapes|porn|molest|incest|masturb|ejac|pedo|pedera|wank|bitch|piss|dyke|bastard|damn|suicid|murder|sodom|genital|vagin|penis|penile|testic|nazi|coon|spaz|tard$|tards|lynch|slaver|orgas|erotic|harlot|bosom|douch|jew|crotch|turd|fart|rectal|anus|scrot|necro|corps|corpse|killer|killing|execut|terroris|breast|enslav|scumbag|titillat|slag|crapp|orally|buttock|poop|sexless/;
const rude = (w) => !KEEP.has(w) && (cuss[w] >= 1 || cuss[w.replace(/s$/, '')] >= 1 || naughty.has(w) || naughty.has(w.replace(/s$/, '')) || RUDE.test(w));

const words = new Map(); // word -> how common it is, 5 = everyday
const add = (w, level) => { if (!rude(w) && !(words.get(w) >= level)) words.set(w, level); };
for (const [size, level] of [[10, 5], [20, 4], [35, 3], [40, 2], [50, 2], [55, 1]]) {
  for (const set of ['english', 'american']) {
    for (const w of JSON.parse(readFileSync(`${dir}/wordlist-english/${set}-words-${size}.json`, 'utf8'))) {
      if (!/^[a-z]{3,10}$/.test(w)) continue; // no names, hyphens or apostrophes
      if (w.length === 3 && (size > 35 || NOT_THREE.includes(w))) continue;
      if (w.length === 4 && size > 50) continue;
      if (w.length > 7 && size > 35) continue; // these only ever fit when the area code is spelled too
      add(w, level);
    }
  }
}
TWO.forEach((w) => add(w, 3));
EXTRA.forEach((w) => words.set(w, 6));
// One line per level, most common first.
const out = [6, 5, 4, 3, 2, 1].map((l) => `${l} ${[...words].filter(([, v]) => v === l).map(([w]) => w).sort().join(' ')}`).join('\n');
writeFileSync('public/tools/phone-words.txt', out + '\n');
copyFileSync(`${dir}/wordlist-english/Copyright`, 'public/tools/phone-words-license.txt');
console.log(`${words.size} words, ${Math.round(out.length / 1024)} KB`);
