/* Modoen teoria / Teoría de los modos */
(function () {
  'use strict';
  const { LETTERS, TYPES, SCALES } = window.Modoak, G = window.Glifoak;
  const $ = id => document.getElementById(id);

  /* ================= Testuak / Textos ================= */
  const T = {
    eu: {
      title: 'Modoak: zazpi nota, kolore asko',
      intro: [
        ['', 'Modo bat zazpi notako eskala bat da, tonu eta tonuerdien antolaera jakin batekin. Antolaera horrek ematen dio bere kolorea. Zazpi notako eskalak (heptafonikoak) dira, bost notakoekin (pentafonikoekin) batera, munduan hedatuenak.'],
        ['Izen greziarrak, Erdi Aroko nahasketa', 'Doriarra, frigiarra, lidiarra… Izen horiek antzinako Greziako eta haren inguruko herri eta eskualdeetatik datoz, musika mota bakoitza herri bati lotzen baitzitzaion. Erdi Aroko teorialariek izenak hartu eta beren garaiko modoei jarri zizkieten, eskala berberak zirelakoan. Gaur badakigu oker zeudela: izenak greziarrak dira, baina eskalak ez datoz bat.'],
        ['Gregoriar kantua', 'Elizako kantuak lau modo-familia zituen: protus, deuterus, tritus eta tetrardus, hau da, lehena, bigarrena, hirugarrena eta laugarrena. Izenak beste batzuk izan arren, lotura estua dute gure modo doriar, frigiar, lidiar eta mixolidiarrarekin. Joniarra eta eoliarra geroago gehitu ziren, XVI. mendean.'],
        ['Modoetatik tonalitatera, eta itzulera', 'Erdi Aroan eta Errenazimentuan, modoak izan ziren musika konposatzeko oinarria. Barrokoan, Klasizismoan eta Erromantizismoan, tonalitateak hartu zuen haien lekua, baina herri-musikan bizirik jarraitu zuten. Inpresionismoarekin eta XX. mendeko beste korronte batzuekin, indarrez itzuli ziren. Konpositore batzuek modo berriak ere asmatu zituzten; ezagunenak Olivier Messiaenenak dira, bere musika-hizkeraren oinarri bihurtu zituenak.'],
        ['Inprobisatzeko tresna', 'Gaur egun, modoak funtsezkoak dira musika inprobisatuetan, batez ere jazzean: musikariari nota-multzo bat eta kolore bat ematen diote, haien gainean askatasunez jotzeko.'],
        ['Hemen landuko ditugunak', 'Modo naturaletan zentratuko gara: joniarra, doriarra, frigiarra, lidiarra, mixolidiarra eta eoliarra. Zazpigarrena, lokriarra, alde batera utziko dugu: bostdun gutxitua duenez, haren tonikak ez du egonkortasunik, eta praktikan ia ez da erabiltzen.']],
      root: 'Aukeratu oinarrizko nota', mode: 'Aukeratu modoa', maj: 'Maiorrak', min: 'Minorrak',
      names: { jon: 'Joniarra', lid: 'Lidiarra', mix: 'Mixolidiarra', eol: 'Eoliarra', fri: 'Frigiarra', dor: 'Doriarra' },
      play: 'Entzun', stop: 'Gelditu', tonic: 'Tonika', charNote: 'Nota bereizgarria', steps: '1 = tonu bat · ½ = tonuerdi bat',
      char: { lid: 'laudun gehitua', mix: 'zazpidun minorra', fri: 'bidun minorra', dor: 'seidun maiorra' },
      charIs: (n, i) => `Nota bereizgarria: ${n} (${i})`, noChar: { jon: 'Eskala maiorra: modo maiorren erreferentzia', eol: 'Eskala minor naturala: modo minorren erreferentzia' },
      swap: (a, b, m) => `${a} ${m} idazteko alterazio bikoitzak beharko lirateke. Horregatik, soinu bera duen ${b} ${m} agertzen da.`,
      altStaff: 'Eskala pentagraman, graduen arteko tonuekin', altKbd: 'Eskala teklatuan',
      knowTitle: 'Nola identifikatu?',
      knowLead: 'Joniarra eta eoliarra bat datoz modo maiorrarekin eta modo minor naturalarekin. Musika tonalez inguratuta bizi garenez, horiek ditugu barneratuen, eta gainerakoak haiekin alderatzeko joera dugu. Gakoa nota bereizgarrian dago: erreferentziazko eskalarekin alderatuta aldatzen den graduan.',
      cards: {
        jon: ['Betiko eskala maiorra', 'Hau da gure abiapuntua. Beste bi modo maiorrak honekin alderatuko ditugu.'],
        lid: ['Joniarra, baina <em>laudun gehituarekin</em>', 'Joniarra baino argitsuagoa da, airean esekita balego bezala.'],
        mix: ['Joniarra, baina <em>zazpidun minorrarekin</em>', 'Sentsiblearen tentsiorik ez duenez, lasaiagoa da. Oso ohikoa da folkean, bluesean eta rockean.'],
        eol: ['Betiko eskala minor naturala', 'Hau da modo minorren abiapuntua. Beste biak honekin alderatuko ditugu.'],
        fri: ['Eoliarra, baina <em>bidun minorrarekin</em>', 'Tonikaren gaineko tonuerdi horrek kolore iluna ematen dio. Flamenkoa gogorarazten du.'],
        dor: ['Eoliarra, baina <em>seidun maiorrarekin</em>', 'Minorra da, baina ez hain iluna. Oso ohikoa da jazzean eta folkean.']
      },
      loc: '<b>Eta lokriarra?</b> Eoliarra bezalakoa da, baina bidun minorrarekin eta bostdun gutxituarekin. Tonikaren gaineko akordea gutxitua denez, ez du atseden-sentsaziorik ematen, eta horregatik ia ez da erabiltzen.'
    },
    es: {
      title: 'Los modos: siete notas, muchos colores',
      intro: [
        ['', 'Un modo es una escala de siete notas con una determinada distribución de tonos y semitonos. Esa distribución es la que le da su color. Las escalas de siete notas (heptáfonas) son, junto con las de cinco (pentáfonas), las más extendidas del mundo.'],
        ['Nombres griegos, confusión medieval', 'Dórico, frigio, lidio… Estos nombres vienen de pueblos y regiones de la antigua Grecia y su entorno, porque cada tipo de música se asociaba a un pueblo. Los teóricos medievales tomaron los nombres y se los pusieron a los modos de su época, creyendo que eran las mismas escalas. Hoy sabemos que se equivocaban: los nombres son griegos, pero las escalas no coinciden.'],
        ['El canto gregoriano', 'El canto de la Iglesia se organizaba en cuatro familias de modos: protus, deuterus, tritus y tetrardus, es decir, primero, segundo, tercero y cuarto. Aunque se llamen de otra manera, están estrechamente vinculados a nuestros modos dórico, frigio, lidio y mixolidio. El jónico y el eólico se añadieron más tarde, en el siglo XVI.'],
        ['De los modos a la tonalidad, y vuelta', 'Durante la Edad Media y el Renacimiento, los modos fueron la base de la composición. En el Barroco, el Clasicismo y el Romanticismo, la tonalidad ocupó su lugar, pero siguieron vivos en la música popular. Con el Impresionismo y otras corrientes del siglo XX volvieron con fuerza. Algunos compositores inventaron incluso modos nuevos; los más conocidos son los de Olivier Messiaen, que los convirtió en la base de su lenguaje.'],
        ['Una herramienta para improvisar', 'Hoy los modos son fundamentales en las músicas improvisadas, sobre todo en el jazz: ofrecen al músico un conjunto de notas y un color sobre los que tocar con libertad.'],
        ['Los que vamos a trabajar', 'Nos centraremos en los modos naturales: jónico, dórico, frigio, lidio, mixolidio y eólico. Dejaremos a un lado el séptimo, el locrio: como tiene la quinta disminuida, su tónica no resulta estable y en la práctica apenas se usa.']],
      root: 'Elige la fundamental', mode: 'Elige el modo', maj: 'Mayores', min: 'Menores',
      names: { jon: 'Jónico', lid: 'Lidio', mix: 'Mixolidio', eol: 'Eólico', fri: 'Frigio', dor: 'Dórico' },
      play: 'Escuchar', stop: 'Parar', tonic: 'Tónica', charNote: 'Nota característica', steps: '1 = un tono · ½ = medio tono',
      char: { lid: 'cuarta aumentada', mix: 'séptima menor', fri: 'segunda menor', dor: 'sexta mayor' },
      charIs: (n, i) => `Nota característica: ${n} (${i})`, noChar: { jon: 'Escala mayor: la referencia de los modos mayores', eol: 'Escala menor natural: la referencia de los modos menores' },
      swap: (a, b, m) => `${a} ${m} necesitaría dobles alteraciones. Por eso aparece ${b} ${m}, que suena igual.`,
      altStaff: 'Escala en el pentagrama, con los tonos entre cada grado', altKbd: 'Escala en el teclado',
      knowTitle: '¿Cómo reconocerlos?',
      knowLead: 'El jónico y el eólico se corresponden con el modo mayor y el modo menor natural. Como vivimos rodeados de música tonal, son los que tenemos más interiorizados, y tendemos a comparar los demás con ellos. La clave está en la nota característica: el grado que cambia respecto a la escala de referencia.',
      cards: {
        jon: ['La escala mayor de siempre', 'Es nuestro punto de partida. Los otros dos modos mayores los compararemos con este.'],
        lid: ['Un jónico con la <em>cuarta aumentada</em>', 'Es más luminoso que el jónico, como si estuviera suspendido en el aire.'],
        mix: ['Un jónico con la <em>séptima menor</em>', 'Sin la tensión de la sensible, resulta más relajado. Es muy habitual en el folk, el blues y el rock.'],
        eol: ['La escala menor natural de siempre', 'Es el punto de partida de los modos menores. Los otros dos los compararemos con este.'],
        fri: ['Un eólico con la <em>segunda menor</em>', 'Ese semitono sobre la tónica le da un color oscuro. Recuerda al flamenco.'],
        dor: ['Un eólico con la <em>sexta mayor</em>', 'Es menor, pero no tan oscuro. Es muy habitual en el jazz y en el folk.']
      },
      loc: '<b>¿Y el locrio?</b> Es como un eólico con la segunda menor y la quinta disminuida. Como el acorde de su tónica es disminuido, no da sensación de reposo y por eso apenas se usa.'
    }
  };
  const load = (k, d) => { try { return localStorage.getItem('modoen-teoria-' + k) || d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem('modoen-teoria-' + k, v); } catch (e) {} };
  let lang = load('lang', 'eu') === 'es' ? 'es' : 'eu';
  const t = k => T[lang][k];
  const typeOf = id => TYPES.find(x => x.id === id);
  const noteName = (l, a) => LETTERS[l] + (a ? `<span class="acc">${a > 0 ? '♯' : '♭'}</span>` : '');
  const find = (l, a, m) => SCALES.find(s => s.letter === l && s.acc === a && s.type === m);

  let cur = find(0, 0, 'jon'), swapped = null;

  /* ================= Erritmoa / Ritmo (soinua / audio) ================= */
  // Beltza + 6 kortxea + beltza + 6 kortxea + beltza / negra + 6 corcheas + negra + 6 corcheas + negra
  const ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0];
  const isQuarter = i => i % 7 === 0;

  /* ================= Pentagrama ================= */
  // Biribilak, gorantz bakarrik / redondas, solo ascendente
  function staff(s) {
    const S = 10, yb = 68, HW = 16.9, GAP = 62, key = typeOf(s.type).key, INK = '#12263a', RED = '#d01f3c';
    const y = p => yb - p * S / 2, X = i => 62 + i * GAP, end = X(7) + HW + 26, yd = yb + 45, yi = yd + 8;
    let o = '', top = '';
    for (let i = 0; i < 5; i++) o += `<path d="M4 ${yb - i * S}H${end}" stroke="${INK}" stroke-width="1.1"/>`;
    o += `<path d="M${end - 6} ${yb - 40}V${yb}" stroke="${INK}" stroke-width="1.3"/><path d="M${end - 1.5} ${yb - 40.5}V${yb + .5}" stroke="${INK}" stroke-width="4"/>`;
    o += `<path transform="translate(8 ${y(2)})" d="${G.clef}" fill="${INK}"/>`;
    s.notes.forEach((n, i) => {
      const p = n.step - 2, red = key === i + 1, col = red ? RED : INK, cx = X(i) + HW / 2, at = dx => `transform="translate(${X(i) + dx} ${y(p)})"`;
      o += `<circle class="halo" data-d="${i}" cx="${cx}" cy="${y(p)}" r="14"/>`;
      for (let q = -2; q >= p; q -= 2) o += `<path d="M${X(i) - 4} ${y(q)}h${HW + 8}" stroke="${INK}" stroke-width="1.5"/>`;
      for (let q = 10; q <= p; q += 2) o += `<path d="M${X(i) - 4} ${y(q)}h${HW + 8}" stroke="${INK}" stroke-width="1.5"/>`;
      top += `<path ${at(0)} d="${G.whole}" fill="${col}"/>`;
      if (n.acc) top += `<path ${at(n.acc > 0 ? -13 : -12)} d="${n.acc > 0 ? G.sharp : G.flat}" fill="${col}"/>`;
      top += `<text x="${cx}" y="${yd}" class="${red ? 'char' : ''}">${i + 1}</text>`;
      if (i < 7) {
        const half = typeOf(s.type).steps[i] === 1, a = cx + 4, b = cx + GAP - 4, m = (a + b) / 2;
        o += half ? `<path d="M${a} ${yi}L${m} ${yi + 9}L${b} ${yi}" fill="none" stroke="#1d5488" stroke-width="2"/>` : `<path d="M${a} ${yi}v6H${b}v-6" fill="none" stroke="#4b6076" stroke-width="1.2"/>`;
        o += `<text x="${m}" y="${yi + 23}" class="${half ? 'half' : ''}">${half ? '½' : '1'}</text>`;
      }
    });
    return `<svg viewBox="0 0 ${end + 4} ${yi + 28}" role="img" aria-label="${t('altStaff')}">${o}${top}</svg>`;
  }

  /* ================= Teklatua / Teclado ================= */
  const LO = 57, HI = 83, isBlack = m => [1, 3, 6, 8, 10].includes(m % 12);
  function keyboard(s) {
    const key = typeOf(s.type).key, on = new Map(s.notes.map((n, i) => [n.midi, i === 0 || i === 7 ? '#1d5488' : i + 1 === key ? '#d01f3c' : '#7ab0dc']));
    const ww = 30, h = 112; let x = 0, w = '', b = '';
    for (let m = LO; m <= HI; m++) {
      const c = on.get(m), dot = (cx, cy) => c ? `<circle class="dot" data-m="${m}" cx="${cx}" cy="${cy}" r="6.5"/>` : '';
      if (isBlack(m)) b += `<rect x="${x - 9.5}" y="1" width="19" height="70" rx="3" fill="${c || '#12263a'}" stroke="#12263a" stroke-width="1.5"/>${dot(x, 58)}`;
      else { w += `<rect x="${x + 1}" y="1" width="${ww}" height="${h}" rx="4" fill="${c || '#fff'}" stroke="#12263a" stroke-width="1.5"/>${dot(x + 1 + ww / 2, 97)}`; x += ww; }
    }
    return `<svg viewBox="0 0 ${x + 2} ${h + 2}" role="img" aria-label="${t('altKbd')}">${w}${b}</svg>`;
  }

  /* ================= Soinua / Sonido ================= */
  const BEAT = 1;   // segundo beltz bakoitzeko / segundos por negra
  let ac = null, wave, out, bus = null, raf = 0;
  function piano(midi, t0, dur) {
    const f = 440 * Math.pow(2, (midi - 69) / 12), g = ac.createGain(), lp = ac.createBiquadFilter(), vol = .22;
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 7, t0); lp.frequency.exponentialRampToValueAtTime(f * 2, t0 + dur * .7);
    g.gain.setValueAtTime(.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + .008);
    g.gain.exponentialRampToValueAtTime(vol * .45, t0 + Math.min(.35, dur * .5)); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    lp.connect(g); g.connect(bus);
    [-2, 2].forEach(d => { const o = ac.createOscillator(); o.setPeriodicWave(wave); o.frequency.value = f; o.detune.value = d; o.connect(lp); o.start(t0); o.stop(t0 + dur + .05); });
  }
  const mark = i => {
    document.querySelectorAll('.halo').forEach(e => e.classList.toggle('on', i >= 0 && +e.dataset.d === ORDER[i]));
    const m = i >= 0 ? cur.notes[ORDER[i]].midi : -1;
    document.querySelectorAll('.dot').forEach(e => e.classList.toggle('on', +e.dataset.m === m));
  };
  function stop() {
    cancelAnimationFrame(raf); raf = 0;
    if (bus) { bus.gain.setTargetAtTime(0, ac.currentTime, .03); bus = null; }
    mark(-1); playBtn(false);
  }
  function playBtn(on) {
    $('playTxt').textContent = t(on ? 'stop' : 'play');
    $('playIco').setAttribute('d', on ? 'M5 5h14v14H5z' : 'M6 3l15 9-15 9z');
  }
  function play() {
    stop();
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        wave = ac.createPeriodicWave(new Float32Array(9), new Float32Array([0, 1, .5, .28, .16, .1, .06, .04, .02]));
        out = ac.createDynamicsCompressor(); out.connect(ac.destination);
      }
      ac.resume();
    } catch (e) { return; }
    bus = ac.createGain(); bus.connect(out);
    const t0 = ac.currentTime + .1, at = []; let b = 0;
    ORDER.forEach((d, i) => { const len = (isQuarter(i) ? 1 : .5) * BEAT; at.push(b); piano(cur.notes[d].midi, t0 + b, i === 14 ? 2 : len + .3); b += len; });
    const total = b + .8; let last = -1;
    playBtn(true);
    const step = () => {
      const el = ac.currentTime - t0;
      if (el > total) return stop();
      let i = -1; while (i < 14 && at[i + 1] <= el) i++;
      if (i !== last) { mark(i); last = i; }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  /* ================= Hautaketa / Selección ================= */
  function select(l, a, m) {
    stop(); swapped = null;
    let s = find(l, a, m);
    if (!s) {   // alterazio bikoitzak: enarmonikoa / dobles alteraciones: enarmónico
      const pc = (([0, 2, 4, 5, 7, 9, 11][l] + a) % 12 + 12) % 12;
      s = SCALES.filter(x => x.type === m && x.notes[0].midi % 12 === pc).sort((x, y) => x.n - y.n)[0];
      swapped = [l, a];
    }
    cur = s; draw();
  }
  function draw() {
    const m = t('names')[cur.type], key = typeOf(cur.type).key;
    $('roots').innerHTML = [1, 0, -1].map(a => LETTERS.map((_, l) => {
      const on = l === cur.letter && a === cur.acc;
      return `<button type="button" data-l="${l}" data-a="${a}" aria-pressed="${on}" ${find(l, a, cur.type) ? '' : 'disabled'}>${noteName(l, a)}</button>`;
    }).join('')).join('');
    $('modes').innerHTML = ['maj', 'min'].map(g => `<span>${t(g)}</span>` + TYPES.filter(x => x.group === g).map(x => `<button type="button" data-m="${x.id}" aria-pressed="${x.id === cur.type}">${t('names')[x.id]}</button>`).join('')).join('');
    $('name').innerHTML = `${noteName(cur.letter, cur.acc)} ${m.toLowerCase()}`;
    const c = key && cur.notes[key - 1];
    $('char').className = key ? '' : 'none';
    $('char').innerHTML = key ? t('charIs')(noteName((c.step + 7) % 7, c.acc), t('char')[cur.type]) : t('noChar')[cur.type];
    $('legChar').hidden = !key;
    $('swap').hidden = !swapped;
    if (swapped) $('swap').innerHTML = t('swap')(noteName(...swapped), noteName(cur.letter, cur.acc), m.toLowerCase());
    $('staff').innerHTML = staff(cur); $('kbd').innerHTML = keyboard(cur);
  }
  function diagram(ty) {
    const xs = [17]; ty.steps.forEach(s => xs.push(xs[xs.length - 1] + s * 25));
    return `<svg class="dia" viewBox="0 0 334 54" role="img" aria-label="${ty.steps.map(s => s === 2 ? '1' : '1/2').join(', ')}"><path d="M17 16H317" stroke="#1d5488" stroke-width="2"/>${
      xs.map((x, i) => { const k = ty.key === i + 1; return `<circle cx="${x}" cy="16" r="${k ? 12 : 10}" fill="${k ? '#d01f3c' : '#fff'}" stroke="${k ? '#d01f3c' : '#1d5488'}" stroke-width="2"/><text x="${x}" y="20.5" class="${k ? 'k' : ''}">${i + 1}</text>`; }).join('')}${
      ty.steps.map((s, i) => `<text x="${(xs[i] + xs[i + 1]) / 2}" y="48" class="${s === 1 ? 'half' : ''}">${s === 2 ? '1' : '½'}</text>`).join('')}</svg>`;
  }
  function applyLang() {
    document.documentElement.lang = lang; document.title = t('title');
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('.lang button').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('intro').innerHTML = t('intro').map(([h, p]) => `<p>${h ? `<b>${h}</b>` : ''}${p}</p>`).join('');
    $('cards').innerHTML = ['maj', 'min'].map(g => `<h3 class="group">${t(g)}</h3><div class="row">${TYPES.filter(x => x.group === g).map(x => {
      const [as, txt] = t('cards')[x.id];
      return `<article class="card ${x.key ? '' : 'ref'}"><h4>${t('names')[x.id]}</h4><p class="as">${as}</p>${diagram(x)}<p>${txt}</p><button type="button" data-hear="${x.id}" aria-label="${t('play')}: ${t('names')[x.id]}">${t('play')}</button></article>`;
    }).join('')}</div>`).join('');
    $('loc').innerHTML = t('loc');
    stop(); draw();
  }

  /* ================= Gertaerak / Eventos ================= */
  $('roots').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { select(+b.dataset.l, +b.dataset.a, cur.type); $('roots').querySelector('[aria-pressed=true]').focus(); } });
  $('modes').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { select(cur.letter, cur.acc, b.dataset.m); $('modes').querySelector('[aria-pressed=true]').focus(); } });
  $('play').addEventListener('click', () => raf ? stop() : play());
  $('cards').addEventListener('click', e => {
    const b = e.target.closest('[data-hear]'); if (!b) return;
    select(cur.letter, cur.acc, b.dataset.hear);
    document.querySelector('.now').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    play();
  });
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; save('lang', lang); applyLang(); }));
  applyLang();
})();
