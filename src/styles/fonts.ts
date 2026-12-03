/**
 * Self-hosted fonts via @fontsource (no network calls to font CDNs).
 * Only the subsets we use are imported; each file declares a unicode-range so the browser
 * downloads Bengali or Latin glyphs only when the page actually contains them.
 */
import '@fontsource/tiro-bangla/bengali-400.css'
import '@fontsource/tiro-bangla/latin-400.css'
import '@fontsource-variable/anek-bangla/wght.css'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/bricolage-grotesque/wght.css'
import '@fontsource-variable/spline-sans-mono/wght.css'
