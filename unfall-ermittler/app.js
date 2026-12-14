{
const NB = ' ';
const W = {
  wann: ['wann', 'Wann?'], wo: ['wo', 'Wo?'], wer: ['wer', 'Wer?'],
  was: ['was', 'Was?'], wie: ['wie', 'Wie?'], folgen: ['folgen', 'Folgen?'], art: ['art', 'Unfallart?'], ueb: ['ueb', 'Was & Wo?']
};

const CASES = [
 {short: 'Porsche im Gartenzaun', town: 'Regensburg',
  head: 'Porsche [[zaun:~kracht in Gartenzaun]]',
  art: '[[ort:Regensburg.]] Bereits [[tag:am Samstag]] ^ereignete sich ein Unfall [[stelle:an der Einmündung Dornierstraße in den Hochweg]]. [[zeit:Gegen 5.20' + NB + 'Uhr]] ^befuhr [[porsche:der Fahrer eines Porsche Cayenne]] den Hochweg in westliche Richtung. [[stelle:An der Einmündung Dornierstraße]] [[kurve:^schnitt]] [[unbek:ein bislang unbekannter Fahrzeugführer]] [[kurve:die Kurve und ^bog^ein in den Hochweg ein]]. Aufgrund dieses Fahrmanövers [[schreck:^erschrak]] [[porsche:der 20-jährige Porschefahrer]] und [[pedal:^verwechselte in der Folge das Brems- mit dem Gaspedal]]. [[kontrolle:Er ^verlor die Kontrolle über sein Fahrzeug]] und [[zaun:^fuhr in einen gegenüberliegenden Gartenzaun]]. Es ^entstand [[schaden:ein Schaden in Höhe von etwa 55' + NB + '000' + NB + 'Euro]]. [[unbek:Der unbekannte Fahrzeugführer]] [[flucht:^verließ die Örtlichkeit, ohne seinen gesetzlichen Verpflichtungen nachzukommen]]. Zeugen ~sollen sich mit der Verkehrspolizeiinspektion unter der Telefonnummer (09' + NB + '41)' + NB + '506' + NB + '2921 in Verbindung setzen.',
  show: {kurve: 'schnitt … die Kurve und bog in den Hochweg ein', zaun: 'fuhr in einen gegenüberliegenden Gartenzaun'},
  steps: [
   {w: 'wann', q: 'Wann ist der Unfall passiert?', sub: 'Finde den Tag und die Uhrzeit.', need: ['tag', 'zeit'], hint: 'Suche einen Wochentag und eine Zahl mit „Uhr“.'},
   {w: 'wo', q: 'Wo ist der Unfall passiert?', sub: 'Finde die Stadt und die genaue Stelle.', need: ['ort', 'stelle'], hint: 'Die Stadt steht ganz am Anfang. Die Stelle ist dort, wo zwei Straßen zusammenkommen.'},
   {w: 'wer', q: 'Wer war beim Unfall dabei?', sub: 'Finde die zwei Autofahrer.', need: ['porsche', 'unbek'], hint: 'Ein Fahrer hat ein bestimmtes Auto. Den anderen Fahrer kennt niemand.'},
   {w: 'was', q: 'Was ist passiert?', sub: 'Wo ist der Porsche gelandet?', need: ['zaun'], hint: 'Lies, wo das Auto am Ende hineingefahren ist.'},
   {w: 'wie', q: 'Wie kam es zum Unfall?', sub: 'Finde den Ablauf in der richtigen Reihenfolge.', need: ['kurve', 'schreck', 'pedal', 'kontrolle'], ordered: true,
    ask: ['Was passierte zuerst?', 'Was passierte dann mit dem Porschefahrer?', 'Was hat er dann falsch gemacht?', 'Was passierte danach mit dem Auto?'],
    hints: ['Der unbekannte Fahrer fährt nicht ordentlich um die Ecke.', 'Wie fühlt sich der Porschefahrer in diesem Moment?', 'Er tritt auf das falsche Pedal.', 'Er kann das Auto nicht mehr lenken.']},
   {w: 'folgen', q: 'Welche Folgen hat der Unfall?', sub: 'Finde zwei Folgen.', need: ['schaden', 'flucht'], hint: 'Eine Folge kostet viel Geld. Und ein Fahrer bleibt nicht am Unfallort.'}
  ]},

 {short: 'Überholen auf der A3', town: 'Hohenfels',
  head: 'A3: Fahrer ~übersieht überholendes Auto',
  art: '[[ort:Hohenfels.]] Ein Unfall ^ereignete sich [[tag:am Donnerstag]] [[zeit:gegen 17.10' + NB + 'Uhr]] [[stelle:auf der A3]]. Wie die Polizei ~mitteilt, [[ueberh:^wollte]] [[lkw:ein Fahrer eines Sattelzuges]] [[ueberh:einen vorausfahrenden Lastwagen überholen]]. [[uebers:Beim Ausscheren auf den linken Fahrstreifen ~habe er einen gerade überholenden Pkw ~übersehen]]. [[auswe:Dieser ^wich^aus nach links aus]] und [[planke:^touchierte dabei die Mittelschutzplanke]], ~schreibt die Polizei. [[bmw:Der BMW-Fahrer]] [[unverl:^blieb unverletzt]]. An der Leitplanke und am Auto [[schaden:^entstand Schaden in Höhe von gesamt 15' + NB + '000' + NB + 'Euro]]. [[lkw:Der Lkw-Fahrer]] [[sicher:^musste nach Angaben der Polizei eine Sicherheitsleistung hinterlegen]], ehe er weiterfahren ^durfte.',
  show: {ueberh: 'wollte … einen vorausfahrenden Lastwagen überholen'},
  steps: [
   {w: 'wann', q: 'Wann ist der Unfall passiert?', sub: 'Finde den Tag und die Uhrzeit.', need: ['tag', 'zeit'], hint: 'Suche einen Wochentag und eine Zahl mit „Uhr“.'},
   {w: 'wo', q: 'Wo ist der Unfall passiert?', sub: 'Finde den Ort und die Straße.', need: ['ort', 'stelle'], hint: 'Der Ort steht ganz am Anfang. Die Straße ist eine Autobahn.'},
   {w: 'wer', q: 'Wer war beim Unfall dabei?', sub: 'Finde die zwei Fahrer.', need: ['lkw', 'bmw'], hint: 'Einer fährt einen großen Sattelzug, der andere ein Auto einer bestimmten Marke.'},
   {w: 'was', q: 'Was ist passiert?', sub: 'Woran ist das Auto gestoßen?', need: ['planke'], hint: 'Das Auto hat etwas in der Mitte der Autobahn berührt.'},
   {w: 'wie', q: 'Wie kam es zum Unfall?', sub: 'Finde den Ablauf in der richtigen Reihenfolge.', need: ['ueberh', 'uebers', 'auswe'], ordered: true,
    ask: ['Was wollte der Lkw-Fahrer machen?', 'Welchen Fehler hat er dabei gemacht?', 'Was hat das Auto dann gemacht?'],
    hints: ['Er wollte an einem anderen Lastwagen vorbeifahren.', 'Er hat jemanden nicht gesehen.', 'Das Auto wollte dem Lkw nicht zu nahe kommen.']},
   {w: 'folgen', q: 'Welche Folgen hat der Unfall?', sub: 'Finde drei Folgen.', need: ['unverl', 'schaden', 'sicher'], hint: 'Wie geht es dem Fahrer? Was kostet es? Was muss der Lkw-Fahrer tun, bevor er weiterfahren darf?'}
  ]},

 {short: 'Unfallflucht am Parkplatz', town: 'Regensburg',
  head: 'Auto ~angefahren und Unfallflucht ~begangen',
  art: '[[ort:Regensburg.]] [[tag:Am Freitagvormittag]] [[was:^beschädigte]] [[unbek:ein bislang unbekannter Fahrzeugführer]] [[auto:ein]] [[stelle:auf dem Parkplatz des Donau-Einkaufszentrums]] [[auto:abgestelltes Auto]]. [[unbek:Der Verursacher]] [[flucht:^kam^nach seinen Pflichten als Unfallbeteiligter nicht nach. Er ^entfernte sich, ohne sich um die Schadensregulierung zu kümmern]]. [[schaden:Es ^entstand leichter Sachschaden]]. Die Polizeiinspektion Regensburg Nord [[hinw:~bittet um Hinweise]] unter (09' + NB + '41)' + NB + '5' + NB + '06' + NB + '22' + NB + '21.',
  show: {auto: 'ein … abgestelltes Auto', was: 'beschädigte'},
  steps: [
   {w: 'wann', q: 'Wann ist der Unfall passiert?', sub: 'Finde den Tag und die Tageszeit.', need: ['tag'], hint: 'Ein Wochentag und eine Tageszeit stecken in einem langen Wort.'},
   {w: 'wo', q: 'Wo ist der Unfall passiert?', sub: 'Finde die Stadt und die genaue Stelle.', need: ['ort', 'stelle'], hint: 'Die Stadt steht ganz am Anfang. Die Stelle ist ein Platz zum Parken.'},
   {w: 'wer', q: 'Wer oder was war beim Unfall dabei?', sub: 'Finde den Fahrer und das Auto, das getroffen wurde.', need: ['unbek', 'auto'], hint: 'Den Fahrer kennt niemand. Das andere Auto stand nur da.'},
   {w: 'was', q: 'Was ist passiert?', sub: 'Was hat der Fahrer mit dem Auto gemacht?', need: ['was'], hint: 'Suche ein Tunwort: Das Auto ist danach kaputt.'},
   {w: 'wie', q: 'Wie kam es zum Unfall?', sub: 'Lies genau: Steht im Bericht, wie es passiert ist?', none: true,
    hint: 'Gibt es einen Satz, der erklärt, warum der Fahrer das Auto getroffen hat?',
    noneText: 'Richtig! Der Bericht verrät nicht, wie es passiert ist. Das weiß die Polizei noch nicht.'},
   {w: 'folgen', q: 'Welche Folgen hat der Unfall?', sub: 'Finde drei Folgen.', need: ['flucht', 'schaden', 'hinw'], hint: 'Der Fahrer bleibt nicht da. Etwas ist kaputt. Und die Polizei braucht Hilfe.'}
  ]},

 {short: 'Garagentor beschädigt', town: 'Regensburg',
  head: 'Gegen Garagentor ~gefahren',
  art: '[[ort:Regensburg.]] [[tag:Am 21.' + NB + 'Februar]] [[zeit:zwischen 9 und 18' + NB + 'Uhr]] ^kam^zu es [[stelle:in der Augsburger Straße]] zu [[flucht:einem unerlaubten Entfernen vom Unfallort]]. [[unbek:Ein bislang unbekanntes Fahrzeug]] [[was:^fuhr gegen das Garagentor eines Mehrparteienhauses]]. [[unbek:Der Unfallbeteiligte]] [[flucht:^kam^nach seinen Pflichten nicht nach und ^fuhr^davon davon]]. [[schaden:Es ^entstand Schaden im niedrigen fünfstelligen Bereich]]. Da sich niemand als Verursacher ~gemeldet ~hat, [[polizei:~ermittelt nun die Polizei]]. Die Polizeiinspektion Regensburg Nord ~nimmt Hinweise unter (09' + NB + '41)' + NB + '506' + NB + '2221 entgegen.',
  show: {flucht: 'kam seinen Pflichten nicht nach und fuhr davon'},
  steps: [
   {w: 'wann', q: 'Wann ist der Unfall passiert?', sub: 'Finde das Datum und die Zeit.', need: ['tag', 'zeit'], hint: 'Suche einen Monat und Zahlen mit „Uhr“. Die Zeit ist hier ziemlich lang.'},
   {w: 'wo', q: 'Wo ist der Unfall passiert?', sub: 'Finde die Stadt und die Straße.', need: ['ort', 'stelle'], hint: 'Die Stadt steht ganz am Anfang. Die Straße ist nach einer anderen Stadt benannt.'},
   {w: 'wer', q: 'Wer hat den Unfall verursacht?', sub: 'Finde das Fahrzeug.', need: ['unbek'], hint: 'Niemand weiß, welches Fahrzeug es war.'},
   {w: 'was', q: 'Was ist passiert?', sub: 'Wogegen ist das Fahrzeug gefahren?', need: ['was'], hint: 'Es ist etwas an einem großen Haus.'},
   {w: 'wie', q: 'Wie kam es zum Unfall?', sub: 'Lies genau: Steht im Bericht, wie es passiert ist?', none: true,
    hint: 'Gibt es einen Satz, der erklärt, warum das Fahrzeug gegen das Tor gefahren ist?',
    noneText: 'Richtig! Der Bericht verrät nicht, wie es passiert ist. Darum ermittelt die Polizei.'},
   {w: 'folgen', q: 'Welche Folgen hat der Unfall?', sub: 'Finde drei Folgen.', need: ['flucht', 'schaden', 'polizei'], hint: 'Der Fahrer ist weg. Etwas kostet Geld. Und die Polizei hat jetzt Arbeit.'}
  ]},

 {short: 'Lkw verliert Auflieger', town: 'Regensburg',
  head: 'Unfall auf der A93',
  art: '[[ort:Regensburg.]] [[tag:Gestern Vormittag]] [[was:^verlor]] [[stelle:auf der A93 in Fahrtrichtung Holledau auf Höhe des Autobahnkreuzes Regensburg]] [[lkw:ein Lastwagen]] [[was:seinen Sattelauflieger]]. Ursache für den Unfall [[defekt:^war ein technischer Defekt]]. [[bruch:Durch den Bruch der Sattelkupplung]] [[loest:^löste sich der Anhänger von der Zugmaschine]] und [[loest:^blieb auf dem rechten Fahrstreifen stehen]]. Da sich die Unfallörtlichkeit auf Höhe des Einfädelstreifens der A3 ^befand, [[sperr:^musste diese für etwa zehn Minuten komplett gesperrt werden]]. [[schaden:Es ^entstand bei dem Unfall Sachschaden am Lastwagen und an der Fahrbahndecke]].',
  show: {was: 'verlor … seinen Sattelauflieger', loest: 'löste sich der Anhänger von der Zugmaschine und blieb auf dem rechten Fahrstreifen stehen'},
  steps: [
   {w: 'wann', q: 'Wann ist der Unfall passiert?', sub: 'Finde den Tag und die Tageszeit.', need: ['tag'], hint: 'Hier steht kein Wochentag, sondern ein Wort für „der Tag vor heute“.'},
   {w: 'wo', q: 'Wo ist der Unfall passiert?', sub: 'Finde die Stadt und die genaue Stelle.', need: ['ort', 'stelle'], hint: 'Die Stadt steht ganz am Anfang. Die Stelle ist auf einer Autobahn – lies bis zum Autobahnkreuz.'},
   {w: 'wer', q: 'Wer war beim Unfall dabei?', sub: 'Finde das Fahrzeug.', need: ['lkw'], hint: 'Es ist ein großes Fahrzeug.'},
   {w: 'was', q: 'Was ist passiert?', sub: 'Was hat der Lastwagen verloren?', need: ['was'], hint: 'Suche das Tunwort „verlor“ und was danach kommt.'},
   {w: 'wie', q: 'Wie kam es zum Unfall?', sub: 'Finde den Ablauf in der richtigen Reihenfolge.', need: ['defekt', 'bruch', 'loest'], ordered: true,
    ask: ['Was war die Ursache?', 'Was ist dabei kaputtgegangen?', 'Was passierte dann mit dem Anhänger?'],
    hints: ['Am Lastwagen war etwas technisch nicht in Ordnung.', 'Ein Teil, das Anhänger und Zugmaschine verbindet, ist gebrochen.', 'Der Anhänger hat sich gelöst und ist stehen geblieben.']},
   {w: 'folgen', q: 'Welche Folgen hat der Unfall?', sub: 'Finde zwei Folgen.', need: ['sperr', 'schaden'], hint: 'Die Autobahn konnte kurz niemand befahren. Und etwas ist kaputt.'}
  ]},
 {short: 'Fahrradunfall Rosengasse', town: 'Ingolstadt', sortAfter: true, noDate: true,
  head: '[[hwas:Fahrradunfall]] [[hwo:in der Rosengasse]]',
  art: '[[tag:Am Samstag, den 12.' + NB + 'Mai 2018]], ^ereignete sich [[zeit:gegen 15:00' + NB + 'Uhr]] [[stelle:in der Rosengasse]] [[ort:in Ingolstadt]] [[unfallart:ein Fahrradunfall]].\n\n[[junge:Ein 10-jähriger Junge]] ^fuhr [[kinder:mit seiner Schwester und seinen zwei Freunden]] auf dem Radweg zum Spielplatz. Der Junge ^fuhr vorne, die anderen ^folgten ihm im vorgeschriebenen Abstand. [[frau:Eine Frau]] ^war [[frau:mit ihrem Hund]] ebenfalls auf dem Radweg unterwegs. [[leine:Sie ^beachtete die Kindergruppe nicht und ^ließ den Hund von der Leine]]. [[entgegen:Der Hund ^lief^entgegen der Gruppe entgegen und ^steuerte^zu direkt auf den Jungen zu]]. [[auswei:Dieser ^konnte nicht mehr ausweichen]]. [[sturz:Der junge Radfahrer ^verlor das Gleichgewicht und ^stürzte auf die Fahrbahn]]. Seine Begleiter ^konnten rechtzeitig bremsen.\n\n[[eltern:Die anderen Kinder ^verständigten sofort die Eltern des Verletzten]]. [[verl:Der 10-Jährige ^zog^zu sich eine Schürfwunde am Knie zu und ^brach sich das linke Handgelenk]]. [[schaden:Am Fahrrad ^entstand ein Sachschaden von 200' + NB + 'Euro]].',
  show: {frau: 'Eine Frau … mit ihrem Hund'},
  cards: [['folgen', 'Welche Folgen?', 'Schluss', 'Eltern verständigt, Verletzungen, 200 Euro Schaden'],
          ['wer', 'Wer war beteiligt?', 'Hauptteil', 'Junge, Schwester, zwei Freunde, Frau mit Hund'],
          ['ueb', 'Was und wo – ganz kurz?', 'Überschrift', 'Fahrradunfall in der Rosengasse'],
          ['wann', 'Wann?', 'Einleitung', 'Samstag, 12. Mai 2018, gegen 15 Uhr'],
          ['wie', 'Wie kam es zum Unfall?', 'Hauptteil', 'Hund ohne Leine läuft auf den Jungen zu'],
          ['art', 'Welche Unfallart?', 'Einleitung', 'Fahrradunfall'],
          ['was', 'Was ist genau passiert?', 'Hauptteil', 'Junge kann nicht ausweichen und stürzt'],
          ['wo', 'Wo?', 'Einleitung', 'Rosengasse in Ingolstadt']],
  steps: [
   {w: 'ueb', part: 'Überschrift', q: 'Was verrät die Überschrift?', sub: 'Finde in der Überschrift, was passiert ist und wo.', need: ['hwas', 'hwo'], hint: 'Die Überschrift steht ganz oben in großer Schrift.'},
   {w: 'wann', part: 'Einleitung', q: 'Wann ist der Unfall passiert?', sub: 'Finde das Datum und die Uhrzeit.', need: ['tag', 'zeit'], hint: 'Suche einen Tag mit Datum und eine Zahl mit „Uhr“.'},
   {w: 'wo', part: 'Einleitung', q: 'Wo ist der Unfall passiert?', sub: 'Finde die Straße und die Stadt.', need: ['stelle', 'ort'], hint: 'Beide stehen im ersten Absatz.'},
   {w: 'art', part: 'Einleitung', q: 'Welche Unfallart war es?', sub: 'Finde im Text, was für ein Unfall es war.', need: ['unfallart'], hint: 'Das Wort endet auf „-unfall“. Es steht am Ende des ersten Absatzes.'},
   {w: 'wer', part: 'Hauptteil', q: 'Wer war beteiligt?', sub: 'Finde den Jungen, die anderen Kinder und die Frau.', need: ['junge', 'kinder', 'frau'], hint: 'Ein Junge ist nicht allein unterwegs. Und auf dem Radweg ist noch jemand mit einem Tier.'},
   {w: 'wie', part: 'Hauptteil', q: 'Wie kam es zu dem Unfall?', sub: 'Finde den Ablauf in der richtigen Reihenfolge.', need: ['leine', 'entgegen'], ordered: true,
    ask: ['Was hat die Frau falsch gemacht?', 'Was hat der Hund dann gemacht?'],
    hints: ['Der Hund war zuerst an etwas festgemacht.', 'Der Hund rennt auf jemanden zu.']},
   {w: 'was', part: 'Hauptteil', q: 'Was ist genau passiert?', sub: 'Finde, was mit dem Jungen passiert ist – der Reihe nach.', need: ['auswei', 'sturz'], ordered: true,
    ask: ['Was konnte der Junge nicht mehr?', 'Was passierte dann?'],
    hints: ['Er konnte dem Hund nicht mehr aus dem Weg fahren.', 'Er fällt vom Fahrrad.']},
   {w: 'folgen', part: 'Schluss', q: 'Welche Folgen hatte der Unfall?', sub: 'Finde drei Folgen: Wie wurde geholfen? Welche Verletzungen? Welcher Schaden?', need: ['eltern', 'verl', 'schaden'], hint: 'Alle drei Folgen stehen im letzten Absatz.'}
  ]}
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const col = k => `var(--${k})`;
const $ = id => document.getElementById(id);

let vctr = 0;
const clean = s => s.replace(/[\^~]([^\s^]+)(?:\^[^\s^]+)?/g, '$1');
function build(src, texts) {
  let out = '', last = 0, m;
  const re = /\[\[(\w+):(.+?)\]\]/g;
  const words = (s, t) => s.split(/(\s+)/).map(p => {
    if (!p) return '';
    if (/^\s+$/.test(p)) return p;
    if (p[0] === '^' || p[0] === '~') {
      const kind = p[0], [w, part] = p.slice(1).split('^'), mm = w.match(/^(.*?)([.,;:!?)]*)$/);
      const v = kind === '~' ? '~' : (part ? `${mm[1].toLowerCase()} … ${part}` : mm[1].toLowerCase());
      const vi = kind === '^' ? ` data-vi="${vctr++}"` : '';
      return `<span class="w" tabindex="0" role="button" data-t="${t || ''}" data-v="${esc(v)}"${vi}>${esc(mm[1])}</span>${esc(mm[2])}`;
    }
    if (!/[\p{L}\p{N}]/u.test(p)) return esc(p);
    return `<span class="w" tabindex="0" role="button" data-t="${t || ''}">${esc(p)}</span>`;
  }).join('');
  while ((m = re.exec(src))) {
    out += words(src.slice(last, m.index));
    if (!texts[m[1]]) texts[m[1]] = clean(m[2]).replace(/\.$/, '');
    out += `<span class="ph" data-p="${m[1]}">${words(m[2], m[1])}</span>`;
    last = re.lastIndex;
  }
  return out + words(src.slice(last));
}

const PARTS = ['Überschrift', 'Einleitung', 'Hauptteil', 'Schluss'];
const ORDER = ['ueb', 'wann', 'wo', 'art', 'wer', 'wie', 'was', 'folgen'];
const fresh = () => ({cur: 0, found: [], hint: false, msg: null, marks: [], solved: false, sortDone: false, place: {}, sel: null, smsg: null, bad: []});
const state = CASES.map(fresh);
const inSort = i => CASES[i].sortAfter && state[i].cur >= CASES[i].steps.length && !state[i].sortDone;
CASES.forEach(c => { c.texts = {}; c.owner = {}; c.steps.forEach((s, i) => (s.need || []).forEach(t => c.owner[t] = i)); });
let ci = 0;

function renderFiles() {
  $('files').innerHTML = CASES.map((c, i) => `<button class="file" aria-current="${i === ci}" data-i="${i}">
    <small>Fall ${i + 1}</small><span>${esc(c.short)}</span>${mode === 'v' ? `<b class="ok" style="color:var(--verb)">${vCount(i)}/${VTOTAL[i]}</b>` : state[i].solved ? '<b class="ok">✓ gelöst</b>' : ''}</button>`).join('');
}

function openCase(i) {
  ci = i;
  const c = CASES[i], st = state[i];
  vctr = 0;
  $('head').innerHTML = build(c.head, c.texts);
  $('art').innerHTML = c.art.split('\n\n').map(p => `<p>${build(p, c.texts)}</p>`).join('');
  Object.assign(c.texts, c.show || {});
  $('town').textContent = c.town;
  if (!c.noDate) $('art').querySelector('.w').classList.add('place');
  st.marks.forEach(([t, k]) => mark(t, k));
  document.querySelectorAll('.w[data-vi]').forEach(e => { if (V.found.has(ci + ':' + e.dataset.vi)) e.classList.add('vfound'); });
  renderFiles();
  const cur = $('files').querySelector('[aria-current=true]'); if (cur) $('files').scrollTo({left: cur.offsetLeft - 20, behavior: 'smooth'});
  render();
}

function renderSteps() {
  const c = CASES[ci], st = state[ci];
  $('steps').innerHTML = c.steps.map((s, i) => `<li class="${i < st.cur ? 'done' : i === st.cur ? 'now' : ''}" style="${i < st.cur ? 'background:' + col(s.w) : ''}">${W[s.w][1]}</li>`).join('');
}

function render() {
  const c = CASES[ci], st = state[ci], card = $('card');
  document.body.classList.toggle('vmode', mode === 'v');
  if (mode === 'v') { document.querySelector('.wrap').classList.remove('sorting'); return renderVerb(); }
  document.querySelector('.wrap').classList.toggle('sorting', inSort(ci));
  if (inSort(ci)) return renderSort();
  renderSteps();
  if (st.cur >= c.steps.length) return renderEnd();
  const s = c.steps[st.cur];
  card.style.setProperty('--mark', col(s.w));

  if (s.none) {
    const done = st.found.length > 0;
    card.innerHTML = `<p class="q">${s.q}</p><p class="sub">${s.sub}</p>
      ${done ? `<p class="msg good">${esc(s.noneText)}</p>` : st.msg ? `<p class="msg ${st.msg.c}">${esc(st.msg.t)}</p>` : st.hint ? `<p class="msg">Tipp: ${esc(s.hint)}</p>` : `<p class="msg">Klicke im Artikel auf die Antwort – oder auf den Knopf, wenn es nicht im Text steht.</p>`}
      <div class="row">${done ? nextBtn(c, st) : `<button class="btn main" id="none">Das steht nicht im Text</button><button class="btn" id="hint">Tipp</button>`}</div>`;
    bind(c, st);
    return;
  }

  const done = st.found.length === s.need.length;
  const ask = s.ordered && !done ? `<p class="sub" style="color:var(--ink);font-weight:700">${esc(s.ask[st.found.length])}</p>` : '';
  const dots = s.need.map((_, i) => `<span class="dot ${i < st.found.length ? 'on' : ''}">${s.ordered ? i + 1 : i < st.found.length ? '✓' : ''}</span>`).join('');
  const list = st.found.length ? `<ul class="found ${s.ordered ? 'num' : ''}">${st.found.map(t => `<li>${esc(c.texts[t])}</li>`).join('')}</ul>` : '';
  const hint = s.ordered ? s.hints[st.found.length] : s.hint;
  card.innerHTML = `<p class="q">${s.q}</p><p class="sub">${s.sub}</p>${ask}
    <div class="count">${dots}<span>${st.found.length} von ${s.need.length} gefunden</span></div>
    ${done ? `<p class="msg good">Richtig! Du hast alles gefunden.</p>` : st.msg ? `<p class="msg ${st.msg.c}">${esc(st.msg.t)}</p>` : st.hint ? `<p class="msg">Tipp: ${esc(hint)}</p>` : `<p class="msg">Klicke im Artikel auf die passenden Wörter.</p>`}
    ${list}
    <div class="row">${done ? nextBtn(c, st) : `<button class="btn" id="hint">Tipp</button>`}</div>`;
  bind(c, st);
}


function renderSort() {
  const st = state[ci], card = $('card');
  card.style.setProperty('--mark', 'var(--ink)');
  const CARDS = CASES[ci].cards;
  const chip = ([k, label, , ans]) => `<button class="chip ${st.sel === k ? 'sel' : ''} ${st.bad.includes(k) ? 'bad' : ''}" draggable="true" data-k="${k}" style="${st.place[k] && st.smsg && st.smsg.c === 'good' ? 'background:' + col(k) + ';color:#1d1a16;border-color:transparent' : ''}">${esc(label)}<small>${esc(ans)}</small></button>`;
  const pool = CARDS.filter(([k]) => !st.place[k]);
  const inBox = p => CARDS.filter(([k]) => st.place[k] === p).sort((x, y) => (st.smsg && st.smsg.c === 'good') ? ORDER.indexOf(x[0]) - ORDER.indexOf(y[0]) : 0);
  const done = st.smsg && st.smsg.c === 'good';
  card.innerHTML = `<p class="q">Wo gehören die W-Fragen hin?</p>
    <p class="sub">${done ? 'So ist ein Unfallbericht aufgebaut. Vergleiche mit den Absätzen im Artikel.' : 'Ordne jede Karte dem richtigen Teil des Unfallberichts zu. Tippe eine Karte an und dann das passende Feld. Die Absätze im Artikel helfen dir.'}</p>
    ${pool.length ? `<div class="pool" id="pool">${pool.map(chip).join('')}</div>` : ''}
    <div class="grid4">${PARTS.map((p, i) => `<div class="box ${st.sel && !done ? 'ready' : ''}" data-p="${p}" role="button" tabindex="0"><h4>${i + 1}. ${p}</h4>${inBox(p).map(chip).join('')}</div>`).join('')}</div>
    ${st.smsg ? `<p class="msg ${st.smsg.c}" style="margin-top:14px">${esc(st.smsg.t)}</p>` : ''}
    <div class="row">${done ? `<button class="btn main" id="start">Fall abschließen</button>` : !pool.length ? `<button class="btn main" id="check">Prüfen</button>` : ''}</div>`;
  const chk = $('check'), go = $('start');
  if (chk) chk.onclick = () => {
    const wrong = CASES[ci].cards.filter(([k, , p]) => st.place[k] !== p).map(x => x[0]);
    if (!wrong.length) { st.smsg = {t: 'Super! Alles richtig zugeordnet.', c: 'good'}; st.bad = []; }
    else { st.bad = wrong; wrong.forEach(k => delete st.place[k]); st.smsg = {t: wrong.length === 1 ? 'Eine Karte war im falschen Feld. Sie liegt wieder oben – versuch es noch einmal.' : `${wrong.length} Karten waren im falschen Feld. Sie liegen wieder oben – versuch es noch einmal.`, c: 'bad'}; }
    st.sel = null; renderSort();
  };
  if (go) go.onclick = () => { st.sortDone = true; st.solved = true; renderFiles(); render(); window.scrollTo({top: 0, behavior: 'smooth'}); };
}

function sortPick(k) { const st = state[ci]; if (st.smsg && st.smsg.c === 'good') return; if (st.place[k]) { delete st.place[k]; st.sel = null; } else st.sel = st.sel === k ? null : k; st.smsg = null; st.bad = []; renderSort(); }
function sortDrop(p, k) { const st = state[ci]; k = k || st.sel; if (!k || (st.smsg && st.smsg.c === 'good')) return; st.place[k] = p; st.sel = null; st.smsg = null; st.bad = []; renderSort(); }
const cardEl = $('card');
cardEl.addEventListener('click', e => {
  if (!inSort(ci)) return;
  const ch = e.target.closest('.chip'), bx = e.target.closest('.box');
  if (bx && state[ci].sel) return sortDrop(bx.dataset.p);
  if (ch) return sortPick(ch.dataset.k);
});
cardEl.addEventListener('keydown', e => { const bx = e.target.closest('.box'); if (bx && !e.target.closest('.chip') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sortDrop(bx.dataset.p); } });
cardEl.addEventListener('dragstart', e => { const ch = e.target.closest('.chip'); if (ch) e.dataTransfer.setData('text/plain', ch.dataset.k); });
cardEl.addEventListener('dragover', e => { if (e.target.closest('.box')) e.preventDefault(); });
cardEl.addEventListener('drop', e => { const bx = e.target.closest('.box'); if (bx) { e.preventDefault(); sortDrop(bx.dataset.p, e.dataTransfer.getData('text/plain')); } });

function nextBtn(c, st) { return `<button class="btn main" id="next">${st.cur < c.steps.length - 1 ? 'Weiter zur nächsten Frage' : c.sortAfter ? 'Weiter: W-Fragen zuordnen' : 'Fall abschließen'}</button>`; }

function bind(c, st) {
  const n = $('next'), h = $('hint'), no = $('none');
  if (n) { n.onclick = () => { st.cur++; st.found = []; st.hint = false; st.msg = null; if (st.cur >= c.steps.length && !c.sortAfter) st.solved = true; renderFiles(); render(); window.scrollTo({top: 0, behavior: 'smooth'}); }; n.focus({preventScroll: true}); }
  if (h) h.onclick = () => { st.hint = true; st.msg = null; render(); };
  if (no) no.onclick = () => { st.found = ['none']; st.msg = null; render(); };
}

function renderEnd() {
  const c = CASES[ci], st = state[ci], card = $('card');
  card.style.setProperty('--mark', 'var(--ok)');
  const nextOpen = state.findIndex(x => !x.solved);
  card.innerHTML = `<p class="q">Fall ${ci + 1} gelöst!</p><p class="sub">Das hast du im Bericht herausgefunden:</p>
    <div class="sum">${c.steps.map((s, i) => `${s.part && s.part !== (c.steps[i - 1] || {}).part ? `<h3>${s.part}</h3>` : ''}<div><b style="background:${col(s.w)}">${W[s.w][1]}</b><span>${s.none ? '<i>steht nicht im Text</i>' : s.need.map((t, i) => (s.ordered ? (i + 1) + '. ' : '') + esc(c.texts[t])).join(s.ordered ? '<br>' : ' · ')}</span></div>`).join('')}</div>
    <div class="row">${nextOpen >= 0 ? `<button class="btn main" id="nextcase">Zum nächsten Fall</button>` : ''}<button class="btn" id="again">Fall noch einmal</button></div>`;
  const nc = $('nextcase');
  if (nc) nc.onclick = () => { openCase(nextOpen); window.scrollTo({top: 0, behavior: 'smooth'}); };
  $('again').onclick = () => { Object.assign(st, fresh()); openCase(ci); window.scrollTo({top: 0, behavior: 'smooth'}); };
}

function mark(t, k) {
  document.querySelectorAll(`.ph[data-p="${t}"]`).forEach(e => { e.classList.add('on'); e.style.setProperty('--hl', col(k)); });
  document.querySelectorAll(`.w[data-t="${t}"]`).forEach(e => e.classList.add('hit'));
}

function miss(el, text) {
  const st = state[ci];
  el.classList.remove('miss'); void el.offsetWidth; el.classList.add('miss');
  setTimeout(() => el.classList.remove('miss'), 900);
  st.msg = {t: text, c: 'bad'}; render();
}

function pick(el) {
  const c = CASES[ci], st = state[ci];
  if (st.cur >= c.steps.length || el.classList.contains('hit')) return;
  const s = c.steps[st.cur], t = el.dataset.t;
  if (s.none) {
    if (st.found.length) return;
    if (t && c.owner[t] !== undefined) return miss(el, 'Das ist wichtig! Aber es beantwortet eine andere W-Frage.');
    return miss(el, 'Bist du sicher? Steht hier wirklich, wie es passiert ist?');
  }
  if (st.found.length === s.need.length) return;
  if (t && c.owner[t] === st.cur && !st.found.includes(t)) {
    if (s.ordered && s.need[st.found.length] !== t) return miss(el, 'Das gehört zum Ablauf. Aber es passiert später. ' + s.ask[st.found.length]);
    st.found.push(t); st.marks.push([t, s.w]); mark(t, s.w); st.hint = false;
    st.msg = st.found.length < s.need.length ? {t: 'Gut gefunden! Suche weiter.', c: 'good'} : null;
    return render();
  }
  if (t && c.owner[t] !== undefined && c.owner[t] !== st.cur) return miss(el, 'Das ist wichtig! Aber es beantwortet eine andere W-Frage.');
  miss(el, 'Das passt noch nicht. Lies den Satz noch einmal genau.');
}

// ---------- Verben-Modus ----------
let mode = 'w';
const VTOTAL = CASES.map(c => ((c.head + ' ' + c.art).match(/(?:^|[\s:])\^/g) || []).length);
const VSUM = VTOTAL.reduce((x, y) => x + y, 0);
const V = {found: new Set(), counts: {}, order: [], msg: null, last: null, stage: 'hunt', picks: []};
const vCount = i => [...V.found].filter(k => k.startsWith(i + ':')).length;
const INK = ['#8a5a00', '#2f6b1f', '#1f5f99', '#a0378a', '#b8560f', '#6a45b8', '#1a7d72', '#b3261e'];

function cloudHTML(pick) {
  if (!V.order.length) return '<div class="cloud empty">Deine Wortwolke ist noch leer. Finde das erste Verb!</div>';
  return `<div class="cloud ${pick ? 'picking' : ''}">${V.order.map((v, i) => {
    const n = V.counts[v], fs = Math.min(17 + (n - 1) * 8, 46);
    const sel = pick && V.picks.includes(v);
    return `<button class="cw ${v === V.last && !pick ? 'new' : ''} ${sel ? 'sel' : ''}" data-cw="${esc(v)}" style="font-size:${fs}px;color:${INK[i % INK.length]}" ${pick ? '' : 'tabindex="-1"'}>${esc(v)}${n > 1 ? `<sup>${n}</sup>` : ''}</button>`;
  }).join('')}</div>`;
}

function renderVerb() {
  const card = $('card');
  card.style.setProperty('--mark', 'var(--verb)');
  const distinct = V.order.length;
  if (V.stage === 'pick') {
    card.innerHTML = `<p class="q">Wähle 10 Verben für dein Heft</p>
      <p class="sub">Tippe in deiner Wortwolke 10 wichtige Verben an.</p>
      <div class="count"><span><b>${V.picks.length}</b> von 10 ausgewählt</span></div>
      ${cloudHTML(true)}
      <div class="row"><button class="btn main" id="vdone" ${V.picks.length === 10 ? '' : 'disabled'}>Fertig</button><button class="btn" id="vback">Weiter suchen</button></div>`;
  } else if (V.stage === 'done') {
    card.innerHTML = `<p class="q">Meine 10 wichtigen Verben</p>
      <p class="sub">in der 1. Vergangenheit (Präteritum)</p>
      <ol class="heft">${V.picks.map(v => `<li>${esc(v)}</li>`).join('')}</ol>
      <p class="msg">Schreibe die 10 Verben ordentlich auf einen Zettel und klebe ihn in dein Heft.</p>
      <div class="row"><button class="btn" id="vchange">Auswahl ändern</button><button class="btn" id="vback">Weiter suchen</button></div>`;
  } else {
    const here = vCount(ci), tot = VTOTAL[ci];
    const m = V.msg ? `<p class="msg ${V.msg.c}">${V.msg.t}</p>` : `<p class="msg">Klicke im Artikel auf ein Verb in der 1. Vergangenheit.</p>`;
    card.innerHTML = `<p class="q">Verben-Jagd</p>
      <p class="sub">Finde Verben in der 1. Vergangenheit (Präteritum), zum Beispiel <i>er fuhr</i> oder <i>sie lief</i>.</p>
      <div class="count"><span>In diesem Artikel: <b>${here} von ${tot}</b> · Insgesamt: <b>${V.found.size} von ${VSUM}</b></span></div>
      ${m}
      ${cloudHTML(false)}
      <div class="row"><button class="btn" id="vhint">Tipp</button>${distinct >= 10 ? `<button class="btn main" id="vpick">10 Verben fürs Heft auswählen</button>` : `<span class="sub" style="margin:auto 0">Ab 10 verschiedenen Verben kannst du deine Auswahl treffen.</span>`}</div>`;
  }
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  on('vpick', () => { V.stage = 'pick'; V.picks = V.picks.filter(v => V.counts[v]); renderVerb(); });
  on('vback', () => { V.stage = 'hunt'; V.msg = null; renderVerb(); });
  on('vdone', () => { if (V.picks.length === 10) { V.stage = 'done'; renderVerb(); window.scrollTo({top: 0, behavior: 'smooth'}); } });
  on('vchange', () => { V.stage = 'pick'; renderVerb(); });
  on('vhint', () => {
    const left = [...document.querySelectorAll('.w[data-vi]')].filter(e => !e.classList.contains('vfound'));
    if (!left.length) { V.msg = {t: 'In diesem Artikel hast du alle Verben gefunden. Wähle oben einen anderen Fall!', c: 'good'}; return renderVerb(); }
    const e = left[0]; e.scrollIntoView({block: 'center', behavior: 'smooth'}); e.classList.add('vhint'); setTimeout(() => e.classList.remove('vhint'), 2200);
    V.msg = {t: 'Schau dir die markierte Stelle genau an.', c: ''}; renderVerb();
  });
}

function vpick(el) {
  if (V.stage !== 'hunt') { V.stage = 'hunt'; }
  const v = el.dataset.v;
  if (v && v !== '~') {
    const key = ci + ':' + el.dataset.vi;
    if (V.found.has(key)) { V.msg = {t: 'Dieses Verb hast du schon gefunden.', c: ''}; return renderVerb(); }
    V.found.add(key); el.classList.add('vfound');
    if (!V.counts[v]) { V.counts[v] = 0; V.order.push(v); }
    V.counts[v]++; V.last = v;
    V.msg = {t: V.counts[v] > 1 ? `Super! „${esc(v)}“ kommt noch einmal vor – es wird größer.` : `Super! „${esc(v)}“ fliegt in deine Wortwolke.`, c: 'good'};
    if (vCount(ci) === VTOTAL[ci]) V.msg = {t: `Klasse! Du hast alle Verben in diesem Artikel gefunden. Wähle oben einen anderen Fall.`, c: 'good'};
    if (V.found.size === VSUM) V.msg = {t: 'Wow! Du hast alle Verben in allen Artikeln gefunden!', c: 'good'};
    renderFiles(); return renderVerb();
  }
  el.classList.remove('miss'); void el.offsetWidth; el.classList.add('miss'); setTimeout(() => el.classList.remove('miss'), 900);
  V.msg = v === '~' ? {t: 'Das ist ein Verb – aber nicht in der 1. Vergangenheit.', c: 'bad'} : {t: 'Das ist kein Verb in der 1. Vergangenheit. Tipp: Verben sagen, was jemand tut oder was passiert.', c: 'bad'};
  renderVerb();
}

$('card').addEventListener('click', e => {
  if (mode !== 'v' || V.stage !== 'pick') return;
  const b = e.target.closest('.cw'); if (!b) return;
  const v = b.dataset.cw, i = V.picks.indexOf(v);
  if (i >= 0) V.picks.splice(i, 1); else if (V.picks.length < 10) V.picks.push(v);
  renderVerb();
});
document.querySelector('.modes').addEventListener('click', e => {
  const b = e.target.closest('[data-m]'); if (!b) return;
  mode = b.dataset.m;
  document.querySelectorAll('.modes [data-m]').forEach(x => x.setAttribute('aria-pressed', x === b));
  $('lead').textContent = mode === 'v' ? 'Sammle Verben in der 1. Vergangenheit aus allen Artikeln.' : 'Wähle einen Fall aus der Akte.';
  renderFiles(); render();
});

const paper = document.querySelector('.paper');
paper.addEventListener('click', e => { const w = e.target.closest('.w'); if (w) (mode === 'v' ? vpick : pick)(w); });
paper.addEventListener('keydown', e => { const w = e.target.closest('.w'); if (w && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); (mode === 'v' ? vpick : pick)(w); } });
$('files').addEventListener('click', e => { const b = e.target.closest('.file'); if (b) openCase(+b.dataset.i); });
openCase(0);
}
