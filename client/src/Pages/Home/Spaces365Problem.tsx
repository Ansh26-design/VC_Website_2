import "./Spaces365Problem.css";

// Static, trusted markup
const markup = String.raw`
<div class="container undefined"><section class="s365 s365-problem" id="problem">
<div class="home-outcomes__header"><span class="home-outcomes__eyebrow">The problem</span><h2 class="home-outcomes__title">Buyers can’t choose <em>what they can’t see.</em></h2><p class="home-outcomes__subtitle">And when they can’t see the difference, price decides.</p></div>
<div class="s365-pain">
<article>
<div class="s365-art" aria-hidden="true"><div class="s365-twin"><figure><svg viewBox="0 0 80 96" fill="none" stroke-width="1.6" stroke-linecap="round"><path stroke="currentColor" d="M40 0v36"/><path stroke="currentColor" d="M14 62c3-16 13-26 26-26s23 10 26 26z"/><ellipse cx="40" cy="62" rx="26" ry="5" fill="#f2b544" stroke="none"/><path stroke="#f2b54466" d="M22 72l-8 20M40 74v20M58 72l8 20"/></svg><span>Yours</span></figure><i>=</i><figure><svg viewBox="0 0 80 96" fill="none" stroke-width="1.6" stroke-linecap="round"><path stroke="currentColor" d="M40 0v36"/><path stroke="currentColor" d="M14 62c3-16 13-26 26-26s23 10 26 26z"/><ellipse cx="40" cy="62" rx="26" ry="5" fill="#f2b544" stroke="none"/><path stroke="#f2b54466" d="M22 72l-8 20M40 74v20M58 72l8 20"/></svg><span>Cheaper</span></figure></div></div>
<h3>Specs get swapped</h3><p>On a cut sheet, premium looks ordinary.</p><b>Revenue and margin</b>
</article>
<article>
<div class="s365-art" aria-hidden="true"><div class="s365-mail"><span>Re: Re: Which finish?</span><span>lighting_v3_final.pdf</span><span class="is-wait">Waiting for approval…</span></div></div>
<h3>Approvals drag</h3><p>Every approver imagines a different result.</p><b>Sales cycle</b>
</article>
<article>
<div class="s365-art" aria-hidden="true"><div class="s365-bars"><figure><u style="height:44px"></u><span>Samples</span></figure><figure><u style="height:72px"></u><span>Mock-ups</span></figure><figure><u style="height:104px"></u><span>Re-renders</span></figure></div></div>
<h3>Selling costs climb</h3><p>Each “show me” costs time and money.</p><b>Cost of sales</b>
</article>
</div></section></div>
`;

export default function Spaces365Problem() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
