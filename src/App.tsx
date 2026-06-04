import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calculator,
  Info,
  ArrowRight,
  RotateCcw,
  ChevronRight,
  History,
  FunctionSquare
} from 'lucide-react';

// Math symbols and components
const Formula = ({ children }: { children: React.ReactNode }) => (
  <code className="font-mono bg-slate-100 px-2 py-1 rounded text-indigo-700 font-semibold">
    {children}
  </code>
);

function formatMathValue(val: number): string {
  if (Number.isNaN(val)) return "NaN";
  if (!Number.isFinite(val)) return "∞ (Terlalu Besar)";
  if (Math.abs(val) > 1e12) {
    return val.toExponential(4);
  }
  if (val % 1 !== 0) {
    return val.toLocaleString('id-ID', { maximumFractionDigits: 4 });
  }
  return val.toLocaleString('id-ID');
}

interface NeobrutalistInputProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  helpText?: string;
}

function NeobrutalistInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  helpText
}: NeobrutalistInputProps) {
  const [tempValue, setTempValue] = React.useState<string>(value.toString());

  React.useEffect(() => {
    setTempValue(value.toString());
  }, [value]);

  const handleInputChange = (valStr: string) => {
    setTempValue(valStr);

    if (valStr === '' || valStr === '-') {
      return;
    }

    const num = Number(valStr);
    if (!isNaN(num)) {
      let constrained = num;
      if (min !== undefined && num < min) constrained = min;
      if (max !== undefined && num > max) constrained = max;
      onChange(constrained);
    }
  };

  const handleBlur = () => {
    let val = Number(tempValue);
    if (isNaN(val)) {
      val = min !== undefined ? min : 0;
    }
    if (min !== undefined && val < min) val = min;
    if (max !== undefined && val > max) val = max;
    setTempValue(val.toString());
    onChange(val);
  };

  const increment = () => {
    const current = Number(tempValue) || 0;
    let next = current + step;
    if (max !== undefined && next > max) next = max;
    setTempValue(next.toString());
    onChange(next);
  };

  const decrement = () => {
    const current = Number(tempValue) || 0;
    let next = current - step;
    if (min !== undefined && next < min) next = min;
    setTempValue(next.toString());
    onChange(next);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-black uppercase tracking-wider text-[#636E72]">{label}</label>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={decrement}
          className="w-14 h-14 bg-[#FF7675] hover:bg-[#ff5d5c] border-2 border-[#2D3436] rounded-xl flex items-center justify-center font-black text-2xl text-white shadow-[2px_2px_0px_0px_#2D3436] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer select-none"
        >
          -
        </button>

        <input
          type="text"
          inputMode="numeric"
          value={tempValue}
          onChange={(e) => handleInputChange(e.target.value)}
          onBlur={handleBlur}
          className="flex-1 h-14 text-center bg-[#F7F9FC] border-2 border-[#2D3436] rounded-xl font-bold text-lg focus:outline-none focus:ring-4 focus:ring-[#55E6C1]/20 transition-all shadow-[inset_2px_2px_0px_0px_rgba(0,0,0,0.05)]"
        />

        <button
          type="button"
          onClick={increment}
          className="w-14 h-14 bg-[#55E6C1] hover:bg-[#3ce0b6] border-2 border-[#2D3436] rounded-xl flex items-center justify-center font-black text-2xl text-[#2D3436] shadow-[2px_2px_0px_0px_#2D3436] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer select-none"
        >
          +
        </button>
      </div>

      {helpText && <p className="text-[10px] text-slate-500 font-bold uppercase">{helpText}</p>}
    </div>
  );
}

export default function App() {
  const [mode, setMode] = useState<'aritmatika' | 'geometri' | 'pangkat'>('aritmatika');
  const [a, setA] = useState<number>(1); // First term (suku pertama)
  const [b, setB] = useState<number>(2); // Common difference (beda)
  const [r, setR] = useState<number>(2); // Ratio (rasio)
  const [p, setP] = useState<number>(2); // Power (pangkat eksponen)
  const [n, setN] = useState<number>(8); // Number of terms (jumlah suku)

  // Calculations
  const results = useMemo(() => {
    let un = 0;
    let sn = 0;
    const sequence: number[] = [];
    const previewCount = Math.min(n, 10);

    if (mode === 'aritmatika') {
      un = a + (n - 1) * b;
      sn = (n / 2) * (2 * a + (n - 1) * b);

      for (let i = 0; i < previewCount; i++) {
        sequence.push(a + i * b);
      }
    } else if (mode === 'geometri') {
      un = a * Math.pow(r, n - 1);
      sn = r === 1 ? n * a : (a * (Math.pow(r, n) - 1)) / (r - 1);

      for (let i = 0; i < previewCount; i++) {
        sequence.push(a * Math.pow(r, i));
      }
    } else if (mode === 'pangkat') {
      un = Math.pow(n, p);

      // Calculate sum
      if (n < 1000) {
        for (let i = 1; i <= n; i++) {
          sn += Math.pow(i, p);
        }
      } else {
        // Fast calculations for standard integers
        if (p === 1) {
          sn = (n * (n + 1)) / 2;
        } else if (p === 2) {
          sn = (n * (n + 1) * (2 * n + 1)) / 6;
        } else if (p === 3) {
          sn = Math.pow((n * (n + 1)) / 2, 2);
        } else {
          for (let i = 1; i <= n; i++) {
            sn += Math.pow(i, p);
          }
        }
      }

      for (let i = 0; i < previewCount; i++) {
        sequence.push(Math.pow(i + 1, p));
      }
    }

    return { un, sn, sequence, isLong: n > 10 };
  }, [mode, a, b, r, p, n]);

  const reset = () => {
    setA(1);
    setB(2);
    setR(2);
    setP(2);
    setN(8);
  };

  const connector = useMemo(() => {
    if (mode === 'aritmatika') {
      return <div className="px-1 text-xs font-black text-[#2D3436]/40 uppercase tracking-tighter">+{b}</div>;
    }
    if (mode === 'geometri') {
      return <div className="px-1 text-xs font-black text-[#2D3436]/40 uppercase tracking-tighter">×{r}</div>;
    }
    return <div className="px-1 text-xs font-black text-[#2D3436]/40 uppercase tracking-tighter">→</div>;
  }, [mode, b, r]);

  return (
    <div className="min-h-screen bg-[#FDFCF0] text-[#2D3436] font-sans selection:bg-[#55E6C1] selection:text-[#2D3436] flex flex-col">
      {/* Navigation Bar */}
      <nav className="h-20 w-full px-4 md:px-12 flex items-center justify-between border-b-4 border-[#2D3436] bg-white sticky top-0 z-50">
        <div className="flex items-center gap-3 font-sans">
          <div className="w-10 h-10 bg-[#FF7675] rounded-xl border-2 border-[#2D3436] flex items-center justify-center font-black text-white text-xl shadow-[2px_2px_0px_0px_#2D3436]">Σ</div>
          <h1 className="text-xl md:text-2xl font-black tracking-tight uppercase">Web<span className="text-[#FF7675]">Deret</span></h1>
        </div>
        <div className="hidden md:flex gap-8">
          <button onClick={reset} className="font-bold text-sm uppercase tracking-widest border-b-2 border-transparent hover:border-[#FF7675] cursor-pointer hover:bg-slate-50 px-3 py-1.5 rounded transition-all">Reset</button>
        </div>
        <button
          onClick={reset}
          className="md:hidden p-2 bg-[#F8EFBA] border-2 border-[#2D3436] rounded-lg shadow-[2px_2px_0px_0px_#2D3436]"
        >
          <RotateCcw size={20} />
        </button>
      </nav>

      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-10 flex flex-col lg:flex-row gap-8">
        {/* Left Section: Input Form */}
        <section className="w-full lg:w-5/12 flex flex-col gap-6">
          <div className="bg-white border-4 border-[#2D3436] rounded-[32px] p-8 shadow-[8px_8px_0px_0px_#2D3436]">

            {/* Tab switchers in Neobrutalist style */}
            <div className="flex border-4 border-[#2D3436] bg-white rounded-2xl overflow-hidden shadow-[4px_4px_0px_0px_#2D3436] mb-6">
              <button
                onClick={() => { setMode('aritmatika'); if (n > 1000) setN(100); }}
                className={`flex-1 py-3 text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer text-center ${mode === 'aritmatika' ? 'bg-[#55E6C1]' : 'bg-white hover:bg-slate-50'
                  }`}
              >
                Aritmatika
              </button>
              <button
                onClick={() => { setMode('geometri'); setN(Math.min(n, 30)); }}
                className={`flex-1 py-3 text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer border-l-4 border-r-4 border-[#2D3436] text-center ${mode === 'geometri' ? 'bg-[#FD79DA]' : 'bg-white hover:bg-slate-50'
                  }`}
              >
                Geometri
              </button>
              <button
                onClick={() => { setMode('pangkat'); if (n > 1000) setN(100); }}
                className={`flex-1 py-3 text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer text-center ${mode === 'pangkat' ? 'bg-[#F8EFBA]' : 'bg-white hover:bg-slate-50'
                  }`}
              >
                Pangkat
              </button>
            </div>

            <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#55E6C1] border-2 border-[#2D3436] flex items-center justify-center text-sm shadow-[1px_1px_0px_0px_#2D3436]">01</span>
              Input Variabel
            </h2>

            <div className="space-y-5">
              {mode !== 'pangkat' && (
                <NeobrutalistInput
                  label="Suku Pertama (a)"
                  value={a}
                  onChange={setA}
                  helpText="Nilai awal barisan"
                />
              )}

              {mode === 'aritmatika' && (
                <NeobrutalistInput
                  label="Beda / Selisih (b)"
                  value={b}
                  onChange={setB}
                  helpText="Selisih penambahan antar suku"
                />
              )}

              {mode === 'geometri' && (
                <NeobrutalistInput
                  label="Rasio / Perkalian (r)"
                  value={r}
                  onChange={setR}
                  helpText="Faktor kelipatan perkalian suku"
                />
              )}

              {mode === 'pangkat' && (
                <NeobrutalistInput
                  label="Pangkat Eksponen (p)"
                  value={p}
                  onChange={setP}
                  min={1}
                  max={3}
                  helpText="Bilangan dipangkatkan (misal: 2 untuk kuadrat, 3 kubik)"
                />
              )}

              <NeobrutalistInput
                label="Jumlah Suku (n)"
                value={n}
                onChange={setN}
                min={1}
                max={mode === 'geometri' ? 30 : 200}
                helpText={mode === 'geometri' ? 'Dibatasi maks. 30 agar angka tidak overflow' : 'Jumlah suku yang dihitung (maks 200)'}
              />
            </div>

            <button
              onClick={() => { }}
              className="w-full mt-8 h-16 bg-[#F8EFBA] border-4 border-[#2D3436] rounded-2xl font-black text-xl shadow-[4px_4px_0px_0px_#2D3436] active:translate-y-1 active:shadow-none transition-all uppercase tracking-widest cursor-pointer"
            >
              Hitung Selesai
            </button>
          </div>

          {/* Formulas Small Card */}
          <div className="bg-[#2D3436] p-6 rounded-[24px] text-white shadow-[4px_4px_0px_0px_#55E6C1] border-2 border-[#2D3436]">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#55E6C1] mb-4">Rumus Digunakan</h3>
            {mode === 'aritmatika' && (
              <div className="space-y-4 font-mono text-sm leading-relaxed">
                <p><span className="text-[#FD79DA]">Un</span> = a + (n - 1)b</p>
                <p><span className="text-[#F8EFBA]">Sn</span> = n / 2 * (a + Un)</p>
              </div>
            )}
            {mode === 'geometri' && (
              <div className="space-y-4 font-mono text-sm leading-relaxed">
                <p><span className="text-[#FD79DA]">Un</span> = a · r<sup>(n-1)</sup></p>
                <p><span className="text-[#F8EFBA]">Sn</span> = a(r<sup>n</sup> - 1) / (r - 1) <span className="text-[10px] opacity-60">({`r ≠ 1`})</span></p>
              </div>
            )}
            {mode === 'pangkat' && (
              <div className="space-y-4 font-mono text-sm leading-relaxed">
                <p><span className="text-[#FD79DA]">Un</span> = n<sup>p</sup></p>
                <p><span className="text-[#F8EFBA]">Sn</span> = 1<sup>p</sup> + 2<sup>p</sup> + ... + n<sup>p</sup></p>
              </div>
            )}
          </div>
        </section>

        {/* Right Section: Results and Logic */}
        <section className="w-full lg:w-7/12 flex flex-col gap-6">
          {/* Result Visualization */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              layout
              className="bg-[#55E6C1] border-4 border-[#2D3436] rounded-[32px] p-8 shadow-[8px_8px_0px_0px_#2D3436]"
            >
              <p className="text-xs font-black uppercase tracking-widest mb-1 opacity-70">Suku ke-{n} (Un)</p>
              <h3 className="text-3xl md:text-5xl font-black break-all">{formatMathValue(results.un)}</h3>
              <p className="mt-4 text-[10px] font-bold leading-tight uppercase tracking-wider opacity-60">
                {mode === 'aritmatika' ? 'Barisan Aritmatika' : mode === 'geometri' ? 'Barisan Geometri' : `Barisan Pangkat ${p}`}
              </p>
            </motion.div>
            <motion.div
              layout
              className="bg-[#FD79DA] border-4 border-[#2D3436] rounded-[32px] p-8 shadow-[8px_8px_0px_0px_#2D3436]"
            >
              <p className="text-xs font-black uppercase tracking-widest mb-1 opacity-70">Jumlah {n} Suku (Sn)</p>
              <h3 className="text-3xl md:text-5xl font-black break-all">{formatMathValue(results.sn)}</h3>
              <p className="mt-4 text-[10px] font-bold leading-tight uppercase tracking-wider opacity-60">
                {mode === 'aritmatika' ? 'Deret Aritmatika' : mode === 'geometri' ? 'Deret Geometri' : 'Deret Pangkat'}
              </p>
            </motion.div>
          </div>

          {/* Sequence Visualization */}
          <div className="bg-white border-4 border-[#2D3436] rounded-[32px] p-8 shadow-[8px_8px_0px_0px_#2D3436] flex-1 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-black mb-6">Visualisasi Barisan & Deret</h2>
              <div className="flex flex-wrap gap-2 items-center">
                {results.sequence.map((val, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && connector}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`min-w-14 px-2 h-14 border-2 border-[#2D3436] rounded-xl flex flex-col items-center justify-center font-bold shadow-[2px_2px_0px_0px_#2D3436] ${idx === 0
                        ? 'bg-[#FF7675] text-white'
                        : idx === results.sequence.length - 1 && !results.isLong
                          ? 'bg-[#55E6C1]'
                          : 'bg-[#F8EFBA]'
                        }`}
                    >
                      <span className="text-xs leading-none font-black">{formatMathValue(val)}</span>
                      <span className="text-[8px] opacity-70 mt-1 font-mono uppercase">
                        {mode === 'pangkat' ? `${idx + 1}ᵖ` : `U${idx + 1}`}
                      </span>
                    </motion.div>
                  </React.Fragment>
                ))}
                {results.isLong && (
                  <>
                    <div className="px-2 text-xs font-black text-[#2D3436]/40 uppercase font-mono">...</div>
                    <div className="min-w-14 px-2 h-14 bg-[#55E6C1] border-2 border-[#2D3436] rounded-xl flex flex-col items-center justify-center font-bold shadow-[2px_2px_0px_0px_#2D3436]">
                      <span className="text-xs leading-none font-black">{formatMathValue(results.un)}</span>
                      <span className="text-[8px] opacity-70 mt-1 font-mono uppercase">
                        {mode === 'pangkat' ? `${n}ᵖ` : `U${n}`}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="mt-8 p-6 bg-[#2D3436] text-white rounded-2xl border-2 border-[#2D3436] shadow-[4px_4px_0px_0px_#FF7675]">
              <p className="font-mono text-sm leading-relaxed whitespace-pre-wrap">
                <span className="text-[#55E6C1] font-bold">//PENYELESAIAN:</span><br />
                {mode === 'aritmatika' && (
                  <>
                    <span className="text-[#FD79DA]">1. Mencari Un (Suku ke-{n}):</span><br />
                    Un = a + (n - 1) * b<br />
                    U<sub>{n}</sub> = {a} + ({n} - 1) * {b}<br />
                    U<sub>{n}</sub> = {a} + ({n - 1}) * {b}<br />
                    U<sub>{n}</sub> = {a} + {(n - 1) * b} = <span className="text-[#55E6C1] font-bold">{formatMathValue(results.un)}</span><br /><br />

                    <span className="text-[#FD79DA]">2. Mencari Sn (Jumlah {n} Suku Pertama):</span><br />
                    Sn = n / 2 * (a + Un)<br />
                    S<sub>{n}</sub> = {n} / 2 * ({a} + {formatMathValue(results.un)})<br />
                    S<sub>{n}</sub> = {n / 2} * ({a + results.un}) = <span className="text-[#55E6C1] font-bold">{formatMathValue(results.sn)}</span>
                  </>
                )}

                {mode === 'geometri' && (
                  <>
                    <span className="text-[#FD79DA]">1. Mencari Un (Suku ke-{n}):</span><br />
                    Un = a * r<sup>(n - 1)</sup><br />
                    U<sub>{n}</sub> = {a} * {r}<sup>({n} - 1)</sup><br />
                    U<sub>{n}</sub> = {a} * {r}<sup>{n - 1}</sup><br />
                    U<sub>{n}</sub> = {a} * {formatMathValue(Math.pow(r, n - 1))} = <span className="text-[#55E6C1] font-bold">{formatMathValue(results.un)}</span><br /><br />

                    <span className="text-[#FD79DA]">2. Mencari Sn (Jumlah {n} Suku Pertama):</span><br />
                    {r === 1 ? (
                      <>
                        Karena r = 1, gunakan Sn = n * a<br />
                        S<sub>{n}</sub> = {n} * {a} = <span className="text-[#55E6C1] font-bold">{formatMathValue(results.sn)}</span>
                      </>
                    ) : (
                      <>
                        Sn = a * (r<sup>n</sup> - 1) / (r - 1)<br />
                        S<sub>{n}</sub> = {a} * ({r}<sup>{n}</sup> - 1) / ({r} - 1)<br />
                        S<sub>{n}</sub> = {a} * ({formatMathValue(Math.pow(r, n))} - 1) / {r - 1}<br />
                        S<sub>{n}</sub> = {a} * {formatMathValue(Math.pow(r, n) - 1)} / {r - 1} = <span className="text-[#55E6C1] font-bold">{formatMathValue(results.sn)}</span>
                      </>
                    )}
                  </>
                )}

                {mode === 'pangkat' && (
                  <>
                    <span className="text-[#FD79DA]">1. Mencari Un (Suku ke-{n}):</span><br />
                    Un = n<sup>p</sup><br />
                    U<sub>{n}</sub> = {n}<sup>{p}</sup> = <span className="text-[#55E6C1] font-bold">{formatMathValue(results.un)}</span><br /><br />

                    <span className="text-[#FD79DA]">2. Mencari Sn (Jumlah {n} Suku Pertama):</span><br />
                    Sn = 1<sup>{p}</sup> + 2<sup>{p}</sup> + 3<sup>{p}</sup> + ... + {n}<sup>{p}</sup><br />
                    {p === 1 ? (
                      <>
                        Rumus Deret Linear (p=1): Sn = n(n + 1) / 2<br />
                        S<sub>{n}</sub> = {n} * ({n} + 1) / 2 = <span className="text-[#55E6C1] font-bold">{formatMathValue(results.sn)}</span>
                      </>
                    ) : p === 2 ? (
                      <>
                        Rumus Deret Kuadrat (p=2): Sn = n(n + 1)(2n + 1) / 6<br />
                        S<sub>{n}</sub> = {n} * ({n} + 1) * ({2 * n} + 1) / 6 = <span className="text-[#55E6C1] font-bold">{formatMathValue(results.sn)}</span>
                      </>
                    ) : p === 3 ? (
                      <>
                        Rumus Deret Kubik (p=3): Sn = [n(n + 1) / 2]<sup>2</sup><br />
                        S<sub>{n}</sub> = [{n} * ({n} + 1) / 2]<sup>2</sup> = <span className="text-[#55E6C1] font-bold">{formatMathValue(results.sn)}</span>
                      </>
                    ) : (
                      <>
                        Sum of powers up to N terms calculated dynamically:<br />
                        S<sub>{n}</sub> = {results.sequence.map((x, i) => `${i + 1}<sup>${p}</sup>`).slice(0, 4).join(' + ')}{n > 4 ? ` + ... + ${n}<sup>${p}</sup>` : ''}<br />
                        S<sub>{n}</sub> = {results.sequence.slice(0, 4).map(formatMathValue).join(' + ')}{n > 4 ? ' + ...' : ''} = <span className="text-[#55E6C1] font-bold">{formatMathValue(results.sn)}</span>
                      </>
                    )}
                  </>
                )}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Bar */}
      <footer className="h-16 w-full px-4 md:px-12 bg-white border-t-4 border-[#2D3436] flex items-center justify-between mt-auto">
        <p className="text-[10px] md:text-xs font-black uppercase tracking-widest text-[#636E72]">© DERET</p>
        <div className="flex gap-4">
          <div className="h-4 w-4 rounded-full bg-[#55E6C1] border border-[#2D3436] shadow-[1px_1px_0px_0px_#2D3436]"></div>
          <div className="h-4 w-4 rounded-full bg-[#FD79DA] border border-[#2D3436] shadow-[1px_1px_0px_0px_#2D3436]"></div>
          <div className="h-4 w-4 rounded-full bg-[#F8EFBA] border border-[#2D3436] shadow-[1px_1px_0px_0px_#2D3436]"></div>
        </div>
      </footer>
    </div>
  );
}
