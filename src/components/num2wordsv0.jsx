import { useState } from "react";

// ── English ──────────────────────────────────────────────────────────────────
const ONES_EN = [
  'zero','one','two','three','four','five','six','seven','eight','nine',
  'ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen',
  'seventeen','eighteen','nineteen'
];
const TENS_EN = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];

function toEnglish(n) {
  if (n === 0) return 'zero';
  if (n < 20) return ONES_EN[n];
  if (n < 100) {
    const r = n % 10;
    return TENS_EN[Math.floor(n/10)] + (r ? '-' + ONES_EN[r] : '');
  }
  if (n < 1000) {
    const r = n % 100;
    return ONES_EN[Math.floor(n/100)] + ' hundred' + (r ? ' ' + toEnglish(r) : '');
  }
  if (n < 1_000_000) {
    const r = n % 1000;
    return toEnglish(Math.floor(n/1000)) + ' thousand' + (r ? ' ' + toEnglish(r) : '');
  }
  if (n < 1_000_000_000) {
    const r = n % 1_000_000;
    return toEnglish(Math.floor(n/1_000_000)) + ' million' + (r ? ' ' + toEnglish(r) : '');
  }
  return n.toString();
}

// ── French ───────────────────────────────────────────────────────────────────
const ONES_FR = [
  '','un','deux','trois','quatre','cinq','six','sept','huit','neuf',
  'dix','onze','douze','treize','quatorze','quinze','seize',
  'dix-sept','dix-huit','dix-neuf'
];
const TENS_FR = ['','','vingt','trente','quarante','cinquante','soixante'];

function toFrench(n) {
  if (n === 0) return 'zéro';
  if (n < 20) return ONES_FR[n];
  if (n < 70) {
    const t = Math.floor(n/10), r = n%10;
    const tens = TENS_FR[t];
    if (r === 0) return tens;
    if (r === 1) return tens + ' et un';
    return tens + '-' + ONES_FR[r];
  }
  if (n < 80) {
    const sub = n - 60;
    if (sub === 11) return 'soixante et onze';
    return 'soixante-' + ONES_FR[sub];
  }
  if (n < 100) {
    const r = n - 80;
    if (r === 0) return 'quatre-vingts';
    return 'quatre-vingt-' + ONES_FR[r];
  }
  if (n < 1000) {
    const h = Math.floor(n/100), r = n%100;
    let w = h === 1 ? 'cent' : ONES_FR[h] + ' cent';
    if (r === 0 && h > 1) w += 's';
    if (r > 0) w += ' ' + toFrench(r);
    return w;
  }
  if (n < 1_000_000) {
    const t = Math.floor(n/1000), r = n%1000;
    let w = t === 1 ? 'mille' : toFrench(t) + ' mille';
    if (r > 0) w += ' ' + toFrench(r);
    return w;
  }
  if (n < 1_000_000_000) {
    const m = Math.floor(n/1_000_000), r = n%1_000_000;
    let w = toFrench(m) + (m === 1 ? ' million' : ' millions');
    if (r > 0) w += ' ' + toFrench(r);
    return w;
  }
  return n.toString();
}

