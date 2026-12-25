import { useEffect, useRef } from "react";
import "./Spaces365Solution.css";

// Static, trusted markup
const markup = String.raw`
<div class="container undefined"><section class="s365" id="solution">
<div class="home-outcomes__header"><span class="home-outcomes__eyebrow">The solution</span><h2 class="home-outcomes__title">Beyond the product shot. <em>Proof in their space.</em></h2><p class="home-outcomes__subtitle">Your luminaire, on your buyer’s site, before installation.</p></div>
<ul class="s365-uses"><li>Residential new construction</li><li>Commercial retrofit</li><li>Street &amp; outdoor lighting</li></ul>
<div class="s365-four">
<article class="s365-part s365-champagne"><i>01</i><h3>Your actual product</h3><p>From your catalog, not a stand-in.</p></article>
<article class="s365-part s365-moon"><i>02</i><h3>Its real dimensions</h3><p>True to size and placement.</p></article>
<article class="s365-part s365-sage"><i>03</i><h3>Its IES light data</h3><p>Built on your photometric files.</p></article>
<article class="s365-part s365-lav"><i>04</i><h3>Their actual site</h3><p>Room, building or street.</p></article>
</div>
<div class="s365-vs">
<figure class="s365-paper">
<figcaption><small>With PDFs and samples</small><strong>Buyers imagine</strong></figcaption>
<div class="s365-sheet" aria-hidden="true">
<svg viewBox="0 0 200 120" fill="none" stroke="#5b6475" stroke-width="1.4" stroke-linecap="round"><path d="M100 4v46"/><path d="M62 84c4-22 19-34 38-34s34 12 38 34z"/><ellipse cx="100" cy="84" rx="38" ry="7"/><path stroke-dasharray="3 4" d="M62 100h76M62 95v10M138 95v10"/></svg>
<b></b><b></b><b></b><b></b>
<span class="s365-swatch"></span>
</div>
</figure>
<figure class="s365-lit">
<div class="s365-lit-media"><video autoplay muted loop playsinline preload="metadata" aria-label="Chandelier digital twin, lit in a real room"><source src="/videos/Chandelier_Digital_Twin_FINAL_1080p.webm" type="video/webm"><source src="/videos/Chandelier_Digital_Twin_FINAL_1080p.mp4" type="video/mp4"></video></div>
<figcaption><small>With Spaces365</small><strong>Buyers see</strong>
<ul><li>Your luminaire</li><li>True size</li><li>IES light</li></ul></figcaption>
</figure>
</div>
<div class="s365-rows" role="table" aria-label="PDFs and samples compared with Spaces365">
<div class="s365-row s365-rowhead" role="row"><span role="columnheader">At the decision</span><span role="columnheader">PDFs and samples</span><span role="columnheader">Spaces365</span></div>
<div class="s365-row" role="row"><span role="rowheader">The light</span><span role="cell">Left to imagination</span><span role="cell">Seen in their space</span></div><div class="s365-row" role="row"><span role="rowheader">The options</span><span role="cell">Compared on price</span><span role="cell">Compared side by side</span></div><div class="s365-row" role="row"><span role="rowheader">The approval</span><span role="cell">Emails and revisions</span><span role="cell">One shared view</span></div>
</div>
</section></div>
`;

export default function Spaces365Solution() {
  const ref = useRef<HTMLDivElement>(null);

  // A <video autoplay> inserted through innerHTML does not always start on its own,
  // so start the (muted) video once it is in the page.
  useEffect(() => {
    const video = ref.current?.querySelector("video");
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      /* Autoplay refused (e.g. data saver): the first frame stays visible. */
    });
  }, []);

  return <div ref={ref} dangerouslySetInnerHTML={{ __html: markup }} />;
}
