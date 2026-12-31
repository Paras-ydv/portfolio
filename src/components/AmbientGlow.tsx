/**
 * A fixed wash of colour behind everything.
 *
 * The page was flat #000 from the hero down, which made every section read as a
 * card floating on nothing. This lays two very soft radial pools - picked from
 * the banner artwork, deep blue in dark and a pale sky in light - so the
 * background has somewhere to go as you scroll.
 *
 * Fixed and behind all content (`-z-10`), pointer-events-none, no animation:
 * it should register as depth, not as an effect anyone notices.
 */
export function AmbientGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* light */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          backgroundImage:
            "radial-gradient(60rem 40rem at 72% -8%, rgba(120,170,215,0.20), transparent 60%)," +
            "radial-gradient(48rem 36rem at 12% 42%, rgba(150,180,210,0.13), transparent 62%)," +
            "radial-gradient(70rem 44rem at 50% 108%, rgba(130,165,205,0.22), transparent 58%)",
        }}
      />
      {/* dark */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage:
            "radial-gradient(60rem 40rem at 72% -8%, rgba(32,64,120,0.30), transparent 60%)," +
            "radial-gradient(48rem 36rem at 12% 42%, rgba(24,44,92,0.20), transparent 62%)," +
            "radial-gradient(70rem 44rem at 50% 108%, rgba(28,56,112,0.34), transparent 58%)",
        }}
      />
    </div>
  );
}
