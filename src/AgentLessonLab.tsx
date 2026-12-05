import { useState } from "react";

const cases = [
  { energy: 49, expected: false },
  { energy: 50, expected: true },
  { energy: 51, expected: true },
];
const label = (value: boolean) => value ? "Тръгва" : "Чака";
const button = "rounded-xl border-2 border-current px-4 py-2.5 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

export function AgentLessonLab() {
  const [prediction, setPrediction] = useState<boolean | null>(null);
  const [fixed, setFixed] = useState(false);
  const [ran, setRan] = useState(false);
  const [quiz, setQuiz] = useState<string | null>(null);
  const operator = fixed ? ">=" : ">";
  const results = cases.map(test => {
    const actual = fixed ? test.energy >= 50 : test.energy > 50;
    return { ...test, actual, pass: actual === test.expected };
  });
  const passed = results.filter(row => row.pass).length;
  function reset() {
    setPrediction(null);
    setFixed(false);
    setRan(false);
    setQuiz(null);
  }

  return (
    <section aria-labelledby="robot-lab-title" className="mt-8 min-w-0 rounded-3xl border border-violet-300 bg-violet-50 p-4 text-slate-950 sm:p-8">
      <p className="text-sm font-bold uppercase tracking-widest text-violet-800">Роболаб · 12 минути</p>
      <h2 id="robot-lab-title" className="mt-2 text-3xl font-bold leading-tight">Мисия: тръгни, роботе!</h2>
      <p className="mt-3">Роботът трябва да тръгва, когато батерията му е <strong>поне 50%</strong>. ИИ агентът предложи код. Ти решаваш дали работи.</p>
      <p className="mt-2 text-sm text-slate-700">Това е симулация. Няма истински ИИ, регистрация или изпращане на данни.</p>

      <div className="mt-6 rounded-2xl bg-slate-950 p-4 text-violet-100">
        <p className="mb-1 text-sm font-bold">Кодът на агента</p>
        <pre className="overflow-x-auto text-sm"><code>{`function canStart(energy) {
  return energy ${operator} 50;
}`}</code></pre>
      </div>
      <p className="mt-3 text-sm text-slate-700"><code>&gt;</code> означава „повече от“, а <code>&gt;=</code> означава „поне“.</p>

      <fieldset className="mt-6">
        <legend className="font-bold">1. Предвиди: според първия код какво става точно на 50%?</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {[true, false].map(choice => <button key={String(choice)} type="button" aria-pressed={prediction === choice} onClick={() => setPrediction(choice)} className={`${button} ${prediction === choice ? "bg-violet-800 text-white" : "bg-white text-violet-800"}`}>{label(choice)}</button>)}
        </div>
      </fieldset>
      <div className="mt-6">
        <p className="font-bold">2. Пусни тестовете за 49%, 50% и 51%.</p>
        <button type="button" disabled={prediction === null} onClick={() => setRan(true)} className={`${button} mt-2 bg-violet-800 text-white disabled:opacity-50`}>Пусни тестовете</button>
        <div aria-live="polite">
          {ran && <>
            <p className="mt-3 font-bold">{passed} от 3 теста минаха.</p>
            {!fixed && <p className="mt-1">{prediction === false ? "Позна!" : "Изненадата е на 50%."} Кодът кара робота да чака точно на 50%, а условието иска да тръгне.</p>}
            <ul className="mt-3 grid gap-2 sm:grid-cols-3">
              {results.map(row => <li key={row.energy} className="rounded-xl border border-violet-200 bg-white p-3 text-sm">
                <strong>{row.energy}% · {row.pass ? "Мина" : "Не мина"}</strong><br />
                Очаквано: {label(row.expected)}<br />
                Получено: {label(row.actual)}
              </li>)}
            </ul>
          </>}
        </div>
      </div>
      {(ran || fixed) && <div className="mt-6">
        <p className="font-bold">3. Поправи условието и докажи, че работи.</p>
        {!fixed ? <button type="button" onClick={() => { setFixed(true); setRan(false); }} className={`${button} mt-2 bg-white text-violet-800`}>Смени &gt; с &gt;=</button>
          : <p role="status" className="mt-2">{ran ? "Поправката мина и трите проверки." : "Кодът е сменен. Пусни тестовете пак, за да провериш поправката."}</p>}
      </div>}
      {fixed && ran && <fieldset className="mt-6">
        <legend className="font-bold">4. Кое ни убеди, че поправката работи за тези случаи?</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          <button type="button" aria-pressed={quiz === "claim"} onClick={() => setQuiz("claim")} className={`${button} bg-white text-violet-800`}>Агентът каза, че е готов</button>
          <button type="button" aria-pressed={quiz === "tests"} onClick={() => setQuiz("tests")} className={`${button} bg-white text-violet-800`}>Сравнихме резултатите с условието</button>
        </div>
        <p aria-live="polite" className="mt-3">{quiz === "tests" ? "Точно така! Следваща мисия: какви три теста ще избереш, ако границата стане 70%?" : quiz === "claim" ? "Помисли пак: агентът предложи и първия код. Как открихме грешката му?" : ""}</p>
      </fieldset>}
      <button type="button" onClick={reset} className="mt-6 rounded-lg px-2 py-2 text-sm font-bold text-violet-800 underline focus-visible:outline">Започни отначало</button>
    </section>
  );
}
