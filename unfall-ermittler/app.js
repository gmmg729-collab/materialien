{
const NB = ' ';
const W = {
  wann: ['wann', 'Wann?'], wo: ['wo', 'Wo?'], wer: ['wer', 'Wer?'],
  was: ['was', 'Was?'], wie: ['wie', 'Wie?'], folgen: ['folgen', 'Folgen?']
};

const CASES = [
 {short: 'Porsche im Gartenzaun', town: 'Regensburg',
  head: 'Porsche [[zaun:kracht in Gartenzaun]]',
  art: '[[ort:Regensburg.]] Bereits [[tag:am Samstag]] ereignete sich ein Unfall [[stelle:an der Einmündung Dornierstraße in den Hochweg]]. [[zeit:Gegen 5.20' + NB + 'Uhr]] befuhr [[porsche:der Fahrer eines Porsche Cayenne]] den Hochweg in westliche Richtung. [[stelle:An der Einmündung Dornierstraße]] [[kurve:schnitt]] [[unbek:ein bislang unbekannter Fahrzeugführer]] [[kurve:die Kurve und bog in den Hochweg ein]]. Aufgrund dieses Fahrmanövers [[schreck:erschrak]] [[porsche:der 20-jährige Porschefahrer]] und [[pedal:verwechselte in der Folge das Brems- mit dem Gaspedal]]. [[kontrolle:Er verlor die Kontrolle über sein Fahrzeug]] und [[zaun:fuhr in einen gegenüberliegenden Gartenzaun]]. Es entstand [[schaden:ein Schaden in Höhe von etwa 55' + NB + '000' + NB + 'Euro]]. [[unbek:Der unbekannte Fahrzeugführer]] [[flucht:verließ die Örtlichkeit, ohne seinen gesetzlichen Verpflichtungen nachzukommen]]. Zeugen sollen sich mit der Verkehrspolizeiinspektion unter der Telefonnummer (09' + NB + '41)' + NB + '506' + NB + '2921 in Verbindung setzen.',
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
  head: 'A3: Fahrer übersieht überholendes Auto',
  art: '[[ort:Hohenfels.]] Ein Unfall ereignete sich [[tag:am Donnerstag]] [[zeit:gegen 17.10' + NB + 'Uhr]] [[stelle:auf der A3]]. Wie die Polizei mitteilt, [[ueberh:wollte]] [[lkw:ein Fahrer eines Sattelzuges]] [[ueberh:einen vorausfahrenden Lastwagen überholen]]. [[uebers:Beim Ausscheren auf den linken Fahrstreifen habe er einen gerade überholenden Pkw übersehen]]. [[auswe:Dieser wich nach links aus]] und [[planke:touchierte dabei die Mittelschutzplanke]], schreibt die Polizei. [[bmw:Der BMW-Fahrer]] [[unverl:blieb unverletzt]]. An der Leitplanke und am Auto [[schaden:entstand Schaden in Höhe von gesamt 15' + NB + '000' + NB + 'Euro]]. [[lkw:Der Lkw-Fahrer]] [[sicher:musste nach Angaben der Polizei eine Sicherheitsleistung hinterlegen]], ehe er weiterfahren durfte.',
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
  head: 'Auto angefahren und Unfallflucht begangen',
  art: '[[ort:Regensburg.]] [[tag:Am Freitagvormittag]] [[was:beschädigte]] [[unbek:ein bislang unbekannter Fahrzeugführer]] [[auto:ein]] [[stelle:auf dem Parkplatz des Donau-Einkaufszentrums]] [[auto:abgestelltes Auto]]. [[unbek:Der Verursacher]] [[flucht:kam seinen Pflichten als Unfallbeteiligter nicht nach. Er entfernte sich, ohne sich um die Schadensregulierung zu kümmern]]. [[schaden:Es entstand leichter Sachschaden]]. Die Polizeiinspektion Regensburg Nord [[hinw:bittet um Hinweise]] unter (09' + NB + '41)' + NB + '5' + NB + '06' + NB + '22' + NB + '21.',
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
  head: 'Gegen Garagentor gefahren',
  art: '[[ort:Regensburg.]] [[tag:Am 21.' + NB + 'Februar]] [[zeit:zwischen 9 und 18' + NB + 'Uhr]] kam es [[stelle:in der Augsburger Straße]] zu [[flucht:einem unerlaubten Entfernen vom Unfallort]]. [[unbek:Ein bislang unbekanntes Fahrzeug]] [[was:fuhr gegen das Garagentor eines Mehrparteienhauses]]. [[unbek:Der Unfallbeteiligte]] [[flucht:kam seinen Pflichten nicht nach und fuhr davon]]. [[schaden:Es entstand Schaden im niedrigen fünfstelligen Bereich]]. Da sich niemand als Verursacher gemeldet hat, [[polizei:ermittelt nun die Polizei]]. Die Polizeiinspektion Regensburg Nord nimmt Hinweise unter (09' + NB + '41)' + NB + '506' + NB + '2221 entgegen.',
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
  art: '[[ort:Regensburg.]] [[tag:Gestern Vormittag]] [[was:verlor]] [[stelle:auf der A93 in Fahrtrichtung Holledau auf Höhe des Autobahnkreuzes Regensburg]] [[lkw:ein Lastwagen]] [[was:seinen Sattelauflieger]]. Ursache für den Unfall [[defekt:war ein technischer Defekt]]. [[bruch:Durch den Bruch der Sattelkupplung]] [[loest:löste sich der Anhänger von der Zugmaschine]] und [[loest:blieb auf dem rechten Fahrstreifen stehen]]. Da sich die Unfallörtlichkeit auf Höhe des Einfädelstreifens der A3 befand, [[sperr:musste diese für etwa zehn Minuten komplett gesperrt werden]]. [[schaden:Es entstand bei dem Unfall Sachschaden am Lastwagen und an der Fahrbahndecke]].',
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
  ]}
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const col = k => `var(--${k})`;
const $ = id => document.getElementById(id);

function build(src, texts) {
  let out = '', last = 0, m;
  const re = /\[\[(\w+):(.+?)\]\]/g;
  const words = (s, t) => s.split(/(\s+)/).map(p => {
    if (!p) return '';
    if (/^\s+$/.test(p)) return p;
    if (!/[\p{L}\p{N}]/u.test(p)) return esc(p);
    return `<span class="w" tabindex="0" role="button" data-t="${t || ''}">${esc(p)}</span>`;
  }).join('');
  while ((m = re.exec(src))) {
    out += words(src.slice(last, m.index));
    if (!texts[m[1]]) texts[m[1]] = m[2].replace(/\.$/, '');
    out += `<span class="ph" data-p="${m[1]}">${words(m[2], m[1])}</span>`;
    last = re.lastIndex;
  }
  return out + words(src.slice(last));
}

const state = CASES.map(() => ({cur: 0, found: [], hint: false, msg: null, marks: [], solved: false}));
CASES.forEach(c => { c.texts = {}; c.owner = {}; c.steps.forEach((s, i) => (s.need || []).forEach(t => c.owner[t] = i)); });
let ci = 0;

function renderFiles() {
  $('files').innerHTML = CASES.map((c, i) => `<button class="file" aria-current="${i === ci}" data-i="${i}">
    <small>Fall ${i + 1}</small><span>${esc(c.short)}</span>${state[i].solved ? '<b class="ok">✓ gelöst</b>' : ''}</button>`).join('');
}

function openCase(i) {
  ci = i;
  const c = CASES[i], st = state[i];
  $('head').innerHTML = build(c.head, c.texts);
  $('art').innerHTML = build(c.art, c.texts);
  Object.assign(c.texts, c.show || {});
  $('town').textContent = c.town;
  $('art').querySelector('.w').classList.add('place');
  st.marks.forEach(([t, k]) => mark(t, k));
  renderFiles();
  render();
}

function renderSteps() {
  const c = CASES[ci], st = state[ci];
  $('steps').innerHTML = c.steps.map((s, i) => `<li class="${i < st.cur ? 'done' : i === st.cur ? 'now' : ''}" style="${i < st.cur ? 'background:' + col(s.w) : ''}">${W[s.w][1]}</li>`).join('');
}

function render() {
  renderSteps();
  const c = CASES[ci], st = state[ci], card = $('card');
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

function nextBtn(c, st) { return `<button class="btn main" id="next">${st.cur < c.steps.length - 1 ? 'Weiter zur nächsten Frage' : 'Fall abschließen'}</button>`; }

function bind(c, st) {
  const n = $('next'), h = $('hint'), no = $('none');
  if (n) { n.onclick = () => { st.cur++; st.found = []; st.hint = false; st.msg = null; if (st.cur >= c.steps.length) st.solved = true; renderFiles(); render(); }; n.focus({preventScroll: true}); }
  if (h) h.onclick = () => { st.hint = true; st.msg = null; render(); };
  if (no) no.onclick = () => { st.found = ['none']; st.msg = null; render(); };
}

function renderEnd() {
  const c = CASES[ci], st = state[ci], card = $('card');
  card.style.setProperty('--mark', 'var(--ok)');
  const nextOpen = state.findIndex(x => !x.solved);
  card.innerHTML = `<p class="q">Fall ${ci + 1} gelöst!</p><p class="sub">Das hast du im Bericht herausgefunden:</p>
    <div class="sum">${c.steps.map(s => `<div><b style="background:${col(s.w)}">${W[s.w][1]}</b><span>${s.none ? '<i>steht nicht im Text</i>' : s.need.map((t, i) => (s.ordered ? (i + 1) + '. ' : '') + esc(c.texts[t])).join(s.ordered ? '<br>' : ' · ')}</span></div>`).join('')}</div>
    <div class="row">${nextOpen >= 0 ? `<button class="btn main" id="nextcase">Zum nächsten Fall</button>` : ''}<button class="btn" id="again">Fall noch einmal</button></div>`;
  const nc = $('nextcase');
  if (nc) nc.onclick = () => { openCase(nextOpen); window.scrollTo({top: 0, behavior: 'smooth'}); };
  $('again').onclick = () => { Object.assign(st, {cur: 0, found: [], hint: false, msg: null, marks: []}); openCase(ci); window.scrollTo({top: 0, behavior: 'smooth'}); };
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

const paper = document.querySelector('.paper');
paper.addEventListener('click', e => { const w = e.target.closest('.w'); if (w) pick(w); });
paper.addEventListener('keydown', e => { const w = e.target.closest('.w'); if (w && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(w); } });
$('files').addEventListener('click', e => { const b = e.target.closest('.file'); if (b) openCase(+b.dataset.i); });
openCase(0);
}
