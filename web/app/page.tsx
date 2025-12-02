import { BlockMath, InlineMath } from "react-katex";
import AnnulusDiagram from "@/components/AnnulusDiagram";
import MethodCard from "@/components/MethodCard";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-sand-50">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60 blur-3xl">
        <div className="absolute -left-20 top-32 h-72 w-72 rounded-full bg-teal-200 mix-blend-multiply" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-amber-200 mix-blend-multiply" />
        <div className="absolute bottom-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-ink-200 mix-blend-multiply" />
      </div>

      <section className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 sm:px-10 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <span className="inline-flex items-center gap-3 rounded-full bg-ink-100 px-4 py-1 text-sm tracking-[0.3em] text-ink-600">
              PART VIII — COMPLEX ANALYSIS LAB
            </span>
            <h1 className="font-display text-4xl leading-tight text-ink-800 sm:text-5xl lg:text-6xl">
              Laurent Series Insight: Convergence Geometry &amp; Residue Power
            </h1>
            <p className="max-w-2xl text-lg text-ink-700 sm:text-xl">
              Decode the guiding intuition behind Laurent expansions: how
              geometric series anchor convergence, how annuli emerge from
              singularity placement, and why residues effortlessly capture
              contour integrals. Every definition is grounded, every claim is
              justified, and every conclusion is bulletproof.
            </p>
            <div className="rounded-3xl border border-ink-100 bg-white/85 p-8 shadow-[0_30px_60px_-40px_rgba(31,44,179,0.4)] backdrop-blur">
              <p className="font-display text-xl text-ink-700">Problem canvas</p>
              <div className="mt-4 space-y-4 text-ink-800">
                <p>
                  Study the Laurent series
                  <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-base text-teal-700 shadow-sm sm:ml-2 sm:inline">
                    Part VIII
                  </span>
                </p>
                <BlockMath math={`\\sum_{n=1}^{\\infty} \\frac{1}{z^{n}} + \\sum_{n=0}^{\\infty} \\frac{z^{n}}{5^{n}}`} />
                <ol className="list-inside list-decimal space-y-1 text-base text-ink-700">
                  <li>
                    Determine the largest annulus{" "}
                    <InlineMath math={`D = \\{z \\in \\mathbb{C} : r < |z| < R\\}`} />{" "}
                    where the series converges.
                  </li>
                  <li>
                    Let <InlineMath math={`f(z)`} /> be the sum on that annulus.
                    Evaluate{" "}
                    <InlineMath
                      math={`\\displaystyle \\int_{|z| = 2} \\bigl(f(z)\\bigr)^{2} \\, \\mathrm{d}z`}
                    />
                    .
                  </li>
                </ol>
              </div>
            </div>
          </div>
          <div className="relative flex flex-col gap-6 rounded-3xl border border-teal-100 bg-white/90 p-8 shadow-[0_30px_60px_-45px_rgba(34,115,102,0.45)] backdrop-blur">
            <h2 className="font-display text-2xl text-teal-600">
              First-principles road map
            </h2>
            <ul className="space-y-4 text-base leading-relaxed text-ink-700">
              <li>
                <strong className="text-ink-800">Laurent DNA.</strong> Each term
                is either a negative power (principal part) or a non-negative
                power (analytic tail). Convergence is dictated by the
                singularities closest to the expansion center.
              </li>
              <li>
                <strong className="text-ink-800">Geometric anchors.</strong>{" "}
                Identify the radii of each component geometric series; the
                intersection is the annulus.
              </li>
              <li>
                <strong className="text-ink-800">Contour mastery.</strong>{" "}
                Squaring the sum introduces higher-order poles. Residues turn the
                integral into a one-line evaluation.
              </li>
            </ul>
            <AnnulusDiagram className="mx-auto w-full max-w-xs" />
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl space-y-12 px-6 pb-24 sm:px-10 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8 rounded-3xl border border-sand-200 bg-white/95 p-10 shadow-[0_25px_60px_-45px_rgba(169,121,69,0.45)] backdrop-blur">
            <h2 className="font-display text-3xl text-ink-700">
              Key definitions — zero ambiguity
            </h2>
            <div className="space-y-6 text-lg leading-relaxed text-ink-800">
              <div className="rounded-2xl border border-ink-100 bg-ink-50/60 p-6">
                <h3 className="font-display text-xl text-ink-700">
                  Laurent series
                </h3>
                <p>
                  An expression of the form{" "}
                  <InlineMath math={`\\sum_{n=-\\infty}^{\\infty} a_n (z - z_0)^n`} />,
                  blending negative and non-negative powers. It converges on an
                  annulus where the inner radius prevents the principal part from
                  diverging and the outer radius controls the analytic tail.
                </p>
              </div>
              <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-6">
                <h3 className="font-display text-xl text-teal-700">
                  Radius language
                </h3>
                <p>
                  A geometric series <InlineMath math={`\\sum_{n=0}^{\\infty} c r^n`} />{" "}
                  converges iff <InlineMath math={`|r| < 1`} />. For negative
                  powers we require <InlineMath math={`|1/z| < 1`} />, equivalently{" "}
                  <InlineMath math={`|z| > 1`} />. These conditions are our
                  convergence fences.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-6">
                <h3 className="font-display text-xl text-amber-700">
                  Residue of order two
                </h3>
                <p>
                  If <InlineMath math={`g(z)`} /> has a pole of second order at{" "}
                  <InlineMath math={`z = a`} />, then{" "}
                  <InlineMath
                    math={`\\operatorname{Res}_{z=a} g(z) = \\lim_{z \\to a} \\frac{\\mathrm{d}}{\\mathrm{d}z}\\Bigl[(z-a)^2 g(z)\\Bigr].`}
                  />{" "}
                  A smarter route is reading off the coefficient of{" "}
                  <InlineMath math={`(z-a)^{-1}`} /> from the local Laurent
                  expansion.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 rounded-3xl border border-ink-100 bg-gradient-to-br from-white via-sand-50 to-amber-50 p-8 shadow-[0_20px_60px_-45px_rgba(31,38,179,0.35)]">
            <h3 className="font-display text-2xl text-ink-700">
              Mental model snapshot
            </h3>
            <ul className="space-y-5 text-base text-ink-700">
              <li>
                <strong className="text-ink-800">Outer barrier ⟶</strong>{" "}
                positive-power series halts at the nearest external singularity,
                <InlineMath math={`z=5`} />.
              </li>
              <li>
                <strong className="text-ink-800">Inner barrier ⟶</strong>{" "}
                negative-power series halts at the nearest interior singularity,
                <InlineMath math={`z=1`} />.
              </li>
              <li>
                <strong className="text-ink-800">Sum first, square later.</strong>{" "}
                Rational simplification exposes pole orders cleanly for residue
                extraction.
              </li>
            </ul>
            <div className="rounded-2xl border border-amber-200 bg-white/80 p-6 text-base text-ink-700 shadow-inner">
              <p>
                <strong className="text-amber-700">Big lesson:</strong> Laurent
                problems are geometry in disguise. Map the singularities and the
                analytics follow.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl space-y-12 px-6 pb-24 sm:px-10 lg:px-12">
        <h2 className="font-display text-3xl text-ink-700">
          Determining the annulus — two complementary routes
        </h2>
        <div className="grid gap-8 lg:grid-cols-2">
          <MethodCard
            title="Geometric-series intersection"
            badge="Method A"
            color="teal"
          >
            <p>
              Break the series into two geometric series centered at the origin.
              Evaluate each convergence region separately, then intersect.
            </p>
            <div className="rounded-2xl border border-teal-200 bg-white/70 p-5 shadow-inner">
              <BlockMath math={`\\sum_{n=1}^{\\infty} \\frac{1}{z^{n}} = \\frac{1/z}{1 - 1/z} = \\frac{1}{z-1}, \\quad |z| > 1.`} />
              <BlockMath math={`\\sum_{n=0}^{\\infty} \\frac{z^{n}}{5^{n}} = \\frac{1}{1 - z/5} = \\frac{5}{5 - z}, \\quad |z| < 5.`} />
            </div>
            <p>
              Both requirements must hold simultaneously. Hence{" "}
              <InlineMath math={`1 < |z| < 5`} /> is the largest annulus,
              bounded sharply by the poles at <InlineMath math={`z=1`} /> and{" "}
              <InlineMath math={`z=5`} />.
            </p>
          </MethodCard>
          <MethodCard title="Ratio-test stress test" badge="Method B" color="ink">
            <p>
              Reconfirm the result algebraically. The ratio test puts the growth
              of successive terms under a microscope.
            </p>
            <div className="space-y-4 rounded-2xl border border-ink-200 bg-white/70 p-5 shadow-inner">
              <p>
                For the positive powers,
                <InlineMath
                  math={`\\lim_{n\\to\\infty} \\left| \\frac{z^{n+1}/5^{n+1}}{z^{n}/5^{n}} \\right| = \\left| \\frac{z}{5} \\right| < 1 \\; \\Rightarrow \\; |z| < 5.`}
                />
              </p>
              <p>
                For the negative powers (write{" "}
                <InlineMath math={`a_n = z^{-n}`} />),
                <InlineMath
                  math={`\\lim_{n\\to\\infty} \\left| \\frac{a_{n+1}}{a_n} \\right| = \\frac{1}{|z|} < 1 \\; \\Rightarrow \\; |z| > 1.`}
                />
              </p>
            </div>
            <p>
              The ratio test confirms the same annulus and emphasizes how inner
              and outer radii derive from reciprocal growth behaviors.
            </p>
          </MethodCard>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl space-y-12 px-6 pb-24 sm:px-10 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 rounded-3xl border border-ink-100 bg-white/90 p-10 shadow-[0_30px_60px_-45px_rgba(31,38,179,0.35)] backdrop-blur">
            <h2 className="font-display text-3xl text-ink-700">
              Summing before squaring — algebraic refinement
            </h2>
            <p className="text-lg leading-relaxed text-ink-700">
              Add the two geometric sums to obtain a closed form of{" "}
              <InlineMath math={`f(z)`} /> on the annulus.
            </p>
            <div className="rounded-2xl border border-ink-200 bg-ink-50/70 p-6 text-lg text-ink-800 shadow-inner">
              <BlockMath math={`f(z) = \\frac{1}{z-1} + \\frac{5}{5 - z}.`} />
              <p className="mt-4">
                The function has simple poles at{" "}
                <InlineMath math={`z = 1`} /> and <InlineMath math={`z = 5`} />,
                with only <InlineMath math={`z = 1`} /> lying inside{" "}
                <InlineMath math={`|z| = 2`} />.
              </p>
            </div>
            <p className="text-lg text-ink-700">
              Squaring this rational function clarifies the principal part at{" "}
              <InlineMath math={`z=1`} />, the key ingredient for the residue of{" "}
              <InlineMath math={`(f(z))^{2}`} />.
            </p>
          </div>

          <div className="flex flex-col gap-6 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-sand-100 p-8 shadow-[0_20px_60px_-45px_rgba(240,135,20,0.35)]">
            <h3 className="font-display text-2xl text-amber-700">
              Principal-part extraction (no derivatives required)
            </h3>
            <div className="space-y-4 text-base text-ink-700">
              <p>
                Near <InlineMath math={`z = 1`} />, write{" "}
                <InlineMath math={`f(z) = \\frac{1}{z-1} + a(z)`} /> with{" "}
                <InlineMath math={`a(z) = \\frac{5}{5-z}`} /> analytic.
              </p>
              <p>
                Expand <InlineMath math={`a(z)`} /> as a power series in{" "}
                <InlineMath math={`(z-1)`} />:
              </p>
              <BlockMath math={`a(z) = \\frac{5}{4 - (z-1)} = \\frac{5}{4} + \\frac{5}{16}(z-1) + \\cdots`} />
              <p>
                Then
              </p>
              <BlockMath
                math={`(f(z))^{2} = \\frac{1}{(z-1)^{2}} + \\frac{2 a(1)}{z-1} + \\text{analytic terms} = \\frac{1}{(z-1)^{2}} + \\frac{5/2}{z-1} + \\cdots`}
              />
              <p>
                so <InlineMath math={`\\operatorname{Res}_{z=1} (f(z))^{2} = 5/2`} />.
              </p>
            </div>
            <p className="rounded-2xl border border-amber-300 bg-white/70 p-5 text-base text-ink-700 shadow-inner">
              This method is cleaner than differentiating. The coefficient of{" "}
              <InlineMath math={`(z-1)^{-1}`} /> is visible once we isolate the
              principal part.
            </p>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl space-y-10 px-6 pb-24 sm:px-10 lg:px-12">
        <h2 className="font-display text-3xl text-ink-700">
          Evaluating the contour integral — choose your weapon
        </h2>
        <div className="grid gap-8 lg:grid-cols-2">
          <MethodCard
            title="Residue theorem (recommended)"
            badge="Integral Method 1"
            color="amber"
          >
            <p>
              Over <InlineMath math={`|z| = 2`} />, the only enclosed singularity
              is <InlineMath math={`z = 1`} />. The residue theorem instantly
              gives the integral.
            </p>
            <BlockMath
              math={`\\int_{|z|=2} (f(z))^{2} \\, \\mathrm{d}z = 2\\pi i \\cdot \\operatorname{Res}_{z=1} (f(z))^{2} = 2\\pi i \\cdot \\frac{5}{2} = 5\\pi i.`}
            />
            <p>
              Minimal computation, maximal clarity. The residue matches the
              coefficient obtained from the principal-part analysis.
            </p>
          </MethodCard>

          <MethodCard
            title="Cauchy integral formula (cross-check)"
            badge="Integral Method 2"
            color="sand"
          >
            <p>
              Decompose <InlineMath math={`(f(z))^{2}`} /> as{" "}
              <InlineMath
                math={`\\frac{1}{(z-1)^{2}} + \\frac{5/2}{z-1} + h(z)`}
              />{" "}
              with <InlineMath math={`h`} /> analytic on{" "}
              <InlineMath math={`|z| \\le 2`} />. Integrate term by term.
            </p>
            <ul className="space-y-2 text-base">
              <li>
                <InlineMath
                  math={`\\displaystyle \\int_{|z|=2} \\frac{1}{(z-1)^{2}} \\, \\mathrm{d}z = 0`}
                />{" "}
                by the derivative form of Cauchy’s integral formula.
              </li>
              <li>
                <InlineMath
                  math={`\\displaystyle \\int_{|z|=2} \\frac{1}{z-1} \\, \\mathrm{d}z = 2\\pi i.`}
                />
              </li>
              <li>
                <InlineMath math={`\\int_{|z|=2} h(z)\\,\\mathrm{d}z = 0`} /> for
                analytic <InlineMath math={`h`} />.
              </li>
            </ul>
            <p>
              The same value <InlineMath math={`5\\pi i`} /> appears, validating
              the residue computation and highlighting that analytic terms vanish.
            </p>
          </MethodCard>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl space-y-12 px-6 pb-28 sm:px-10 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-ink-100 bg-white/90 p-8 shadow-[0_25px_60px_-45px_rgba(31,38,179,0.35)]">
            <div>
              <h2 className="font-display text-3xl text-ink-700">
                Final answer — with context
              </h2>
              <p className="mt-4 text-lg text-ink-700">
                The Laurent series converges precisely on{" "}
                <InlineMath math={`D = \\{ z : 1 < |z| < 5 \\}`} /> and the
                contour integral equals <InlineMath math={`5\\pi i`} />.
              </p>
            </div>
            <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 via-white to-ink-50 p-6 text-lg text-ink-800 shadow-inner">
              <BlockMath math={`\\boxed{r = 1, \\quad R = 5, \\quad \\int_{|z|=2} (f(z))^{2} \\, \\mathrm{d}z = 5\\pi i.}`} />
            </div>
          </div>

          <div className="rounded-3xl border border-sand-200 bg-white/95 p-10 shadow-[0_30px_60px_-45px_rgba(169,121,69,0.45)]">
            <h3 className="font-display text-2xl text-sand-700">
              Transferable heuristics
            </h3>
            <ul className="mt-6 space-y-5 text-lg text-ink-700">
              <li>
                <strong className="text-ink-800">Annulus = distance to poles.</strong>{" "}
                The nearest singularities inside and outside the origin define{" "}
                <InlineMath math={`r`} /> and <InlineMath math={`R`} />.
              </li>
              <li>
                <strong className="text-ink-800">Sum first, integrate second.</strong>{" "}
                Closed forms expose pole orders cleanly.
              </li>
              <li>
                <strong className="text-ink-800">Principal part is king.</strong>{" "}
                Only negative powers contribute to contour integrals.
              </li>
              <li>
                <strong className="text-ink-800">Cross-check with Cauchy.</strong>{" "}
                Alternative methods fortify understanding and catch slip-ups.
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-3xl border border-ink-100 bg-gradient-to-r from-ink-900 via-ink-700 to-ink-500 p-8 text-white shadow-[0_35px_60px_-45px_rgba(15,27,115,0.55)]">
          <h3 className="font-display text-2xl">Overleaf-ready LaTeX snippet</h3>
          <p className="mt-3 max-w-3xl text-base leading-relaxed">
            Copy the summary below directly into Overleaf to capture the
            distilled solution.
          </p>
          <pre className="mt-6 overflow-x-auto rounded-2xl bg-ink-900/60 p-6 font-mono text-sm leading-relaxed tracking-tight text-teal-100 shadow-inner">
{`\\textbf{Part VIII.}~ Consider the Laurent series
\\[
  \\sum_{n=1}^{\\infty} \\frac{1}{z^{n}} + \\sum_{n=0}^{\\infty} \\frac{z^{n}}{5^{n}}.
\\]
The largest annulus of convergence is
\\[
  D = \\{z \\in \\mathbb{C} : 1 < |z| < 5\\},
\\]
since the individual geometric series require |z|>1 and |z|<5, respectively.
On this annulus the sum equals
\\[
  f(z) = \\frac{1}{z-1} + \\frac{5}{5-z}.
\\]
Squaring and extracting the principal part at z=1 gives
\\[
  \\bigl(f(z)\\bigr)^{2} = \\frac{1}{(z-1)^{2}} + \\frac{5/2}{z-1} + h(z),
\\]
with h analytic on |z| \\le 2. Therefore
\\[
  \\int_{|z|=2} \\bigl(f(z)\\bigr)^{2} \\, \\mathrm{d}z
  = 2\\pi i \\cdot \\operatorname{Res}_{z=1} (f(z))^{2}
  = 5\\pi i.
\\]`}
          </pre>
        </div>
      </section>
    </main>
  );
}
