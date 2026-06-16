/* Wessels Plumbing — Tweaks panel app
   Drives the industrial design-system tokens on :root + a couple of body classes.
   React only renders the panel; the rest of the page stays vanilla. */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": ["#0383f4", "#0267c5", "#D8ECFE"],
  "surface": ["#F1F3F5", "#E5E8EC"],
  "headingFont": "Archivo",
  "signage": true,
  "corner": 4,
  "divider": 2,
  "grain": false,
  "grittyPhotos": true
}/*EDITMODE-END*/;

const FONT_MAP = {
  Archivo: '"Archivo", sans-serif',
  Anton: '"Anton", sans-serif',
  Oswald: '"Oswald", sans-serif',
};

const ACCENTS = [
  ["#0383f4", "#0267c5", "#D8ECFE"], // brand blue
  ["#0B66FF", "#0850CC", "#DAEAFF"], // bright blue
  ["#B23A36", "#8C2A27", "#F2DCDA"], // muted red
  ["#B0733A", "#8A5A2B", "#EFE2D2"], // copper
];
const SURFACES = [
  ["#F1F3F5", "#E5E8EC"], // light grey
  ["#ECE7DD", "#E2DCCF"], // warm off-white
  ["#EDE6D6", "#E3D9C4"], // warm sand
];

function App() {
  const { useTweaks, TweaksPanel, TweakSection, TweakColor, TweakSelect, TweakRadio, TweakToggle } = window;
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const r = document.documentElement;
    const a = t.accent || ACCENTS[0];
    r.style.setProperty("--accent", a[0]);
    r.style.setProperty("--accent-700", a[1]);
    r.style.setProperty("--accent-100", a[2]);
    const s = t.surface || SURFACES[0];
    r.style.setProperty("--paper", s[0]);
    r.style.setProperty("--paper-2", s[1]);
    r.style.setProperty("--font-head", FONT_MAP[t.headingFont] || FONT_MAP.Archivo);
    r.style.setProperty("--head-tt", t.signage ? "uppercase" : "none");
    r.style.setProperty("--radius", (t.corner ?? 4) + "px");
    r.style.setProperty("--rule", (t.divider ?? 2) + "px");
    r.classList.toggle("grain", !!t.grain);
    r.classList.toggle("color-photos", !t.grittyPhotos);
  }, [t]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Brand colour" />
      <TweakColor label="Accent" value={t.accent} options={ACCENTS}
        onChange={(v) => setTweak("accent", v)} />
      <TweakColor label="Surface" value={t.surface} options={SURFACES}
        onChange={(v) => setTweak("surface", v)} />

      <TweakSection label="Type" />
      <TweakSelect label="Heading font" value={t.headingFont}
        options={["Archivo", "Anton", "Oswald"]}
        onChange={(v) => setTweak("headingFont", v)} />
      <TweakToggle label="Signage caps" value={t.signage}
        onChange={(v) => setTweak("signage", v)} />

      <TweakSection label="Edges & rhythm" />
      <TweakRadio label="Corners" value={t.corner}
        options={[{ label: "Sharp", value: 0 }, { label: "Slight", value: 4 }, { label: "Soft", value: 12 }]}
        onChange={(v) => setTweak("corner", v)} />
      <TweakRadio label="Dividers" value={t.divider}
        options={[{ label: "Hairline", value: 1 }, { label: "Bold", value: 2 }, { label: "Heavy", value: 4 }]}
        onChange={(v) => setTweak("divider", v)} />

      <TweakSection label="Texture & imagery" />
      <TweakToggle label="Grain texture" value={t.grain}
        onChange={(v) => setTweak("grain", v)} />
      <TweakToggle label="Gritty B&amp;W photos" value={t.grittyPhotos}
        onChange={(v) => setTweak("grittyPhotos", v)} />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById("tweaks-root")).render(<App />);
