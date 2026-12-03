import { copyToClipboard } from './clipboard.js';
import { buildZipBlob, triggerBlobDownload } from './zip.js';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

const r1 = (n) => Math.round(n * 10) / 10;

function shade(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, ((n >> 16) & 255) - 34);
  const g = Math.max(0, ((n >> 8) & 255) - 34);
  const b = Math.max(0, (n & 255) - 34);
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
}

const C = (k, l, def, w) => ({ k, l, t: 'color', def, w });
const N = (k, l, def, min, max, u = '', w, st = 1) => ({ k, l, t: 'range', def, min, max, u, w, st });
const X = (k, l, def, w) => ({ k, l, t: 'text', def, w });
const S = (k, l, def, o, w) => ({ k, l, t: 'select', def, o, w });
const K = (k, l, def, w) => ({ k, l, t: 'check', def, w });

const TXT = 'font-family:ui-rounded,system-ui,sans-serif';
const FOC = 'outline:3px solid #487d4e;outline-offset:3px';
const RM = 'transition:none';

const ck = (col) =>
  'url(data:image/svg+xml,' +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path d='M3 8.5l3.2 3.2L13 4.8' fill='none' stroke='" +
      col +
      "' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/></svg>",
  ).replace(/'/g, '%27') +
  ')';

const swJS = (attr, body) =>
  `document.querySelectorAll('[${attr}]').forEach(function (el) {\n  el.addEventListener('click', function () {\n${body}\n  });\n});`;

export const STUDIO_COMPONENTS = {
  button: {
    n: 'Button',
    ic: '🔘',
    d: 'Squishy, bouncy and made to be pressed.',
    cat: 'Buttons',
    hint: 'Hover, press and click the button.',
    f: [
      X('text', 'Button text', 'A little hello!'),
      S(
        'icon',
        'Optional icon',
        '✿',
        'none:None,✿:✿ Flower,♡:♡ Heart,★:★ Star,→:→ Arrow,🐸:🐸 Frog,🦊:🦊 Fox,🍄:🍄 Mushroom,🐼:🐼 Panda,🌸:🌸 Blossom,🛒:🛒 Cart,✓:✓ Check,＋:＋ Plus,♥:♥ Solid heart,☀:☀ Sun,✉:✉ Mail',
      ),
      { k: 'iconImg', l: 'Upload your own icon (SVG / PNG)', t: 'img', def: '' },
      C('bg', 'Background colour', '#487d4e'),
      C('fg', 'Text colour', '#ffffff'),
      C('bd', 'Border colour', '#487d4e'),
      S('bs', 'Border style', 'solid', 'solid:Solid,dashed:Dashed,dotted:Dotted,double:Double,none:None'),
      N('bw', 'Border width', 2, 0, 6, 'px', (s) => s.bs !== 'none'),
      N('r', 'Border radius', 15, 0, 40, 'px'),
      N('px', 'Horizontal padding', 24, 8, 48, 'px'),
      N('py', 'Vertical padding', 13, 4, 28, 'px'),
      N('fs', 'Font size', 15, 11, 26, 'px'),
      S('fw', 'Font weight', '800', '500:Regular,700:Bold,800:Extra bold'),
      N('sd', 'Shadow strength', 6, 0, 12),
      S('size', 'Button size', 'medium', 'small:Small,medium:Medium,large:Large'),
      S('hov', 'Hover animation', 'lift', 'none:None,lift:Lift,wiggle:Wiggle,grow:Grow,glow:Glow'),
      S('act', 'Click animation', 'press', 'none:None,press:Press down,shrink:Shrink'),
      K('dis', 'Disabled state', false),
    ],
    g: (s) => {
      const m = { small: 0.85, medium: 1, large: 1.2 }[s.size];
      const sc = shade(s.bg);
      const d = +s.sd;
      const sh = d ? `0 ${d}px 0 ${sc}` : 'none';
      const R = [
        [
          'root',
          '',
          `display:inline-flex;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;margin:0;cursor:pointer;${TXT};font-size:${Math.round(s.fs * m)}px;font-weight:${s.fw};line-height:1.2;color:${s.fg};background:${s.bg};border:${s.bs === 'none' ? 0 : s.bw + 'px ' + s.bs + ' ' + s.bd};border-radius:${s.r}px;padding:${Math.round(s.py * m)}px ${Math.round(s.px * m)}px;box-shadow:${sh};transition:transform .2s ease,box-shadow .2s ease`,
        ],
        ['root', 'focus', FOC],
        ['root', 'rm', RM],
        ['ico', '', 'width:1.2em;height:1.2em;object-fit:contain;flex:none'],
      ];
      if (s.dis) {
        R.push(['root', '', 'opacity:.5;cursor:not-allowed']);
      } else {
        const hv = {
          lift: 'transform:translateY(-3px)' + (d ? `;box-shadow:0 ${d + 3}px 0 ${sc}` : ''),
          wiggle: 'transform:rotate(-3deg) scale(1.03)',
          grow: 'transform:scale(1.08)',
          glow: `box-shadow:${d ? sh + ',' : ''}0 0 18px ${s.bg}`,
        }[s.hov];
        const ac = {
          press: `transform:translateY(${Math.min(3, d)}px);box-shadow:0 ${Math.max(0, d - 4)}px 0 ${sc}`,
          shrink: 'transform:scale(.94)',
        }[s.act];
        if (hv) R.push(['root', 'hover', hv]);
        if (ac) R.push(['root', 'active', ac]);
      }
      return {
        r: R,
        h: (c) =>
          `<button type="button" class="${c('root')}"${s.dis ? ' disabled' : ''}>${
            s.iconImg
              ? `<img class="${c('ico')}" src="${esc(s.iconImg)}" alt="">`
              : s.icon !== 'none'
                ? `<span aria-hidden="true">${s.icon}</span>`
                : ''
          }${esc(s.text)}</button>`,
      };
    },
  },
  toggle: {
    n: 'Toggle switch',
    ic: '🎚️',
    d: 'A tiny switch for settings.',
    cat: 'Inputs',
    hint: 'Click or press Space on the switch.',
    f: [
      K('val', 'Default state: ON', false),
      C('track', 'Track colour', '#d8c9a9'),
      C('ton', 'Active track colour', '#8eb875'),
      C('knob', 'Knob colour', '#ffffff'),
      N('size', 'Toggle size', 32, 20, 56, 'px'),
      N('r', 'Roundness', 100, 0, 100, '%'),
      N('sp', 'Animation speed', 200, 80, 600, 'ms', null, 20),
      K('lab', 'Show label', true),
      X('lOff', 'Label when OFF', 'Off', (s) => s.lab),
      X('lOn', 'Label when ON', 'On', (s) => s.lab),
    ],
    g: (s) => {
      const h = +s.size;
      const w = Math.round(h * 1.9);
      const k = h - 8;
      const t = s.sp + 'ms';
      return {
        r: [
          ['wrap', '', `display:inline-flex;align-items:center;gap:12px;cursor:pointer;${TXT};font-size:15px;font-weight:700;color:#493021`],
          ['track', 'group', ''],
          [
            'track',
            '',
            `position:relative;flex:none;box-sizing:border-box;width:${w}px;height:${h}px;margin:0;padding:0;border:0;cursor:pointer;background:${s.track};border-radius:${Math.round((h / 2) * (s.r / 100))}px;transition:background ${t} ease`,
          ],
          ['track', 'on', `background:${s.ton}`],
          ['track', 'focus', FOC],
          ['track', 'rm', RM],
          [
            'knob',
            '',
            `position:absolute;top:4px;left:4px;width:${k}px;height:${k}px;background:${s.knob};border-radius:${Math.round((k / 2) * (s.r / 100))}px;box-shadow:0 2px 4px rgba(0,0,0,.25);transition:transform ${t} ease`,
          ],
          ['knob', 'gon:track', `transform:translateX(${w - h}px)`],
          ['knob', 'rm', RM],
        ],
        h: (c) =>
          `<label class="${c('wrap')}"><button type="button" role="switch" aria-checked="${!!s.val}"${s.lab ? '' : ' aria-label="Toggle"'} class="${c('track')}" data-animora-toggle><span class="${c('knob')}"></span></button>${
            s.lab ? `<span data-animora-label data-on="${esc(s.lOn)}" data-off="${esc(s.lOff)}">${esc(s.val ? s.lOn : s.lOff)}</span>` : ''
          }</label>`,
        js: swJS(
          'data-animora-toggle',
          "    var on = el.getAttribute('aria-checked') !== 'true';\n    el.setAttribute('aria-checked', on);\n    var label = el.parentNode.querySelector('[data-animora-label]');\n    if (label) label.textContent = on ? label.dataset.on : label.dataset.off;",
        ),
      };
    },
  },
  checkbox: {
    n: 'Checkbox',
    ic: '☑️',
    d: 'A rounded tick-box for tidy lists.',
    cat: 'Inputs',
    hint: 'Click the box or its label.',
    f: [
      K('val', 'Checked', true),
      C('col', 'Checkbox colour', '#487d4e'),
      C('mark', 'Checkmark colour', '#ffffff'),
      N('size', 'Size', 24, 14, 44, 'px'),
      N('r', 'Border radius', 7, 0, 22, 'px'),
      N('bw', 'Border thickness', 2, 1, 5, 'px'),
      X('label', 'Label text', 'Water the little plants'),
      K('dis', 'Disabled state', false),
    ],
    g: (s) => ({
      r: [
        [
          'wrap',
          '',
          `display:inline-flex;align-items:center;gap:10px;cursor:${s.dis ? 'not-allowed' : 'pointer'};${TXT};font-size:15px;font-weight:700;color:#493021${s.dis ? ';opacity:.5' : ''}`,
        ],
        ['box', 'group', ''],
        [
          'box',
          '',
          `flex:none;box-sizing:border-box;width:${s.size}px;height:${s.size}px;margin:0;padding:0;cursor:inherit;background:#ffffff;border:${s.bw}px solid ${s.col};border-radius:${s.r}px;background-repeat:no-repeat;background-position:center;background-size:72%;transition:background-color .15s ease`,
        ],
        ['box', 'on', `background-color:${s.col};background-image:${ck(s.mark)}`],
        ['box', 'focus', FOC],
        ['box', 'rm', RM],
      ],
      h: (c) =>
        `<label class="${c('wrap')}"><button type="button" role="checkbox" aria-checked="${!!s.val}" class="${c('box')}" data-animora-checkbox${s.dis ? ' disabled' : ''}></button><span>${esc(s.label)}</span></label>`,
      js: swJS('data-animora-checkbox', "    el.setAttribute('aria-checked', el.getAttribute('aria-checked') !== 'true');"),
    }),
  },
  card: {
    n: 'Card',
    ic: '🪪',
    d: 'A paper-like card for little stories.',
    cat: 'Cards',
    hint: 'Hover the card to see its effect.',
    f: [
      X('emo', 'Icon or emoji', '🐸'),
      X('title', 'Title', 'The Little Pond'),
      X('desc', 'Description', 'A quiet corner for stories, snacks and sleepy frogs.'),
      C('bg', 'Card background', '#fffbef'),
      C('fg', 'Text colour', '#493021'),
      C('bd', 'Border colour', '#eadbbd'),
      N('bw', 'Border width', 1, 0, 6, 'px'),
      N('r', 'Border radius', 20, 0, 40, 'px'),
      N('pad', 'Padding', 22, 8, 48, 'px'),
      N('sd', 'Shadow', 16, 0, 40, 'px'),
      N('w', 'Width', 280, 180, 420, 'px'),
      S('hov', 'Hover effect', 'lift', 'none:None,lift:Lift,tilt:Tilt,glow:Glow'),
    ],
    g: (s) => {
      const y = Math.round(s.sd / 2);
      const base = s.sd ? `0 ${y}px ${s.sd}px rgba(73,48,33,.18)` : 'none';
      const R = [
        [
          'root',
          '',
          `box-sizing:border-box;width:${s.w}px;max-width:100%;margin:0;padding:${s.pad}px;background:${s.bg};color:${s.fg};border:${s.bw}px solid ${s.bd};border-radius:${s.r}px;box-shadow:${base};${TXT};text-align:left;transition:transform .25s ease,box-shadow .25s ease`,
        ],
        ['root', 'rm', RM],
        ['emo', '', 'font-size:34px;line-height:1;margin-bottom:10px'],
        ['ttl', '', 'margin:0 0 6px;font-size:20px;font-weight:800;line-height:1.2'],
        ['txt', '', 'margin:0;font-size:14px;line-height:1.5;opacity:.8'],
      ];
      const hv = {
        lift: `transform:translateY(-6px);box-shadow:0 ${y + 8}px ${s.sd + 10}px rgba(73,48,33,.22)`,
        tilt: 'transform:rotate(-1.5deg) scale(1.02)',
        glow: `box-shadow:${s.sd ? base + ',' : ''}0 0 0 5px ${s.bd}`,
      }[s.hov];
      if (hv) R.push(['root', 'hover', hv]);
      return {
        r: R,
        h: (c) =>
          `<article class="${c('root')}">${s.emo ? `<div class="${c('emo')}" aria-hidden="true">${esc(s.emo)}</div>` : ''}<h3 class="${c('ttl')}">${esc(s.title)}</h3><p class="${c('txt')}">${esc(s.desc)}</p></article>`,
      };
    },
  },
  loader: {
    n: 'Loader',
    ic: '🌀',
    d: 'Spinners, dots, bars and a froggy.',
    cat: 'Loaders',
    hint: 'The loader animates on its own.',
    f: [
      S('type', 'Loader type', 'spinner', 'spinner:Spinner,dots:Dots,bars:Bars,froggy:Froggy Loader'),
      C('col', 'Colour', '#8eb875'),
      N('size', 'Size', 56, 20, 120, 'px'),
      N('sp', 'Speed (seconds per loop)', 1.2, 0.4, 3, 's', null, 0.1),
      N('th', 'Thickness', 6, 2, 14, 'px', (s) => s.type === 'spinner' || s.type === 'bars'),
      S('ease', 'Animation style', 'linear', 'linear:Linear,ease-in-out:Smooth,steps(8):Stepped'),
    ],
    g: (s) => {
      const z = +s.size;
      const t = +s.th;
      const D = +s.sp;
      const P = 'animora-loader';
      const A = (n) => `animation:${P}-${n} ${D}s ${s.ease} infinite`;
      const col = s.col;
      const ty = s.type;
      const kf = {
        spin: 'to { transform: rotate(360deg); }',
        bounce: '0%, 80%, 100% { transform: scale(.4); opacity: .5; }\n  40% { transform: scale(1); opacity: 1; }',
        stretch: '0%, 100% { transform: scaleY(.35); }\n  50% { transform: scaleY(1); }',
        bob: '0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-28%); }',
      };
      const used = ty === 'spinner' ? ['spin'] : ty === 'dots' ? ['bounce'] : ty === 'bars' ? ['stretch'] : ['bob', 'bounce'];
      const dl = [2, 3, 4].map((n) => ['dot', 'n' + n, `animation-delay:${r1(D * (n - 1) * 0.15)}s`]);
      const R = [];
      const d = ty === 'froggy' ? r1(z * 0.14) : r1(z * 0.22);
      if (ty === 'spinner') {
        R.push(
          ['root', '', `box-sizing:border-box;width:${z}px;height:${z}px;border:${t}px solid ${col}33;border-top-color:${col};border-radius:50%;${A('spin')}`],
          ['root', 'rm', 'animation:none'],
        );
      } else if (ty === 'bars') {
        R.push(
          ['root', '', `display:flex;align-items:center;gap:${r1(t * 0.7)}px;height:${z}px`],
          ['dot', '', `width:${t}px;height:${z}px;border-radius:${t}px;background:${col};${A('stretch')}`],
          ...dl,
          ['dot', 'rm', 'animation:none'],
        );
      } else {
        R.push(
          ['root', '', ty === 'dots' ? `display:flex;align-items:center;gap:${r1(z * 0.12)}px;height:${z}px` : `display:inline-flex;align-items:flex-end;gap:${r1(z * 0.1)}px`],
          ['dot', '', `width:${d}px;height:${d}px;border-radius:50%;background:${col};${A('bounce')}`],
          ...dl,
          ['dot', 'rm', 'animation:none'],
        );
        if (ty === 'froggy') {
          R.push(['frog', '', `font-size:${z}px;line-height:1;${A('bob')}`], ['frog', 'rm', 'animation:none']);
        }
      }
      return {
        r: R,
        kf: used.map((n) => `@keyframes ${P}-${n} {\n  ${kf[n]}\n}`).join('\n\n'),
        h: (c) => {
          const dd = (n) => Array(n).fill(`<span class="${c('dot')}"></span>`).join('');
          return `<div class="${c('root')}" role="status" aria-label="Loading">${
            ty === 'spinner' ? '' : ty === 'dots' ? dd(3) : ty === 'bars' ? dd(4) : `<span class="${c('frog')}" aria-hidden="true">🐸</span>${dd(3)}`
          }</div>`;
        },
      };
    },
  },
  input: {
    n: 'Input',
    ic: '⌨️',
    d: 'Text fields with friendly focus states.',
    cat: 'Inputs',
    hint: 'Click into the field to see the focus colour.',
    f: [
      X('ph', 'Placeholder', 'Search for something...'),
      X('lab', 'Label', 'Your search'),
      X('help', 'Helper text', 'Press Enter to search'),
      S('typ', 'Input type', 'text', 'text:Text,email:Email,password:Password,search:Search,number:Number'),
      C('bg', 'Background', '#fffbef'),
      C('fg', 'Text colour', '#493021'),
      C('bd', 'Border colour', '#e6d9bd'),
      C('foc', 'Focus colour', '#487d4e'),
      N('r', 'Border radius', 14, 0, 30, 'px'),
      N('pad', 'Padding', 12, 6, 24, 'px'),
      K('dis', 'Disabled state', false),
    ],
    g: (s) => ({
      r: [
        ['root', '', `display:flex;flex-direction:column;gap:6px;width:300px;max-width:100%;${TXT}`],
        ['lbl', '', 'font-size:14px;font-weight:700;color:#493021'],
        [
          'inp',
          '',
          `box-sizing:border-box;width:100%;margin:0;padding:${s.pad}px ${+s.pad + 4}px;${TXT};font-size:15px;color:${s.fg};background:${s.bg};border:2px solid ${s.bd};border-radius:${s.r}px;outline:none;transition:border-color .2s ease,box-shadow .2s ease`,
        ],
        ['inp', 'focus', `border-color:${s.foc};box-shadow:0 0 0 4px ${s.foc}44`],
        ['inp', 'dis', 'opacity:.55;cursor:not-allowed'],
        ['inp', 'rm', RM],
        ['help', '', 'font-size:12px;color:#8d785f'],
      ],
      h: (c) =>
        `<div class="${c('root')}">${s.lab ? `<label class="${c('lbl')}" for="animora-input-field">${esc(s.lab)}</label>` : ''}<input id="animora-input-field" class="${c('inp')}" type="${s.typ}" placeholder="${esc(s.ph)}"${s.lab ? '' : ' aria-label="Input"'}${s.dis ? ' disabled' : ''}>${s.help ? `<small class="${c('help')}">${esc(s.help)}</small>` : ''}</div>`,
    }),
  },
  form: {
    n: 'Form',
    ic: '📝',
    d: 'A cosy contact form with a success note.',
    cat: 'Forms',
    hint: 'Fill it in and press the submit button. Nothing is sent anywhere.',
    f: [
      X('l1', 'Name label', 'Name'),
      X('l2', 'Email label', 'Email'),
      X('l3', 'Message label', 'Message'),
      K('lab', 'Show labels', true),
      C('bg', 'Form background', '#fffbef'),
      C('fbg', 'Field background', '#ffffff'),
      C('fbd', 'Field border', '#e6d9bd'),
      C('lc', 'Label colour', '#493021'),
      N('r', 'Border radius', 16, 0, 30, 'px'),
      N('gap', 'Field spacing', 14, 6, 28, 'px'),
      N('w', 'Form width', 360, 260, 480, 'px'),
      X('btn', 'Submit button text', 'Send a little note'),
      C('bbg', 'Button colour', '#487d4e'),
      C('bfg', 'Button text colour', '#ffffff'),
    ],
    g: (s) => ({
      r: [
        [
          'root',
          '',
          `box-sizing:border-box;display:flex;flex-direction:column;gap:${s.gap}px;width:${s.w}px;max-width:100%;margin:0;padding:24px;background:${s.bg};border:1px solid #eadbbd;border-radius:${+s.r + 4}px;box-shadow:0 8px 24px rgba(73,48,33,.1);${TXT}`,
        ],
        ['field', '', `display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:700;color:${s.lc}`],
        [
          'inp',
          '',
          `box-sizing:border-box;width:100%;margin:0;padding:11px 14px;${TXT};font-size:15px;font-weight:400;color:#493021;background:${s.fbg};border:2px solid ${s.fbd};border-radius:${s.r}px;outline:none;resize:vertical;transition:border-color .2s ease,box-shadow .2s ease`,
        ],
        ['inp', 'focus', `border-color:${s.bbg};box-shadow:0 0 0 4px ${s.bbg}44`],
        ['inp', 'rm', RM],
        [
          'btn',
          '',
          `align-self:flex-start;margin:0;padding:12px 22px;cursor:pointer;${TXT};font-size:15px;font-weight:800;color:${s.bfg};background:${s.bbg};border:0;border-radius:${s.r}px;box-shadow:0 4px 0 ${shade(s.bbg)};transition:transform .2s ease,box-shadow .2s ease`,
        ],
        ['btn', 'hover', `transform:translateY(-2px);box-shadow:0 6px 0 ${shade(s.bbg)}`],
        ['btn', 'active', `transform:translateY(3px);box-shadow:0 1px 0 ${shade(s.bbg)}`],
        ['btn', 'focus', FOC],
        ['btn', 'rm', RM],
        ['ok', '', `margin:0;padding:10px 12px;border-radius:${Math.round(s.r * 0.6)}px;background:#d5e9bf;color:#315f39;font-size:14px;font-weight:700`],
      ],
      h: (c) => {
        const f = (l, i) => `<label class="${c('field')}">${s.lab ? esc(l) : ''}${i}</label>`;
        const a = (l) => (s.lab ? '' : ` aria-label="${esc(l)}"`);
        return `<form class="${c('root')}" data-animora-form>${f(
          s.l1,
          `<input class="${c('inp')}" name="name" type="text" placeholder="Your name" required${a(s.l1)}>`,
        )}${f(
          s.l2,
          `<input class="${c('inp')}" name="email" type="email" placeholder="you@example.com" required${a(s.l2)}>`,
        )}${f(
          s.l3,
          `<textarea class="${c('inp')}" name="message" rows="3" placeholder="Say something kind..." required${a(s.l3)}></textarea>`,
        )}<button type="submit" class="${c('btn')}">${esc(s.btn)}</button><p class="${c('ok')}" role="status" data-animora-ok hidden>Thank you! Your message was received.</p></form>`;
      },
      js: "document.querySelectorAll('[data-animora-form]').forEach(function (form) {\n  form.addEventListener('submit', function (e) {\n    e.preventDefault();\n    if (!form.checkValidity()) { form.reportValidity(); return; }\n    var ok = form.querySelector('[data-animora-ok]');\n    ok.hidden = false;\n    form.reset();\n    // Demo only: nothing is sent anywhere. Add your own submit code here.\n    setTimeout(function () { ok.hidden = true; }, 4000);\n  });\n});",
    }),
  },
  pattern: {
    n: 'Pattern',
    ic: '🌼',
    d: 'Repeating CSS backgrounds, no images.',
    cat: 'Patterns',
    hint: 'Every setting rewrites the real CSS gradient.',
    f: [
      S('kind', 'Pattern', 'dots', 'dots:Dots,stripes:Stripes,grid:Grid,waves:Waves,flowers:Repeating flowers,diag:Diagonal lines'),
      C('c1', 'Primary colour', '#8eb875'),
      C('c2', 'Secondary colour', '#fff5dd'),
      N('size', 'Pattern size', 28, 8, 80, 'px'),
      N('sp', 'Spacing / thickness', 3, 1, 30, 'px'),
      N('ang', 'Angle', 90, 0, 180, '°', (s) => ['stripes', 'grid', 'diag'].includes(s.kind)),
      N('op', 'Opacity', 80, 10, 100, '%'),
    ],
    g: (s) => {
      const Z = +s.size;
      const t = Math.min(+s.sp, Z - 1);
      const a = +s.ang;
      const A = s.c1;
      const B = s.c2;
      const rl = (g) => `repeating-linear-gradient(${g}deg,${A} 0 ${t}px,transparent ${t}px ${Z}px)`;
      const c = Z / 2;
      let bg;
      let sz = `${Z}px ${Z}px`;
      if (s.kind === 'dots') bg = `radial-gradient(circle,${A} ${t}px,transparent ${t + 1}px)`;
      else if (s.kind === 'stripes') {
        bg = rl(a);
        sz = '';
      } else if (s.kind === 'diag') {
        bg = rl(a + 45);
        sz = '';
      } else if (s.kind === 'grid') {
        bg = rl(a) + ',' + rl(a + 90);
        sz = '';
      } else if (s.kind === 'waves') {
        const q = Math.max(1, r1(c - t));
        bg = `radial-gradient(circle at 50% 0,transparent ${q}px,${A} ${q}px ${r1(q + t)}px,transparent ${r1(q + t)}px)`;
        sz = `${Z}px ${c}px`;
      } else {
        const p = r1(Math.min(t, Z * 0.2));
        const d = r1(Z * 0.22);
        const pt = (x, y) => `radial-gradient(circle at ${r1(x)}px ${r1(y)}px,${A} ${p}px,transparent ${r1(p + 1)}px)`;
        bg = [
          `radial-gradient(circle at ${c}px ${c}px,${B} ${r1(p * 0.6)}px,transparent ${r1(p * 0.6 + 1)}px)`,
          pt(c, c - d),
          pt(c + d, c),
          pt(c, c + d),
          pt(c - d, c),
        ].join(',');
      }
      return {
        r: [
          ['root', '', `position:relative;box-sizing:border-box;width:340px;max-width:100%;height:240px;overflow:hidden;border-radius:18px;background-color:${B}`],
          ['layer', '', `position:absolute;inset:0;background-image:${bg};${sz ? 'background-size:' + sz + ';' : ''}opacity:${s.op / 100}`],
        ],
        h: (c) => `<div class="${c('root')}" role="img" aria-label="Decorative ${s.kind === 'diag' ? 'diagonal lines' : s.kind} pattern"><div class="${c('layer')}"></div></div>`,
      };
    },
  },
  radio: {
    n: 'Radio buttons',
    ic: '🔴',
    d: 'Pick-one choices with a friendly dot.',
    cat: 'Inputs',
    hint: 'Click an option or tab to it and press Space.',
    f: [
      X('opts', 'Option labels (comma separated, max 6)', 'Frog, Duck, Rabbit'),
      N('sel', 'Selected option', 1, 1, 6),
      S('lay', 'Layout', 'vertical', 'vertical:Vertical,horizontal:Horizontal'),
      C('act', 'Active colour', '#487d4e'),
      C('ina', 'Inactive colour', '#c9b78f'),
      N('size', 'Circle size', 22, 14, 36, 'px'),
      S('bs', 'Border style', 'solid', 'solid:Solid,dashed:Dashed,dotted:Dotted,double:Double'),
      N('gap', 'Spacing', 14, 4, 32, 'px'),
    ],
    g: (s) => {
      const L = s.opts.split(',').map((x) => x.trim()).filter(Boolean).slice(0, 6);
      const sel = Math.min(+s.sel, L.length) - 1;
      return {
        r: [
          ['wrap', '', `display:flex;flex-direction:${s.lay === 'vertical' ? 'column' : 'row'};flex-wrap:wrap;gap:${s.gap}px;${TXT};font-size:15px;font-weight:700;color:#493021`],
          ['item', '', 'display:inline-flex;align-items:center;gap:10px;cursor:pointer'],
          [
            'dot',
            '',
            `flex:none;box-sizing:border-box;width:${s.size}px;height:${s.size}px;margin:0;padding:0;cursor:pointer;background:#ffffff;border:${s.bs === 'double' ? 4 : 2}px ${s.bs} ${s.ina};border-radius:50%;transition:border-color .2s ease,background .2s ease`,
          ],
          ['dot', 'on', `border-color:${s.act};background:radial-gradient(circle,${s.act} 0 40%,#ffffff 45%)`],
          ['dot', 'focus', FOC],
          ['dot', 'rm', RM],
        ],
        h: (c) =>
          `<div class="${c('wrap')}" role="radiogroup" aria-label="Choose one" data-animora-radio>${L.map(
            (l, i) => `<div class="${c('item')}" data-animora-item><button type="button" role="radio" aria-checked="${i === sel}" aria-label="${esc(l)}" class="${c('dot')}"></button><span>${esc(l)}</span></div>`,
          ).join('')}</div>`,
        js: "document.querySelectorAll('[data-animora-radio]').forEach(function (group) {\n  group.addEventListener('click', function (e) {\n    var item = e.target.closest('[data-animora-item]');\n    if (!item) return;\n    group.querySelectorAll('[role=\"radio\"]').forEach(function (r) { r.setAttribute('aria-checked', 'false'); });\n    item.querySelector('[role=\"radio\"]').setAttribute('aria-checked', 'true');\n  });\n});",
      };
    },
  },
  tooltip: {
    n: 'Tooltips',
    ic: '💬',
    d: 'A hint bubble for hover and focus.',
    cat: 'Feedback',
    hint: 'Hover the button, or Tab to it.',
    f: [
      X('tx', 'Tooltip text', 'Ribbit! Nice hover.'),
      C('bg', 'Background colour', '#493021'),
      C('fg', 'Text colour', '#fff2d2'),
      S('pos', 'Position', 'top', 'top:Top,bottom:Bottom,left:Left,right:Right'),
      N('r', 'Border radius', 10, 0, 24, 'px'),
      S('an', 'Animation', 'pop', 'fade:Fade,pop:Pop,slide:Slide'),
      K('ar', 'Show arrow', true),
    ],
    g: (s) => {
      const P = s.pos;
      const o = s.an === 'slide' ? 8 : 0;
      const sc = s.an === 'pop' ? ' scale(.8)' : '';
      const pl = {
        top: ['bottom:100%;left:50%;margin-bottom:12px', `translate(-50%,${o}px)`, 'translate(-50%,0)', 'bottom:-5px;left:calc(50% - 5px)'],
        bottom: ['top:100%;left:50%;margin-top:12px', `translate(-50%,${-o}px)`, 'translate(-50%,0)', 'top:-5px;left:calc(50% - 5px)'],
        left: ['right:100%;top:50%;margin-right:12px', `translate(${o}px,-50%)`, 'translate(0,-50%)', 'right:-5px;top:calc(50% - 5px)'],
        right: ['left:100%;top:50%;margin-left:12px', `translate(${-o}px,-50%)`, 'translate(0,-50%)', 'left:-5px;top:calc(50% - 5px)'],
      }[P];
      return {
        r: [
          ['wrap', 'group', ''],
          ['wrap', '', 'position:relative;display:inline-block'],
          [
            'trg',
            '',
            `margin:0;padding:12px 20px;cursor:pointer;${TXT};font-size:15px;font-weight:700;color:#493021;background:#f2e8d0;border:0;border-radius:14px;box-shadow:0 3px 0 #e2d2af`,
          ],
          ['trg', 'focus', FOC],
          [
            'tip',
            '',
            `position:absolute;z-index:10;${pl[0]};white-space:nowrap;padding:8px 12px;border-radius:${s.r}px;background:${s.bg};color:${s.fg};${TXT};font-size:13px;font-weight:700;opacity:0;pointer-events:none;transform:${pl[1]}${sc};transition:opacity .2s ease,transform .2s ease`,
          ],
          ['tip', 'show', `opacity:1;transform:${pl[2]}`],
          ['tip', 'rm', RM],
          ['arrow', '', `position:absolute;${pl[3]};width:10px;height:10px;background:${s.bg};transform:rotate(45deg)`],
        ],
        h: (c) =>
          `<span class="${c('wrap')}"><button type="button" class="${c('trg')}" aria-describedby="animora-tooltip-tip">Hover or focus me</button><span role="tooltip" id="animora-tooltip-tip" class="${c('tip')}">${esc(s.tx)}${s.ar ? `<span class="${c('arrow')}" aria-hidden="true"></span>` : ''}</span></span>`,
      };
    },
  },
};

export const STUDIO_PRESETS = {
  button: {
    frog: { _n: '🐸 Frog Bounce' },
    jelly: { _n: '🍑 Jelly Pill', text: 'So squishy', icon: '♡', bg: '#f7c4b1', fg: '#6a4937', bd: '#f7c4b1', r: 40, px: 26, py: 13, fw: '800', sd: 5, hov: 'grow' },
    wood: { _n: '🪵 Wooden Sign', text: 'Open the shop', icon: '→', bg: '#dba96d', fg: '#5b3825', bd: '#815538', bw: 3, r: 8, px: 20, py: 10, sd: 5, hov: 'wiggle' },
    mush: { _n: '🍄 Mushroom', text: 'Pick a mushroom', icon: '🍄', bg: '#e88e85', fg: '#ffffff', bd: '#e88e85', r: 22, px: 19, py: 13, fs: 14, sd: 5 },
    avatar: { _n: '🦊 Animal Avatar', text: 'Fox says hi', icon: '🦊', bg: '#f4ecd5', fg: '#6b573e', bd: '#e6d9bd', bw: 1, r: 18, px: 14, py: 10, fs: 13, sd: 0, hov: 'grow', act: 'shrink' },
  },
  card: {
    book: { _n: '📖 Storybook', emo: '📖', title: 'The Lost Lily Pad', desc: 'A tiny tale about a frog and a very small adventure.', bg: '#fff9eb', bd: '#decba7', r: 9, sd: 12 },
    profile: { _n: '🐸 Character Profile', emo: '🐸', title: 'Reader Frog', desc: 'Curious bookworm · collects tiny stories.', bg: '#fff9eb', r: 16, w: 260, pad: 16 },
    music: { _n: '🎧 Music Player', emo: '🎧', title: 'Puddle Radio', desc: 'Soft morning · Demo playlist', bg: '#eee4ef', bd: '#ddd0e0', r: 15, w: 240, pad: 14 },
    weather: { _n: '☀️ Window Weather', emo: '☀️', title: '22° Soft sunshine', desc: 'Your little window · sample data', bg: '#f8f6e7', r: 17, w: 230 },
  },
  input: { search: { _n: '⌕ Rounded Search', typ: 'search', lab: 'Search', ph: 'Search for something...', help: '', r: 30 } },
  toggle: { pastel: { _n: '🌿 Pastel Toggle', val: true, track: '#e6d9bd', ton: '#91b875', size: 28, lab: false } },
  checkbox: { cozy: { _n: '🌱 Cozy Checkbox', col: '#789f61' } },
  loader: { froggy: { _n: '🐸 Puddle Loader', type: 'froggy', size: 48, sp: 1.2, ease: 'ease-in-out' } },
  tooltip: { tiny: { _n: '✿ Tiny Tooltip', tx: 'A little hint ✿', bg: '#493021', r: 12, an: 'slide' } },
  pattern: { petals: { _n: '🌸 Floating Petals', kind: 'flowers', c1: '#f4b69e', c2: '#fff5dd', size: 48, sp: 8 } },
  radio: { mood: { _n: '😊 Mood Picker', opts: '🙂,😊,🥹,😴', sel: 2, lay: 'horizontal', size: 26, gap: 18 } },
};

export const STUDIO_TEMPLATES = [
  { id: 'frog-bounce', name: 'Frog Bounce Button', category: 'Buttons', preview: '#e5edda', target: ['button', 'frog'] },
  { id: 'jelly-pill', name: 'Jelly Pill Button', category: 'Buttons', preview: '#f7e6dd', target: ['button', 'jelly'] },
  { id: 'wood-sign', name: 'Wooden Sign Button', category: 'Buttons', preview: '#f0e1ca', target: ['button', 'wood'] },
  { id: 'mushroom', name: 'Mushroom Button', category: 'Buttons', preview: '#f5e4d9', target: ['button', 'mush'] },
  { id: 'animal-avatar', name: 'Animal Avatar Button', category: 'Buttons', preview: '#eee4ef', target: ['button', 'avatar'] },
  { id: 'storybook', name: 'Storybook Card', category: 'Cards', preview: '#f4ebd7', target: ['card', 'book'] },
  { id: 'buddy-profile', name: 'Character Profile Card', category: 'Cards', preview: '#e5edda', target: ['card', 'profile'] },
  { id: 'music-player', name: 'Mini Music Player', category: 'Widgets', preview: '#eee4ef', target: ['card', 'music'] },
  { id: 'weather-card', name: 'Window Weather', category: 'Widgets', preview: '#dfeef0', target: ['card', 'weather'] },
  { id: 'search-field', name: 'Rounded Search Field', category: 'Inputs', preview: '#f5eddb', target: ['input', 'search'] },
  { id: 'pastel-toggle', name: 'Pastel Toggle', category: 'Toggle Buttons', preview: '#e6efdc', target: ['toggle', 'pastel'] },
  { id: 'cozy-checkbox', name: 'Cozy Checkbox', category: 'Inputs', preview: '#f5eddb', target: ['checkbox', 'cozy'] },
  { id: 'loading-frog', name: 'Puddle Loader', category: 'Loaders', preview: '#e5edda', target: ['loader', 'froggy'] },
  { id: 'tooltip', name: 'Tiny Tooltip', category: 'Feedback', preview: '#f5eddb', target: ['tooltip', 'tiny'] },
  { id: 'float-petal', name: 'Floating Petals Pattern', category: 'Backgrounds', preview: '#f4e5e8', target: ['pattern', 'petals'] },
  { id: 'mood-check', name: 'Daily Mood Picker', category: 'Widgets', preview: '#f4e5e8', target: ['radio', 'mood'] },
];

const TW = { '': '', hover: 'hover:', active: 'active:', focus: 'focus-visible:', dis: 'disabled:', on: 'aria-checked:', rm: 'motion-reduce:' };

function toTailwind(R, part) {
  return R.filter((r) => r[0] === part)
    .flatMap(([, st, d]) => {
      if (st === 'group') return ['group'];
      const pre =
        st in TW
          ? [TW[st]]
          : st === 'show'
            ? ['group-hover:', 'group-focus-within:']
            : st.startsWith('gon:')
              ? ['group-aria-checked:']
              : [`[&:nth-child(${st.slice(1)})]:`];
      return pre.flatMap((p) =>
        d
          .split(';')
          .filter((x) => x.includes(':'))
          .map((x) => {
            const i = x.indexOf(':');
            return `${p}[${x.slice(0, i).trim()}:${x.slice(i + 1).trim().replace(/\s+/g, '_')}]`;
          }),
      );
    })
    .join(' ');
}

export function generateStudioCode(type, s, tech = 'css') {
  const P = 'animora-' + type;
  const o = STUDIO_COMPONENTS[type].g(s);
  const B = (p) => '.' + (p === 'root' ? P : P + '__' + p);
  const sel = (p, st) =>
    st === 'show'
      ? `${B('wrap')}:hover ${B(p)},\n${B('wrap')}:focus-within ${B(p)}`
      : st.startsWith('gon:')
        ? `${B(st.slice(4))}[aria-checked="true"] ${B(p)}`
        : st === 'on'
          ? `${B(p)}[aria-checked="true"]`
          : { hover: ':hover', active: ':active', focus: ':focus-visible', dis: ':disabled' }[st]
            ? B(p) + { hover: ':hover', active: ':active', focus: ':focus-visible', dis: ':disabled' }[st]
            : /^n\d/.test(st)
              ? `${B(p)}:nth-child(${st.slice(1)})`
              : B(p);

  const fmt = (se, ds, ind = '') => {
    const m = new Map();
    ds.join(';')
      .split(';')
      .forEach((x) => {
        const k = x.indexOf(':');
        if (k > 0) m.set(x.slice(0, k).trim(), x.slice(k + 1).trim());
      });
    return `${ind}${se} {\n${[...m].map(([a, b]) => `${ind}  ${a}: ${b};`).join('\n')}\n${ind}}`;
  };

  const g1 = new Map();
  const g2 = new Map();
  o.r.forEach(([p, st, d]) => {
    if (!d || st === 'group') return;
    const m = st === 'rm' ? g2 : g1;
    const k = sel(p, st === 'rm' ? '' : st);
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(d);
  });

  let css = [...g1].map(([k, v]) => fmt(k, v)).join('\n\n');
  if (g2.size) {
    css += '\n\n@media (prefers-reduced-motion: reduce) {\n' + [...g2].map(([k, v]) => fmt(k, v, '  ')).join('\n') + '\n}';
  }

  const kf = o.kf || '';
  const cssAll = css + (kf ? '\n\n' + kf : '');
  const html = o.h((p) => (tech === 'css' ? B(p).slice(1) : toTailwind(o.r, p)));
  const js = o.js || '';
  const nm = STUDIO_COMPONENTS[type].n;
  const hh = tech === 'css' ? `<!-- Animora ${nm} -->\n${html}` : `<!-- Animora ${nm} · Tailwind CSS v3.2+ -->\n${html}`;
  const cc = tech === 'css' ? cssAll : kf || '/* Nothing to add: every style is a Tailwind utility class in the HTML. */';
  const all =
    (tech === 'css' ? `<style>\n${cssAll}\n</style>\n\n` : kf ? `<style>\n${kf}\n</style>\n\n` : '') +
    hh +
    (js ? `\n\n<script>\n${js}\n</script>` : '');

  return { html: hh, css: cc, js: js || '// No JavaScript needed for this component.', hasJS: !!js, all, previewCSS: cssAll, rawHTML: html, rawJS: js };
}

export function getStudioDefaults(type, preset) {
  const o = {};
  STUDIO_COMPONENTS[type].f.forEach((f) => {
    o[f.k] = f.def;
  });
  return Object.assign(o, (STUDIO_PRESETS[type] || {})[preset] || {});
}

export const MINI_SVGS = {
  button:
    '<svg class="st-mini" viewBox="0 0 64 40" aria-hidden="true"><rect x="6" y="14" width="52" height="22" rx="11" fill="#6f9a5b"/><rect x="6" y="8" width="52" height="22" rx="11" fill="#8fb978"/><circle cx="32" cy="19" r="2.2" fill="#fff"/></svg>',
  toggle:
    '<svg class="st-mini" viewBox="0 0 64 40" aria-hidden="true"><rect x="6" y="9" width="52" height="24" rx="12" fill="#8fb978"/><circle cx="46" cy="21" r="9" fill="#fff"/></svg>',
  checkbox:
    '<svg class="st-mini" viewBox="0 0 64 40" aria-hidden="true"><rect x="18" y="4" width="28" height="28" rx="7" fill="#8fb978"/><path d="M25 18l5 5 10-11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  card: '<svg class="st-mini" viewBox="0 0 64 40" aria-hidden="true"><rect x="14" y="2" width="36" height="36" rx="8" fill="#eadcc0" stroke="#b79b72"/><rect x="21" y="13" width="22" height="3.5" rx="1.7" fill="#a58660"/><rect x="21" y="22" width="14" height="3.5" rx="1.7" fill="#a58660"/></svg>',
  loader:
    '<svg class="st-mini" viewBox="0 0 64 40" aria-hidden="true"><g fill="#487d4e"><circle cx="32" cy="9" r="7"/><circle cx="44" cy="18" r="7"/><circle cx="40" cy="31" r="7"/><circle cx="24" cy="31" r="7"/><circle cx="20" cy="18" r="7"/></g><circle cx="32" cy="21" r="5" fill="#fff5dd"/></svg>',
  input:
    '<svg class="st-mini" viewBox="0 0 64 40" aria-hidden="true"><rect x="6" y="6" width="52" height="28" rx="7" fill="#fffbef" stroke="#d9c7a0"/><text x="32" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#487d4e" font-family="Georgia,serif">Aa</text></svg>',
  form: '<svg class="st-mini" viewBox="0 0 64 40" aria-hidden="true"><rect x="8" y="4" width="48" height="7" rx="3.5" fill="#e6dcc3"/><rect x="8" y="17" width="48" height="7" rx="3.5" fill="#e6dcc3"/><rect x="20" y="30" width="24" height="7" rx="3.5" fill="#8fb978"/></svg>',
  pattern:
    '<svg class="st-mini" viewBox="0 0 64 40" aria-hidden="true"><defs><pattern id="mnp" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="8" fill="#cfe3b8"/></pattern></defs><rect x="12" y="1" width="40" height="38" rx="9" fill="#e3eecf"/><rect x="12" y="1" width="40" height="38" rx="9" fill="url(#mnp)"/><rect x="25" y="13" width="14" height="14" rx="2" fill="none" stroke="#487d4e" stroke-width="2.5"/></svg>',
  radio:
    '<svg class="st-mini" viewBox="0 0 64 40" aria-hidden="true"><circle cx="32" cy="20" r="13" fill="none" stroke="#487d4e" stroke-width="3"/><circle cx="32" cy="20" r="6" fill="#487d4e"/></svg>',
  tooltip:
    '<svg class="st-mini" viewBox="0 0 64 40" aria-hidden="true"><rect x="14" y="4" width="36" height="24" rx="7" fill="#493021"/><path d="M28 28l4 7 4-7z" fill="#493021"/><text x="32" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#fff2d2" font-family="Nunito,sans-serif">Tip</text></svg>',
};

const PAL = ['#8eb875', '#487d4e', '#f7c4b1', '#f3d98b', '#a9cfe0', '#c9b8e6', '#e88e85', '#dba96d', '#fffbef', '#493021'];
const CP = { button: ['bg', 'fg'], card: ['bg', 'fg'], input: ['bg', 'fg'], tooltip: ['bg', 'fg'], form: ['bbg', 'bfg'], checkbox: ['col', 'mark'] };
const TH = {
  meadow: { acc: '#8eb875', soft: '#fffbef', line: '#e6d9bd', ink: '#493021' },
  sunset: { acc: '#e88e85', soft: '#fff1e6', line: '#f2cdb8', ink: '#5a3326' },
  pond: { acc: '#6fa8b8', soft: '#eef6f6', line: '#c3dde0', ink: '#27424a' },
  night: { acc: '#8d79c9', soft: '#2b2540', line: '#463d66', ink: '#f1ecff' },
};
const FM = { hover: /:hover/g, active: /:active/g, focus: /:focus-visible|:focus-within/g, dis: /:disabled/g };

function hl(t, k) {
  const h = esc(t);
  const w = (c, x) => `<i class="${c}">${x}</i>`;
  if (k === 'css') {
    return h.replace(/(\/\*[\s\S]*?\*\/)|(^[ \t]*[\w-]+)(?=:)|(^[^\n{}]*\{)|(#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|ms|s|%|deg)?\b)/gm, (m, a, b, c, d) =>
      a ? w('cm', a) : b ? w('pr', b) : c ? w('sl', c) : w('nm', d),
    );
  }
  if (k === 'js') {
    return h.replace(/(\/\/[^\n]*)|(&#39;[\s\S]*?&#39;|&quot;[\s\S]*?&quot;)|\b(var|function|if|return|document|new)\b/g, (m, a, b, c) =>
      a ? w('cm', a) : b ? w('sv', b) : w('kw', c),
    );
  }
  return h.replace(/(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?[\w-]+)|([\w:-]+)(=)(&quot;[\s\S]*?&quot;)|(&gt;)/g, (m, a, b, c, d, e, f) =>
    a ? w('cm', a) : b ? w('tg', b) : c ? w('at', c) + d + w('sv', e) : w('tg', f),
  );
}

const lum = (h) => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
    .map((x) => {
      x /= 255;
      return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    })
    .reduce((a, x, i) => a + x * [0.2126, 0.7152, 0.0722][i], 0);
};
const cr = (a, b) => {
  const x = lum(a);
  const y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const bestText = (bg) => (cr(bg, '#ffffff') >= cr(bg, '#493021') ? '#ffffff' : '#493021');

function cleanVals(type, o) {
  const r = {};
  if (!STUDIO_COMPONENTS[type] || !o || typeof o !== 'object') return r;
  STUDIO_COMPONENTS[type].f.forEach((f) => {
    let v = o[f.k];
    if (v === undefined) return;
    if (f.t === 'color') {
      if (/^#[0-9a-f]{6}$/i.test(v)) r[f.k] = v;
    } else if (f.t === 'range') {
      v = +v;
      if (isFinite(v)) r[f.k] = Math.min(f.max, Math.max(f.min, v));
    } else if (f.t === 'img') {
      if (typeof v === 'string' && /^data:image\/(png|jpeg|webp|svg\+xml);base64,[A-Za-z0-9+/=]{0,90000}$/.test(v)) r[f.k] = v;
    } else if (f.t === 'check') {
      r[f.k] = v === true;
    } else if (f.t === 'select') {
      if (f.o.split(',').some((x) => x.slice(0, x.indexOf(':')) === String(v))) r[f.k] = String(v);
    } else {
      r[f.k] = String(v).slice(0, 60);
    }
  });
  return r;
}

export function mountStudioEngine(rootEl, { onToast }) {
  const q = (sel) => rootEl.querySelector(sel);
  const qq = (sel) => [...rootEl.querySelectorAll(sel)];
  const toast = (msg) => onToast?.(msg);

  const ST = { pick: 'button', type: null, tech: 'css', tab: 'html', vals: {}, base: {}, preset: '', state: '', out: null };
  let H = [];
  let U = [];
  let lt = 0;
  let MEM = [];
  const LS = 'animora-creations';
  const uid = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  const loadSaved = () => {
    try {
      const a = JSON.parse(localStorage.getItem(LS));
      return Array.isArray(a) ? a : MEM;
    } catch {
      return MEM;
    }
  };
  const saveList = (a) => {
    MEM = a;
    try {
      localStorage.setItem(LS, JSON.stringify(a));
    } catch {
      // ignore storage quota errors
    }
  };

  // Populate component grid and template library
  q('#stTpl').innerHTML = STUDIO_TEMPLATES.map(
    (a) =>
      `<button type="button" class="st-tpl" data-studio-tpl="${esc(a.id)}"><i style="background:${esc(a.preview)}">${MINI_SVGS[a.target[0]]}</i><span><b>${esc(a.name)}</b><small>${esc(a.category)}</small></span></button>`,
  ).join('');

  q('#stGrid').innerHTML = Object.entries(STUDIO_COMPONENTS)
    .map(
      ([k, t]) =>
        `<button type="button" class="st-card" data-st-pick="${k}" aria-pressed="${k === ST.pick}"><span class="st-art">${MINI_SVGS[k] || t.ic}</span><b>${t.n}</b><small>${t.d}</small></button>`,
    )
    .join('');

  const FD = (k) => STUDIO_COMPONENTS[ST.type].f.find((f) => f.k === k);

  function ctl(f) {
    const v = ST.vals[f.k];
    const id = 'stf-' + f.k;
    const a = `id="${id}" data-k="${f.k}"`;
    const out = (t) => `<output>${esc(t)}</output>`;
    if (f.t === 'img') {
      return `<div class="st-row" data-row="${f.k}"><label>${f.l}</label><div class="st-up" data-up="${f.k}"><input type="file" class="st-file" id="stf-${f.k}" accept="image/svg+xml,image/png,image/jpeg,image/webp"><button type="button" class="st-tiny-btn" data-st-rmimg="${f.k}"${v ? '' : ' hidden'}>Remove</button></div><small class="st-note">Max 60 KB. Drop a file here or choose one. Uploaded icons keep their own colours.</small></div>`;
    }
    if (f.t === 'check') {
      return `<div class="st-row" data-row="${f.k}"><label class="st-chk"><input type="checkbox" ${a}${v ? ' checked' : ''}> <span>${f.l}</span></label></div>`;
    }
    const inp =
      f.t === 'text'
        ? `<input type="text" ${a} value="${esc(v)}" maxlength="60">`
        : f.t === 'color'
          ? `<div class="st-col"><input type="color" ${a} value="${v}"><input type="text" class="st-hex" data-hex="${f.k}" value="${v}" maxlength="7" spellcheck="false" aria-label="${esc(f.l)} hex code"></div><div class="st-chips">${PAL.map(
              (c) => `<button type="button" data-st-chip="${f.k}" data-c="${c}" style="background:${c}" aria-label="Use ${c}" title="${c}"></button>`,
            ).join('')}</div>`
          : f.t === 'range'
            ? `<input type="range" ${a} min="${f.min}" max="${f.max}" step="${f.st}" value="${v}">`
            : `<select ${a}>${f.o
                .split(',')
                .map((o) => {
                  const i = o.indexOf(':');
                  return `<option value="${esc(o.slice(0, i))}"${o.slice(0, i) == String(v) ? ' selected' : ''}>${esc(o.slice(i + 1))}</option>`;
                })
                .join('')}</select>`;
    return `<div class="st-row" data-row="${f.k}"><label for="${id}">${f.l}${f.t === 'range' || f.t === 'color' ? out(v + (f.u || '')) : ''}</label>${inp}</div>`;
  }

  const gp = (f) =>
    f.t === 'color'
      ? 'Colours'
      : f.t === 'text' || f.t === 'img' || ['icon', 'typ', 'opts', 'type', 'kind'].includes(f.k)
        ? 'Content'
        : f.t === 'check' || ['hov', 'act', 'an', 'ease'].includes(f.k) || (f.k === 'sp' && ST.type !== 'pattern')
          ? 'Motion & options'
          : 'Shape & size';

  const grouped = (fs) => {
    const g = {};
    fs.forEach((f) => (g[gp(f)] = g[gp(f)] || []).push(f));
    return ['Content', 'Colours', 'Shape & size', 'Motion & options']
      .filter((n) => g[n])
      .map((n) => `<details class="st-grp" open><summary>${n}</summary><div>${g[n].map(ctl).join('')}</div></details>`)
      .join('');
  };

  function buildControls() {
    const t = STUDIO_COMPONENTS[ST.type];
    const pr = Object.entries(STUDIO_PRESETS[ST.type] || {});
    const chips = (ST.type === 'button' ? [] : [['', 'Default']]).concat(pr.map(([k, v]) => [k, v._n]));
    q('#stPresets').innerHTML =
      chips.length > 1
        ? '<div class="st-lab">Ready-made styles</div><div class="st-presets">' +
          chips.map(([k, n]) => `<button type="button" data-st-preset="${k}" aria-pressed="${k === ST.preset}">${n}</button>`).join('') +
          '</div>'
        : '';
    q('#stControls').innerHTML = grouped(t.f);
  }

  const forceCSS = (c) => (FM[ST.state] ? c.replace(FM[ST.state], '.st-f') : c);

  function forceEl(cv) {
    const s = ST.state;
    if (!s) return;
    if (s === 'checked') cv.querySelectorAll('[aria-checked]').forEach((x) => x.setAttribute('aria-checked', 'true'));
    else cv.querySelectorAll('[class*=animora]').forEach((x) => x.classList.add('st-f'));
    if (s === 'dis') {
      cv.querySelectorAll('button,input,textarea').forEach((x) => (x.disabled = true));
      const r = cv.querySelector('[class*=animora]');
      if (r) r.style.opacity = '.5';
    }
  }

  function preview() {
    const g = generateStudioCode(ST.type, ST.vals, 'css');
    const cv = q('#stCanvas');
    cv.innerHTML = `<style>${forceCSS(g.previewCSS)}</style>` + g.rawHTML;
    forceEl(cv);
    if (g.rawJS) {
      try {
        new Function('document', g.rawJS)({ querySelectorAll: (sel) => cv.querySelectorAll(sel) });
      } catch (e) {
        console.error(e);
      }
    }
  }

  function code() {
    const g = generateStudioCode(ST.type, ST.vals, ST.tech);
    ST.out = g;
    q('#stCode').innerHTML = hl(ST.tab === 'html' ? g.html : ST.tab === 'css' ? g.css : g.js, ST.tab);
    qq('[data-st-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.stTab === ST.tab)));
    q('#stNote').textContent =
      ST.tech === 'tailwind'
        ? 'Tailwind export: utility classes use arbitrary values, so add Tailwind CSS v3.2+ to your project. The Studio preview does not load Tailwind.'
        : 'Plain CSS export: scoped classes, no outside variables or libraries.';
    q('#stCopyJs').disabled = !g.hasJS;
    q('#stCopyJs').title = g.hasJS ? '' : 'This component needs no JavaScript';
  }

  function a11y() {
    const el = q('#stA11y');
    const p = CP[ST.type];
    if (!p) {
      el.className = 'st-a11y';
      el.innerHTML = '';
      return;
    }
    const r = cr(ST.vals[p[0]], ST.vals[p[1]]);
    const ok = r >= (ST.type === 'checkbox' ? 3 : 4.5);
    el.className = 'st-a11y ' + (ok ? 'good' : 'bad');
    el.innerHTML =
      `${ok ? '✓' : '⚠'} Contrast ${r.toFixed(1)}:1 · ${ok ? 'passes WCAG AA' : 'too low for comfortable reading'}` +
      (ok ? '' : ' <button type="button" class="st-tiny-btn" data-st-fix>Fix it</button>');
  }

  function refresh() {
    STUDIO_COMPONENTS[ST.type].f.forEach((f) => {
      if (f.w) q(`[data-row="${f.k}"]`).hidden = !f.w(ST.vals);
    });
    preview();
    code();
    a11y();
  }

  function setTech(t) {
    ST.tech = t;
    qq('[data-st-tech]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.stTech === t)));
    if (ST.type) code();
  }

  function openStudio(type, preset, vals) {
    if (!STUDIO_COMPONENTS[type]) return;
    ST.type = type;
    ST.pick = type;
    ST.preset = preset === undefined ? (type === 'button' ? 'frog' : '') : preset;
    ST.base = getStudioDefaults(type, ST.preset);
    ST.vals = vals ? { ...ST.base, ...vals } : { ...ST.base };
    H = [];
    U = [];
    lt = 0;
    ST.tab = 'html';
    q('#stPicker').hidden = true;
    q('#stEditor').hidden = false;
    const t = STUDIO_COMPONENTS[type];
    q('#stName').textContent = t.n;
    q('#stH2').textContent = 'Make your ' + t.n.toLowerCase();
    q('#stCat').textContent = t.cat;
    q('#stTitle').textContent = 'LIVE PREVIEW · ' + t.n.toUpperCase();
    q('#stHint').textContent = t.hint;
    qq('.st-card').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.stPick === type)));
    buildControls();
    refresh();
  }

  const snap = (f) => {
    const n = Date.now();
    if (f || n - lt > 600) {
      H.push({ ...ST.vals });
      if (H.length > 80) H.shift();
      U = [];
    }
    lt = n;
  };

  const goHistory = (a, b) => {
    if (!a.length) return toast('Nothing to ' + (a === H ? 'undo' : 'redo') + ' yet');
    b.push({ ...ST.vals });
    ST.vals = a.pop();
    buildControls();
    refresh();
    lt = 0;
  };

  const setVal = (k, v) => {
    snap(true);
    ST.vals[k] = v;
    const r = q(`[data-row="${k}"]`);
    if (r) {
      const ctrl = r.querySelector('[data-k]');
      if (ctrl) ctrl.value = v;
      const h = r.querySelector('.st-hex');
      const o = r.querySelector('output');
      if (h) h.value = v;
      if (o) o.textContent = v;
    }
    refresh();
  };

  function surprise() {
    snap(true);
    const sh = [...PAL].sort(() => Math.random() - 0.5);
    let i = 0;
    STUDIO_COMPONENTS[ST.type].f.forEach((f) => {
      if (f.t === 'color') ST.vals[f.k] = sh[i++ % sh.length];
      else if (f.t === 'range' && ['r', 'sd'].includes(f.k)) ST.vals[f.k] = Math.round(f.min + Math.random() * (f.max - f.min) * 0.7);
      else if (f.t === 'select' && ['hov', 'an', 'act'].includes(f.k)) {
        const o = f.o.split(',');
        ST.vals[f.k] = o[(Math.random() * o.length) | 0].split(':')[0];
      }
    });
    const p = CP[ST.type];
    if (p) ST.vals[p[1]] = bestText(ST.vals[p[0]]);
    buildControls();
    refresh();
    toast('Surprise! A fresh little combo ✿');
  }

  function applyTheme(n) {
    const t = TH[n];
    if (!t) return;
    snap(true);
    const ty = ST.type;
    const V = ST.vals;
    STUDIO_COMPONENTS[ty].f.forEach((f) => {
      if (f.t !== 'color') return;
      const k = f.k;
      let c;
      if (['bbg', 'ton', 'act', 'foc', 'col', 'c1'].includes(k)) c = t.acc;
      else if (k === 'bg') c = ty === 'button' ? t.acc : ty === 'tooltip' ? t.ink : t.soft;
      else if (k === 'bd') c = ty === 'button' ? t.acc : t.line;
      else if (['fbd', 'ina', 'track'].includes(k)) c = t.line;
      else if (['fbg', 'c2'].includes(k)) c = t.soft;
      else if (k === 'knob') c = '#ffffff';
      else if (k === 'lc') c = t.ink;
      else if (k === 'fg') c = ty === 'tooltip' ? t.soft : t.ink;
      if (c) V[k] = c;
    });
    const p = CP[ty];
    if (p && (['button', 'form', 'checkbox'].includes(ty) || cr(V[p[0]], V[p[1]]) < 4.5)) V[p[1]] = bestText(V[p[0]]);
    buildControls();
    refresh();
    toast('Theme applied ✿');
  }

  function renderSaved() {
    const a = loadSaved();
    q('#stSaved').innerHTML =
      '<h3 style="margin:0 0 4px">My creations</h3><p class="st-note" style="margin:0 0 12px">Saved in this browser. Press “Save” in the editor to add one.</p>' +
      (a.length
        ? '<div class="st-svg">' +
          a
            .map(
              (c) =>
                `<article class="st-sv" data-id="${esc(c.id)}"><span class="st-ic" aria-hidden="true">${STUDIO_COMPONENTS[c.type] ? STUDIO_COMPONENTS[c.type].ic : '✿'}</span><div><b>${esc(c.name)}</b><small>${STUDIO_COMPONENTS[c.type] ? STUDIO_COMPONENTS[c.type].n : ''} · ${c.tech === 'tailwind' ? 'Tailwind' : 'CSS'}</small></div><div class="st-sva"><button type="button" class="st-tiny-btn" data-st-open>Open</button><button type="button" class="st-tiny-btn" data-st-dup>Duplicate</button><button type="button" class="st-tiny-btn" data-st-ren>Rename</button><button type="button" class="st-tiny-btn" data-st-del aria-label="Delete ${esc(c.name)}">✕</button></div></article>`,
            )
            .join('') +
          '</div>'
        : '<p class="st-note">Nothing here yet. Your first little masterpiece will appear here.</p>');
  }

  const popButton = (b) => {
    const o = b.dataset.t || (b.dataset.t = b.textContent);
    b.textContent = '✓ Copied';
    b.classList.add('st-ok');
    clearTimeout(b._t);
    b._t = setTimeout(() => {
      b.textContent = o;
      b.classList.remove('st-ok');
    }, 1100);
  };

  async function doCopy(txt, okMsg, btn) {
    const ok = await copyToClipboard(txt);
    if (ok) {
      toast(okMsg);
      if (btn) popButton(btn);
    } else {
      toast('Clipboard copy was blocked in this browser.');
    }
  }

  const uploadIcon = (k, file) => {
    if (!file) return;
    if (file.size > 61440) return toast('Over 60 KB. Try a smaller file');
    if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type)) return toast('Use SVG, PNG, JPG or WebP');
    const fr = new FileReader();
    const isSvg = file.type === 'image/svg+xml';
    fr.onload = () => {
      let u = fr.result;
      if (isSvg) {
        const clean = String(u)
          .replace(/<script[\s\S]*?<\/script>/gi, '')
          .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
          .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi, '')
          .replace(/javascript:/gi, '');
        u = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(clean)));
      }
      setVal(k, u);
      const rm = q(`[data-st-rmimg="${k}"]`);
      if (rm) rm.hidden = false;
      toast('Icon added ✿');
    };
    if (isSvg) fr.readAsText(file);
    else fr.readAsDataURL(file);
  };

  const loadEncodedData = (d) => {
    if (!d || !STUDIO_COMPONENTS[d.t]) throw new Error('Invalid Studio payload');
    openStudio(d.t, '', cleanVals(d.t, d.v));
    setTech(d.k === 'tailwind' ? 'tailwind' : 'css');
  };

  // Studio Look theme scoped to #page-studio
  const setStudioLook = (themeKey, save) => {
    const valid = ['', 'pond', 'blossom', 'sky', 'lavender', 'sunset', 'moon'];
    if (!valid.includes(themeKey)) themeKey = '';
    if (themeKey) rootEl.dataset.studioTheme = themeKey;
    else delete rootEl.dataset.studioTheme;
    qq('[data-ui-theme]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.uiTheme === themeKey)));
    if (save) {
      try {
        localStorage.setItem('animora-ui-theme', themeKey);
      } catch {
        // ignore
      }
    }
  };

  try {
    setStudioLook(localStorage.getItem('animora-ui-theme') || '', false);
  } catch {
    setStudioLook('', false);
  }

  // Click delegation on #page-studio
  const onClick = (e) => {
    const themeBtn = e.target.closest('[data-ui-theme]');
    if (themeBtn) {
      setStudioLook(themeBtn.dataset.uiTheme, true);
      return;
    }

    const tplBtn = e.target.closest('[data-studio-tpl]');
    if (tplBtn) {
      const tpl = STUDIO_TEMPLATES.find((x) => x.id === tplBtn.dataset.studioTpl);
      if (tpl) {
        openStudio(tpl.target[0], tpl.target[1]);
        toast(`Loaded ${tpl.name} into the Studio ✎`);
      }
      return;
    }

    const rmBtn = e.target.closest('[data-st-rmimg]');
    if (rmBtn) {
      setVal(rmBtn.dataset.stRmimg, '');
      rmBtn.hidden = true;
      const f = q('#stf-' + rmBtn.dataset.stRmimg);
      if (f) f.value = '';
      return;
    }

    const b = e.target.closest(
      '[data-st-pick],[data-st-tech],[data-st-go],[data-st-change],[data-st-tab],[data-st-copy],[data-st-bg],[data-st-rprev],[data-st-reset],[data-st-preset],[data-st-dev],[data-st-undo],[data-st-redo],[data-st-surprise],[data-st-save],[data-st-share],[data-st-dl],[data-st-fix],[data-st-chip],[data-st-open],[data-st-dup],[data-st-ren],[data-st-del],[data-st-zip],[data-st-json],[data-st-import]',
    );
    if (!b) return;
    const d = b.dataset;

    if (d.stPick) {
      ST.pick = d.stPick;
      q('#stPickName').textContent = STUDIO_COMPONENTS[d.stPick].n;
      qq('.st-card').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
    } else if (d.stTech) {
      setTech(d.stTech);
    } else if ('stGo' in d) {
      openStudio(ST.pick);
    } else if ('stChange' in d) {
      q('#stPickName').textContent = STUDIO_COMPONENTS[ST.pick].n;
      q('#stEditor').hidden = true;
      q('#stPicker').hidden = false;
      qq('.st-card').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.stPick === ST.pick)));
    } else if (d.stTab) {
      ST.tab = d.stTab;
      code();
    } else if (d.stCopy) {
      const g = ST.out;
      const txt = { html: g.html, css: g.css, js: g.js, all: g.all }[d.stCopy];
      doCopy(txt, { html: 'HTML copied!', css: 'CSS copied!', js: 'JavaScript copied!', all: 'Complete component copied!' }[d.stCopy], b);
    } else if (d.stBg) {
      q('#stCanvas').dataset.bg = d.stBg;
      qq('[data-st-bg]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    } else if ('stRprev' in d) {
      preview();
      toast('Preview reset ↻');
    } else if ('stReset' in d) {
      ST.vals = { ...ST.base };
      buildControls();
      refresh();
      toast('Back to the defaults ✿');
    } else if (d.stPreset !== undefined) {
      ST.preset = d.stPreset;
      ST.base = getStudioDefaults(ST.type, ST.preset);
      ST.vals = { ...ST.base };
      buildControls();
      refresh();
    } else if (d.stDev) {
      q('#stCanvas').dataset.dev = d.stDev;
      qq('[data-st-dev]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    } else if ('stUndo' in d) {
      goHistory(H, U);
    } else if ('stRedo' in d) {
      goHistory(U, H);
    } else if ('stSurprise' in d) {
      surprise();
    } else if ('stFix' in d) {
      const p = CP[ST.type];
      setVal(p[1], bestText(ST.vals[p[0]]));
    } else if (d.stChip) {
      setVal(d.stChip, d.c);
    } else if ('stSave' in d) {
      const a = loadSaved();
      a.unshift({
        id: uid(),
        name: STUDIO_COMPONENTS[ST.type].n + ' · ' + new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'short' }),
        type: ST.type,
        tech: ST.tech,
        vals: { ...ST.vals },
      });
      saveList(a);
      renderSaved();
      toast('Saved to My creations ✿');
    } else if ('stShare' in d) {
      const payload = btoa(unescape(encodeURIComponent(JSON.stringify({ t: ST.type, k: ST.tech, v: ST.vals }))));
      doCopy(location.href.split('#')[0] + '#st=' + payload, 'Share link copied ✿', b);
    } else if ('stDl' in d) {
      const g = ST.out;
      const isTw = ST.tech === 'tailwind';
      const n = 'animora-' + ST.type + '.html';
      const doc = `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Animora ${STUDIO_COMPONENTS[ST.type].n}</title>\n${
        isTw ? '<script src="https://cdn.tailwindcss.com"></script>\n' : ''
      }</head>\n<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#fff5dd">\n${g.all}\n</body>\n</html>\n`;
      triggerBlobDownload(new Blob([doc], { type: 'text/html' }), n);
      toast('Downloading ' + n + ' ↓');
    } else if ('stJson' in d) {
      doCopy(JSON.stringify({ t: ST.type, k: ST.tech, v: ST.vals }), 'JSON copied ✿', b);
    } else if ('stImport' in d) {
      const raw = prompt('Paste a Studio share link or JSON');
      if (!raw) return;
      try {
        const x = raw.trim();
        const i = x.indexOf('#st=');
        loadEncodedData(i >= 0 ? JSON.parse(decodeURIComponent(escape(atob(x.slice(i + 4))))) : JSON.parse(x));
        toast('Imported ✿');
      } catch {
        toast('Could not read that. Use a share link or Studio JSON');
      }
    } else if ('stZip' in d) {
      const g = ST.out;
      const isTw = ST.tech === 'tailwind';
      const n = 'animora-' + ST.type;
      const nm = STUDIO_COMPONENTS[ST.type].n;
      const idx = `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Animora ${nm}</title>\n${
        isTw ? '<script src="https://cdn.tailwindcss.com"></script>\n' : ''
      }<link rel="stylesheet" href="style.css">\n</head>\n<body>\n${g.html}\n${g.rawJS ? '<script src="script.js"></script>\n' : ''}</body>\n</html>\n`;
      const files = [
        ['index.html', idx],
        ['style.css', g.css + '\n'],
        [
          'README.md',
          `# Animora ${nm}\n\nOpen index.html in a browser.${isTw ? ' This version needs Tailwind CSS v3.2+; the CDN script is included for quick testing.' : ''}\n`,
        ],
      ];
      if (g.rawJS) files.push(['script.js', g.rawJS + '\n']);
      triggerBlobDownload(buildZipBlob(files), n + '.zip');
      toast('Downloading ' + n + '.zip ↓');
    } else {
      const card = b.closest('[data-id]');
      if (!card) return;
      const id = card.dataset.id;
      const a = loadSaved();
      const idx = a.findIndex((x) => x.id === id);
      if (idx < 0) return;
      const c = a[idx];
      if ('stOpen' in d) {
        if (!STUDIO_COMPONENTS[c.type]) return;
        openStudio(c.type, '', cleanVals(c.type, c.vals));
        setTech(c.tech === 'tailwind' ? 'tailwind' : 'css');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if ('stDup' in d) a.splice(idx + 1, 0, { ...c, id: uid(), name: String(c.name).slice(0, 34) + ' copy' });
      else if ('stRen' in d) {
        const nm = prompt('Rename your creation', c.name);
        if (nm && nm.trim()) c.name = nm.trim().slice(0, 40);
      } else {
        a.splice(idx, 1);
      }
      saveList(a);
      renderSaved();
    }
  };

  const onInput = (e) => {
    const t = e.target;
    if (t.id === 'stZoom') {
      q('#stCanvas').style.zoom = t.value / 100;
      q('#stZoomO').textContent = t.value + '%';
      return;
    }
    if (t.id === 'stBgC') {
      const c = q('#stCanvas');
      c.dataset.bg = 'custom';
      c.style.setProperty('--cbg', t.value);
      qq('[data-st-bg]').forEach((x) => x.setAttribute('aria-pressed', 'false'));
      return;
    }
    const h = t.closest('[data-hex]');
    if (h) {
      let v = h.value.trim();
      if (v[0] !== '#') v = '#' + v;
      if (/^#[0-9a-f]{6}$/i.test(v)) setVal(h.dataset.hex, v.toLowerCase());
      return;
    }
    const el = t.closest('[data-k]');
    if (!el) return;
    snap();
    const f = FD(el.dataset.k);
    const v = el.type === 'checkbox' ? el.checked : el.type === 'range' ? +el.value : el.value;
    ST.vals[f.k] = v;
    const row = el.closest('.st-row');
    const o = row?.querySelector('output');
    if (o) o.textContent = v + (f.u || '');
    if (el.type === 'color') {
      const hx = row?.querySelector('.st-hex');
      if (hx) hx.value = v;
    }
    refresh();
  };

  const onChange = (e) => {
    const t = e.target;
    if (t.id === 'stState') {
      ST.state = t.value;
      preview();
    } else if (t.id === 'stTheme') {
      applyTheme(t.value);
      t.value = '';
    } else {
      const f = t.closest('.st-file');
      if (f) uploadIcon(f.id.slice(4), f.files[0]);
    }
  };

  const onDragOver = (e) => {
    if (e.target.closest('.st-up')) e.preventDefault();
  };

  const onDrop = (e) => {
    const u = e.target.closest('.st-up');
    if (!u) return;
    e.preventDefault();
    uploadIcon(u.dataset.up, e.dataTransfer.files[0]);
  };

  const onKeyDown = (e) => {
    if (!(e.ctrlKey || e.metaKey) || q('#stEditor').hidden || e.target.matches('input[type=text],textarea')) return;
    const k = e.key.toLowerCase();
    if (k === 'z' && !e.shiftKey) {
      e.preventDefault();
      goHistory(H, U);
    } else if (k === 'y' || (k === 'z' && e.shiftKey)) {
      e.preventDefault();
      goHistory(U, H);
    }
  };

  rootEl.addEventListener('click', onClick);
  rootEl.addEventListener('input', onInput);
  rootEl.addEventListener('change', onChange);
  rootEl.addEventListener('dragover', onDragOver);
  rootEl.addEventListener('drop', onDrop);
  document.addEventListener('keydown', onKeyDown);

  renderSaved();

  try {
    const m = /^#st=(.+)$/.exec(location.hash);
    if (m) {
      const d = JSON.parse(decodeURIComponent(escape(atob(m[1]))));
      if (STUDIO_COMPONENTS[d.t]) {
        openStudio(d.t, '', cleanVals(d.t, d.v));
        if (d.k === 'tailwind') setTech('tailwind');
      }
    }
  } catch {
    // ignore invalid share hash
  }

  return {
    openComponent(type, preset, vals) {
      openStudio(type, preset, vals);
    },
    destroy() {
      rootEl.removeEventListener('click', onClick);
      rootEl.removeEventListener('input', onInput);
      rootEl.removeEventListener('change', onChange);
      rootEl.removeEventListener('dragover', onDragOver);
      rootEl.removeEventListener('drop', onDrop);
      document.removeEventListener('keydown', onKeyDown);
    },
  };
}