// ── Arabic ───────────────────────────────────────────────────────────────────
const ONES_AR = [
  '','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة',
  'عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر',
  'سبعة عشر','ثمانية عشر','تسعة عشر'
];
const TENS_AR = ['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];

function toArabic(n) {
  if (n === 0) return 'صفر';
  if (n < 20) return ONES_AR[n];
  if (n < 100) {
    const t = Math.floor(n/10), r = n%10;
    if (r === 0) return TENS_AR[t];
    return ONES_AR[r] + ' و' + TENS_AR[t];
  }
  if (n < 1000) {
    const h = Math.floor(n/100), r = n%100;
    const hw = h === 1 ? 'مئة' : h === 2 ? 'مئتان' : ONES_AR[h] + 'مئة';
    if (r === 0) return hw;
    return hw + ' و' + toArabic(r);
  }
  if (n < 1_000_000) {
    const t = Math.floor(n/1000), r = n%1000;
    let tw;
    if (t === 1) tw = 'ألف';
    else if (t === 2) tw = 'ألفان';
    else if (t <= 10) tw = ONES_AR[t] + ' آلاف';
    else tw = toArabic(t) + ' ألف';
    if (r === 0) return tw;
    return tw + ' و' + toArabic(r);
  }
  if (n < 1_000_000_000) {
    const m = Math.floor(n/1_000_000), r = n%1_000_000;
    let mw;
    if (m === 1) mw = 'مليون';
    else if (m === 2) mw = 'مليونان';
    else mw = toArabic(m) + ' ملايين';
    if (r === 0) return mw;
    return mw + ' و' + toArabic(r);
  }
  return n.toString();
}

// ── Currency formatters ───────────────────────────────────────────────────────
function currencyEN(dinars, centimes) {
  const parts = [];
  if (dinars > 0 || centimes === 0)
    parts.push(toEnglish(dinars) + (dinars === 1 ? ' Algerian dinar' : ' Algerian dinars'));
  if (centimes > 0)
    parts.push(toEnglish(centimes) + (centimes === 1 ? ' centime' : ' centimes'));
  return parts.join(' and ');
}

function currencyFR(dinars, centimes) {
  const parts = [];
  if (dinars > 0 || centimes === 0)
    parts.push(toFrench(dinars) + (dinars === 1 ? ' dinar algérien' : ' dinars algériens'));
  if (centimes > 0)
    parts.push(toFrench(centimes) + (centimes === 1 ? ' centime' : ' centimes'));
  return parts.join(' et ');
}

function currencyAR(dinars, centimes) {
  const parts = [];
  if (dinars > 0 || centimes === 0)
    parts.push(toArabic(dinars) + ' دينار جزائري');
  if (centimes > 0)
    parts.push(toArabic(centimes) + ' سنتيم');
  return parts.join(' و');
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function parseCurrency(raw) {
  // accepts "1250", "1250.5", "1250.50"
  const match = raw.match(/^(\d+)(?:\.(\d{1,2}))?$/);
  if (!match) return null;
  const dinars = parseInt(match[1], 10);
  const centStr = match[2] ? match[2].padEnd(2, '0') : '00';
  const centimes = parseInt(centStr, 10);
  if (dinars > 999_999_999) return null;
  return { dinars, centimes };
}

// ── Component ─────────────────────────────────────────────────────────────────
function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <button
      onClick={copy}
      style={{
        background: 'transparent', border: 'none', cursor: 'pointer',
        color: copied ? '#2AFFA4' : '#555',
        fontSize: '13px', padding: '2px 6px', borderRadius: '4px',
        transition: 'color 0.2s', fontFamily: 'monospace',
      }}
    >
      {copied ? '✓ copied' : 'copy'}
    </button>
  );
}

const MODE_NUM = 'number';
const MODE_CUR = 'currency';

