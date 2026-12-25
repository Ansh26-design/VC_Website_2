import "./Spaces365Plan.css";

// Static, trusted markup
const markup = String.raw`
<div class="container undefined"><section class="s365" id="plan">
<div class="s365-plan">
<div class="home-outcomes__header"><span class="home-outcomes__eyebrow">The plan</span><h2 class="home-outcomes__title">Prove it on one project first.</h2></div>
<ol class="s365-steps">
<li><i>Step 1</i><h4>Briefing</h4><p class="s365-big">30 min</p><p>A sample lit space and your questions.</p><em>Is there a fit?</em></li>
<li class="is-key"><i>Step 2</i><h4>Founding Pilot</h4><p class="s365-big">30 days</p><p>25 SKUs · 1 project. You receive your Proof Twin. Fee agreed before kickoff.</p><em>Are the agreed KPIs met?</em></li>
<li><i>Step 3</i><h4>Roll-out</h4><p class="s365-big">Fee credited</p><p>When you sign within 90 days of the pilot readout.</p><em>Founding price lock</em></li>
</ol>
<div class="s365-plan-foot"><ul><li>NDA before any file</li><li>You own your twins</li><li>IFC export</li><li>Runs in a browser</li><li>Founder is your contact</li></ul>
<a class="s365-cta" href="/book-demo">Book a 30-min briefing</a></div>
</div></section></div>
`;

export default function Spaces365Plan() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