export default function Num2Words() {
  const [raw, setRaw] = useState('');
  const [mode, setMode] = useState(MODE_NUM);

  const trimmed = raw.trim();

  // ── Parse based on mode ──
  let valid = false;
  let num = null;
  let currency = null;
  let tooLarge = false;
  let formatted = null;

  if (mode === MODE_NUM) {
    const n = parseInt(trimmed, 10);
    if (trimmed !== '' && !isNaN(n) && n >= 0 && n <= 999_999_999 && String(n) === trimmed) {
      valid = true; num = n;
      formatted = n.toLocaleString('en');
    }
    if (trimmed !== '' && !isNaN(n) && n > 999_999_999) tooLarge = true;
  } else {
    if (trimmed !== '') {
      const parsed = parseCurrency(trimmed);
      if (parsed) {
        valid = true;
        currency = parsed;
        const total = (parsed.dinars + parsed.centimes / 100).toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        formatted = `DZD ${total}`;
      } else if (/^\d+$/.test(trimmed) && parseInt(trimmed) > 999_999_999) {
        tooLarge = true;
      }
    }
  }

  // ── Results ──
  const results = valid ? [
    {
      code: 'EN', label: 'English', flag: '🇬🇧', accent: '#4A9EFF', rtl: false,
      text: mode === MODE_NUM ? toEnglish(num) : currencyEN(currency.dinars, currency.centimes),
    },
    {
      code: 'FR', label: 'Français', flag: '🇫🇷', accent: '#FF4A6E', rtl: false,
      text: mode === MODE_NUM ? toFrench(num) : currencyFR(currency.dinars, currency.centimes),
    },
    {
      code: 'AR', label: 'العربية', flag: '🇩🇿', accent: '#2AFFA4', rtl: true,
      text: mode === MODE_NUM ? toArabic(num) : currencyAR(currency.dinars, currency.centimes),
    },
  ] : null;

  const quickNums  = [12, 1000, 999999];
  const quickCurs  = ['1250.50', '5000', '999999.99'];

  const s = {
    page: {
      minHeight: '100vh', background: '#0C0C14',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '32px 20px', fontFamily: "'Segoe UI', system-ui, sans-serif",
    },
    wrap: { width: '100%', maxWidth: '520px' },
    eyebrow: { fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', color: '#444', marginBottom: '8px', fontFamily: 'monospace' },
    h1: { margin: 0, fontSize: '26px', fontWeight: 600, color: '#E8E8F2', letterSpacing: '-0.5px' },
    sub: { margin: '6px 0 0', color: '#444', fontSize: '13px' },
  };

  return (
    <div style={s.page}>
      <div style={s.wrap}>

        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <div style={s.eyebrow}>UTILITY</div>
          <h1 style={s.h1}>Numbers → Words</h1>
          <p style={s.sub}>EN · FR · AR &nbsp;·&nbsp; up to 999,999,999</p>
        </div>

        {/* Mode toggle */}
        <div style={{
          display: 'inline-flex', background: '#14141E', borderRadius: '8px',
          border: '1px solid #1E1E2E', padding: '3px', marginBottom: '14px', gap: '3px',
        }}>
          {[
            { id: MODE_NUM, label: '# Number' },
            { id: MODE_CUR, label: '💰 Currency' },
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => { setMode(id); setRaw(''); }}
              style={{
                background: mode === id ? '#22223A' : 'transparent',
                border: mode === id ? '1px solid #3A3A5A' : '1px solid transparent',
                borderRadius: '6px',
                color: mode === id ? '#E8E8F2' : '#555',
                fontSize: '12px',
                fontFamily: 'monospace',
                padding: '6px 14px',
                cursor: 'pointer',
                transition: 'all 0.15s',
                letterSpacing: '0.5px',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Input */}
        <div style={{ position: 'relative', marginBottom: '6px' }}>
          <input
            type="text"
            inputMode={mode === MODE_CUR ? 'decimal' : 'numeric'}
            value={raw}
            onChange={e => {
              const v = e.target.value;
              if (mode === MODE_NUM) setRaw(v.replace(/[^0-9]/g, ''));
              else setRaw(v.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'));
            }}
            placeholder={mode === MODE_NUM ? '12' : '1250.50'}
            style={{
              width: '100%', boxSizing: 'border-box',
              background: '#14141E',
              border: `1.5px solid ${valid ? '#2A2A40' : raw && !valid && !tooLarge ? '#FF4A6E44' : '#1E1E2E'}`,
              borderRadius: '10px', color: '#E8E8F2',
              fontSize: '32px', fontFamily: 'monospace', fontWeight: 600,
              padding: '16px 20px', outline: 'none', letterSpacing: '2px',
              transition: 'border-color 0.2s',
            }}
            onFocus={e => e.target.style.borderColor = '#3A3A5A'}
            onBlur={e => e.target.style.borderColor = valid ? '#2A2A40' : raw && !valid ? '#FF4A6E44' : '#1E1E2E'}
          />
          {formatted && (
            <span style={{
              position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
              color: '#333', fontSize: '12px', fontFamily: 'monospace', pointerEvents: 'none',
            }}>
              {formatted}
            </span>
          )}
        </div>

        {/* Hint */}
        {mode === MODE_CUR && !raw && (
          <p style={{ color: '#444', fontSize: '12px', margin: '4px 0 0', fontFamily: 'monospace' }}>
            dinars.centimes &nbsp;→&nbsp; e.g. 1250.75
          </p>
        )}

        {/* Error */}
        {tooLarge && (
          <p style={{ color: '#FF4A6E', fontSize: '12px', margin: '6px 0 0', fontFamily: 'monospace' }}>
            Max 999,999,999
          </p>
        )}

        {/* Results */}
        {results && (
          <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {results.map(({ code, label, flag, accent, rtl, text }) => (
              <div
                key={code}
                style={{
                  background: '#12121C', borderRadius: '10px',
                  border: '1px solid #1E1E2E', borderLeft: `3px solid ${accent}`,
                  padding: '14px 16px', overflow: 'hidden',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11px', fontFamily: 'monospace', letterSpacing: '2px', color: accent, fontWeight: 600 }}>
                    {flag} {code}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '11px', color: '#333' }}>{label}</span>
                    <CopyButton text={text} />
                  </div>
                </div>
                <p
                  dir={rtl ? 'rtl' : 'ltr'}
                  style={{
                    margin: 0, color: '#D8D8EC',
                    fontSize: rtl ? '20px' : '17px', lineHeight: 1.5,
                    fontFamily: rtl ? 'serif' : 'inherit',
                    textAlign: rtl ? 'right' : 'left',
                    wordBreak: 'break-word',
                  }}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Quick examples */}
        {!raw && (
          <div style={{ marginTop: '28px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
            {(mode === MODE_NUM ? quickNums : quickCurs).map(n => (
              <button
                key={n}
                onClick={() => setRaw(String(n))}
                style={{
                  background: '#14141E', border: '1px solid #1E1E2E', borderRadius: '8px',
                  color: '#444', fontSize: '13px', fontFamily: 'monospace',
                  padding: '8px', cursor: 'pointer', transition: 'color 0.2s, border-color 0.2s',
                }}
                onMouseEnter={e => { e.target.style.color='#888'; e.target.style.borderColor='#333'; }}
                onMouseLeave={e => { e.target.style.color='#444'; e.target.style.borderColor='#1E1E2E'; }}
              >
                {n}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
