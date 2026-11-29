---
layout: page
title: "GuideChimp: product tours for any web app"
description: "GuideChimp is a JavaScript library for step-by-step product tours. About 17 KB of gzipped JavaScript, available under EUPL-1.2 or a commercial license."
permalink: "/guidechimp/"
tags:
- guide
- guided tour
- product tour
- user flow
- user experience
- user training
- user manual
- onboarding
- feature adoption
- employee training
- tooltips
- beacon
- hint
- hotspot
- walkthrough
- engagement
image:
  url: /img/guidechimp/guidechimp-stage-03.png
# The tour this page runs. The snippet under "How this page's tour is built" is printed from this list.
tour:
- element: "#gc-install"
  title: "Install"
  description: "One package, from npm or a CDN."
- element: "#gc-code-start"
  title: "Your first tour"
  description: "Paste this into your app. It needs only a page with a heading."
- element: "#gc-code-steps"
  title: "This tour"
  description: "These are the steps you are following now."
- element: "#gc-code-style"
  title: "Style it"
  description: "Three of this tooltip's style rules are shown here."
- title: "That was a tour"
  description: "Get it with npm install guidechimp."
---
{::nomarkdown}
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/guidechimp@5.0.5/dist/guidechimp.min.css" integrity="sha384-CtCHUCPNI8pOj9U8q5F3gMrcnIcQEaaLt/2zf1fYHdxbf1+0p5cqJ4HO5lELpcK/" crossorigin="anonymous">
<link rel="stylesheet" href="{{ '/css/guidechimp.css' | prepend: site.baseurl | prepend: site.url }}?v={{ site.time | date:'%Y%m%d%H%M' }}">

<div class="gc-page">
<noscript><style>.gc-page .gc-copy, .gc-page .gc-run, .gc-page .gc-dock, .gc-page .gc-specimen { display: none; }</style></noscript>

<header class="gc-hero">
    <div class="gc-wrap">
        <h1>Product tours for any web app</h1>
        <p class="gc-lead">GuideChimp is a JavaScript library that highlights your interface one step at a time, with a tooltip next to each element.</p>

        <div class="gc-command" id="gc-install">
            <code id="gc-install-command">npm install guidechimp</code>
            <button type="button" class="gc-copy" data-copy="gc-install-command" aria-label="Copy install command">Copy</button>
        </div>

        <!-- A welcome step drawn like a GuideChimp tooltip. Its button starts the real tour. -->
        <div class="gc-specimen" role="group" aria-labelledby="gc-specimen-title">
            <div class="gc-specimen-head">
                <img src="{{ '/img/guidechimp/guidechimp-logo-notext-transparent.png' | prepend: site.baseurl | prepend: site.url }}" alt="" width="76" height="76">
                <h2 id="gc-specimen-title">GuideChimp</h2>
            </div>
            <p>A tour step points at one part of a page and explains it. See five of them on this page.</p>
            <button type="button" class="gc-btn gc-btn-dark gc-run" id="gc-run-hero"><i class="fa fa-play" aria-hidden="true"></i> Run this tour</button>
        </div>

        <div class="gc-actions">
            <a class="gc-hero-link" href="#install">Read the quick start</a>
        </div>
        <p class="gc-status" role="status"></p>

        <ul class="gc-facts">
            <li>About 17 KB of JavaScript, gzipped</li>
            <li><a href="#guidechimp-licensing">EUPL-1.2 or commercial license</a></li>
            <li><a href="https://github.com/Labs64/GuideChimp" rel="noopener"><i class="fa fa-github" aria-hidden="true"></i> Source on GitHub</a></li>
        </ul>
        <p class="gc-nocode-link">Not writing code? <a href="#no-code">Run public tours with the Chrome extension</a></p>
    </div>
</header>

<div class="gc-wrap gc-doc">
    <div class="gc-column">

        <section id="install" aria-labelledby="install-title">
            <h2 id="install-title">Install</h2>
            <p>With npm:</p>
            <div class="gc-code">
                <button type="button" class="gc-copy" data-copy="gc-snippet-npm" aria-label="Copy npm command">Copy</button>
<pre><code id="gc-snippet-npm">npm install guidechimp</code></pre>
            </div>
            <p>Or from the jsDelivr CDN. Add these two tags and keep the version pinned:</p>
            <div class="gc-code gc-code-long">
                <button type="button" class="gc-copy" data-copy="gc-snippet-cdn" aria-label="Copy CDN tags">Copy</button>
<pre><code id="gc-snippet-cdn">&lt;link rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/guidechimp@5.0.5/dist/guidechimp.min.css"
      integrity="sha384-CtCHUCPNI8pOj9U8q5F3gMrcnIcQEaaLt/2zf1fYHdxbf1+0p5cqJ4HO5lELpcK/"
      crossorigin="anonymous"&gt;
&lt;script src="https://cdn.jsdelivr.net/npm/guidechimp@5.0.5/dist/guidechimp.min.js"
        integrity="sha384-FB4v/hFf+kaEn1SOXCvF9/iI7mB5Dmw6wA4x1IUm7y+bcOHdFyCVrX4mDYdYIu0j"
        crossorigin="anonymous"&gt;&lt;/script&gt;</code></pre>
            </div>
            <p><code>integrity</code> makes the browser reject a file that has changed, and <code>crossorigin</code> lets it run that check. Keep both in production, and update the hashes when you change the version.</p>
            <p>You can also download a <a href="https://github.com/Labs64/GuideChimp/releases" rel="noopener">release from GitHub</a> and copy its <code>dist</code> directory into your project.</p>
        </section>

        <section id="start" aria-labelledby="start-title">
            <h2 id="start-title">Start your first tour</h2>
            <p>With npm, this runs on any page that has an <code>h1</code> heading.</p>
            <div class="gc-code" id="gc-code-start">
                <button type="button" class="gc-copy" data-copy="gc-snippet-start" aria-label="Copy first tour code">Copy</button>
<pre><code id="gc-snippet-start">import GuideChimp from 'guidechimp';
import 'guidechimp/dist/guidechimp.min.css';

GuideChimp([
    {
        element: 'h1',
        title: 'First step',
        description: 'This is your page heading.',
    },
    {
        title: 'It works',
        description: 'Next, point steps at your own elements.',
    },
]).start();</code></pre>
            </div>
            <p>Next, change <code>element</code> to a selector from your app and add a step for each thing you want to show.</p>

            <h3>With the CDN, as a complete page</h3>
            <p>Save this as an <code>.html</code> file and open it.</p>
            <div class="gc-code gc-code-long">
                <button type="button" class="gc-copy" data-copy="gc-snippet-page" aria-label="Copy complete CDN page">Copy</button>
<pre><code id="gc-snippet-page">&lt;!doctype html&gt;
&lt;meta charset="utf-8"&gt;
&lt;link rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/guidechimp@5.0.5/dist/guidechimp.min.css"&gt;

&lt;h1&gt;My app&lt;/h1&gt;

&lt;script src="https://cdn.jsdelivr.net/npm/guidechimp@5.0.5/dist/guidechimp.min.js"&gt;&lt;/script&gt;
&lt;script&gt;
GuideChimp([
    {
        element: 'h1',
        title: 'First step',
        description: 'This is your page heading.',
    },
    {
        title: 'It works',
        description: 'Next, point steps at your own elements.',
    },
]).start();
&lt;/script&gt;</code></pre>
            </div>

            <h3>Or write the steps in your HTML</h3>
            <p>Put <code>data-guidechimp-*</code> attributes on your elements and start the tour by name. This example expects the CDN tags above the script. With npm, call <code>GuideChimp('welcome').start()</code> in the module where you import the library.</p>
            <div class="gc-code">
                <button type="button" class="gc-copy" data-copy="gc-snippet-html" aria-label="Copy HTML example">Copy</button>
<pre><code id="gc-snippet-html">&lt;button id="search" data-guidechimp-tour="welcome"
        data-guidechimp-title="Search"
        data-guidechimp-description="Find anything from here."&gt;Search&lt;/button&gt;

&lt;script&gt;
    GuideChimp('welcome').start();
&lt;/script&gt;</code></pre>
            </div>
        </section>

        <section id="define" aria-labelledby="define-title">
            <h2 id="define-title">How this page's tour is built</h2>
            <p>The tour behind <strong>Run this tour</strong> is a list of the same kind of step objects.</p>
            <details class="gc-details" id="gc-page-tour">
                <summary>Show the steps this page runs</summary>
                <div class="gc-code" id="gc-code-steps">
                <button type="button" class="gc-copy" data-copy="gc-snippet-steps" aria-label="Copy this page's steps">Copy</button>
<pre><code id="gc-snippet-steps">const steps = [{% for step in page.tour %}
    {{ "{" }}{% if step.element %}
        element: {{ step.element | jsonify }},{% endif %}
        title: {{ step.title | jsonify }},
        description: {{ step.description | jsonify }},
    },{% endfor %}
];</code></pre>
            </div>
                <p class="gc-note">The tour on this page also moves each step clear of the site header and adds keyboard focus to the tooltip controls. <a href="{{ '/js/guidechimp-page.js' | prepend: site.baseurl | prepend: site.url }}">See the page script</a>.</p>
            </details>
        </section>

        <section id="style" aria-labelledby="style-title">
            <h2 id="style-title">Style and extend</h2>
            <p>Style the tour with plain CSS or the <a href="https://github.com/Labs64/GuideChimp/tree/master/src/assets" rel="noopener">SCSS source</a>. These three rules are part of this page's tour styling. The <a href="{{ '/css/guidechimp.css' | prepend: site.baseurl | prepend: site.url }}">page stylesheet</a> also adjusts its controls and focus outlines.</p>
            <div class="gc-code" id="gc-code-style">
                <button type="button" class="gc-copy" data-copy="gc-snippet-style" aria-label="Copy style rules">Copy</button>
<pre><code id="gc-snippet-style">.gc-tooltip { border-radius: 8px; }
.gc-title { color: #7B2A10; font-weight: 400; }
.gc-progressbar { background-color: #7B2A10; }</code></pre>
            </div>

            <h3>React to each step</h3>
            <p>Use events such as <code>onBeforeChange</code> and <code>onAfterChange</code> to load data or change the page before a step appears.</p>
            <div class="gc-code">
                <button type="button" class="gc-copy" data-copy="gc-snippet-events" aria-label="Copy events example">Copy</button>
<pre><code id="gc-snippet-events">import GuideChimp from 'guidechimp';
import 'guidechimp/dist/guidechimp.min.css';

const tour = GuideChimp([
    {
        element: 'h1',
        title: 'First step',
        description: 'This is your page heading.',
    },
]);

tour.on('onBeforeChange', (toStep, fromStep) =&gt; {
    /* load data or change the page */
});

tour.start();</code></pre>
            </div>

            <h3>Also in the box</h3>
            <ul class="gc-list">
                <li>No framework dependency: plain web pages and single page apps built with Angular, Vue, React and similar tools.</li>
                <li>Pagination, previous and next buttons, a progress bar and keyboard control.</li>
                <li>Custom action buttons.</li>
                <li>Steps can wait for elements that render late, with the lazy-loading plugin or your own listener.</li>
                <li>Works with tools you already use, such as WordPress and Confluence.</li>
            </ul>
            <p>The <a href="https://github.com/Labs64/GuideChimp/wiki" rel="noopener">wiki</a> covers installation and configuration. The <a href="https://github.com/Labs64/GuideChimp/wiki/Examples" rel="noopener">examples</a> show real scenarios, including translated tours.</p>
        </section>
    </div>

    <aside class="gc-side" aria-label="Run the tour">
        <div class="gc-stick">
        <div class="gc-panel">
            <button type="button" class="gc-btn gc-btn-dark gc-run"><i class="fa fa-play" aria-hidden="true"></i> Run this tour</button>
            <p class="gc-status" role="status"></p>
            <ul>
                <li><a href="#install">Install</a></li>
                <li><a href="#start">Start your first tour</a></li>
                <li><a href="#define">This page's tour</a></li>
                <li><a href="#style">Style and extend</a></li>
                <li><a href="#plugins">Plugins</a></li>
                <li><a href="#guidechimp-licensing">Licensing</a></li>
            </ul>
        </div>
        <div class="gc-nocode" id="no-code">
            <h2>No code? Run public tours</h2>
            <p>The GuideChimp extension for desktop Chrome runs existing public tours on any website, without changing the site.</p>
            <p>It doesn't create tours. For one in your own product, send a developer the <a href="#start">first tour example</a>.</p>
            <a class="gc-btn gc-btn-dark" href="https://chrome.google.com/webstore/detail/guidechimp-chrome-extensi/afecedbgkfoijeligfjflidfddndnjng" rel="noopener"><i class="fa fa-chrome" aria-hidden="true"></i> Get the extension</a>
            <p><a href="https://github.com/Labs64/GuideChimp-tours" rel="noopener">Browse community tours on GitHub</a></p>
        </div>
        </div>
    </aside>
</div>

<div class="NL_form_light gc-band">
    <div class="NL_form_light_text">
        <div class="gc-wrap">
            <h2>See it in other interfaces</h2>
            <p>Open working tours at CodePen, or <a href="https://netlicensing.io/features/?guidechimp=on&amp;tour=features" rel="noopener">take a tour on netlicensing.io</a>.</p>
            <a class="gc-btn gc-btn-dark" href="https://codepen.io/collection/DyPkzY" rel="noopener"><i class="fa fa-eye" aria-hidden="true"></i> Browse examples</a>
        </div>
    </div>
</div>

<section id="plugins" class="gc-wrap gc-plugins" aria-labelledby="plugins-title">
    <h2 id="plugins-title">Plugins</h2>
    <p>All plugins ship in the <code>guidechimp</code> package. Add one with <code>GuideChimp.extend()</code>.</p>
    <div class="gc-code">
        <button type="button" class="gc-copy" data-copy="gc-snippet-plugin" aria-label="Copy plugin example">Copy</button>
<pre><code id="gc-snippet-plugin">import GuideChimp from 'guidechimp';
import lazyLoading from 'guidechimp/dist/plugins/lazyLoading';

GuideChimp.extend(lazyLoading, { timeout: 2000 });</code></pre>
    </div>

    <div class="gc-paid">
        <h3>Set up a commercial plugin</h3>
        <p>Add the licensing plugin first, with your customer number (format <code>Ixxxxxxxx</code>) or the email address used to buy the plan. The number is on the order confirmation page.</p>
        <div class="gc-code">
            <button type="button" class="gc-copy" data-copy="gc-snippet-paid" aria-label="Copy commercial plugin setup">Copy</button>
<pre><code id="gc-snippet-paid">import GuideChimp from 'guidechimp';
import licensing from 'guidechimp/dist/plugins/licensing';
import placeholders from 'guidechimp/dist/plugins/placeholders';

/* Add licensing before any other commercial plugin. */
GuideChimp.extend(licensing, { id: 'CUSTOMER-NUMBER or EMAIL' });
GuideChimp.extend(placeholders);</code></pre>
        </div>
        <p>From the CDN, load each file from <code>https://cdn.jsdelivr.net/npm/guidechimp@5.0.5/dist/plugins/</code> after the library. The globals are named like <code>guideChimpPluginLicensing</code>.</p>
    </div>

    <div class="gc-plugin-groups">
        <div>
            <h3>Free under EUPL-1.2</h3>
            <dl>
                <dt><a href="https://github.com/Labs64/GuideChimp/wiki/Beacons-plugin" rel="noopener">beacons</a></dt>
                <dd>Hotspots and hints that draw attention to an element and can open a tour.</dd>
                <dt><a href="https://github.com/Labs64/GuideChimp/wiki/Blurred-Overlay-plugin" rel="noopener">blurredOverlay</a></dt>
                <dd>Blurs the page behind the highlighted element.</dd>
                <dt><a href="https://github.com/Labs64/GuideChimp/wiki/Lazy-loading-plugin" rel="noopener">lazyLoading</a></dt>
                <dd>Waits for a step's element to appear before showing the step.</dd>
                <dt><a href="https://github.com/Labs64/GuideChimp/wiki/VueJS-Router-plugin" rel="noopener">vueRouter</a></dt>
                <dd>Navigates your Vue Router to a step's route before the step is shown.</dd>
            </dl>
        </div>
        <div>
            <h3>Need a commercial license</h3>
            <dl>
                <dt><a href="https://github.com/Labs64/GuideChimp/wiki/Placeholders-plugin" rel="noopener">placeholders</a></dt>
                <dd>Fills placeholders in step text with values you set at runtime.</dd>
                <dt><a href="https://github.com/Labs64/GuideChimp/wiki/Templating-plugin" rel="noopener">templating</a></dt>
                <dd>Replaces the HTML templates for the tooltip, title, buttons and more.</dd>
                <dt><a href="https://github.com/Labs64/GuideChimp/wiki/Triggers-plugin" rel="noopener">triggers</a></dt>
                <dd>Runs tour logic when users interact with elements you choose.</dd>
                <dt><a href="https://github.com/Labs64/GuideChimp/wiki/MultiPage-plugin" rel="noopener">multiPage</a></dt>
                <dd>Lets one tour span several pages and resumes where the user left off.</dd>
                <dt><a href="https://github.com/Labs64/GuideChimp/wiki/IFrames-plugin" rel="noopener">iFrames</a></dt>
                <dd>Lets steps target elements inside iframes.</dd>
                <dt><a href="https://github.com/Labs64/GuideChimp/wiki/Google-Analytics-plugin" rel="noopener">googleAnalytics</a></dt>
                <dd>Sends tour events and timings to Google Analytics.</dd>
                <dt><a href="https://github.com/Labs64/GuideChimp/wiki/Remove-Attribution-plugin" rel="noopener">removeAttribution</a></dt>
                <dd>Removes the GuideChimp attribution from the tooltip.</dd>
                <dt><a href="https://github.com/Labs64/GuideChimp/wiki/Licensing-plugin" rel="noopener">licensing</a></dt>
                <dd>Validates your license with Labs64 NetLicensing.</dd>
            </dl>
        </div>
    </div>
    <p>Without a valid license, the commercial plugins show a "non-commercial version" notice. Setup is described on the <a href="https://github.com/Labs64/GuideChimp/wiki/Licensing-plugin" rel="noopener">licensing plugin page</a>.</p>
</section>

<div class="NL_form_light gc-band">
    <div class="NL_form_light_text">
        <div class="gc-wrap">
            <h2>GuideChimp is open source</h2>
            <p>Read the code, report an issue or send a pull request.</p>
            <a class="gc-btn gc-btn-dark" href="https://github.com/Labs64/GuideChimp" rel="noopener"><i class="fa fa-github" aria-hidden="true"></i> Star on GitHub</a>
        </div>
    </div>
</div>

<section class="gc-wrap gc-licensing" aria-labelledby="guidechimp-licensing">
    <h2 id="guidechimp-licensing">Which license do I need?</h2>
    <dl class="gc-choose">
        <div>
            <dt>You publish your source code</dt>
            <dd><strong>Open Source</strong>, free under the European Union Public License 1.2. You must release the source code of any program you distribute that uses GuideChimp.</dd>
        </div>
        <div>
            <dt>Your product stays closed source</dt>
            <dd><strong>Commercial</strong>, a fee for each designated commercial application. You don't have to disclose your source code.</dd>
        </div>
        <div>
            <dt>You need more than Commercial</dt>
            <dd><strong>Enterprise</strong>, which adds custom development by Labs64 and unlimited domains to everything in Commercial.</dd>
        </div>
    </dl>
    {% include pricing-table-guidechimp.html %}
</section>

<div class="gc-dock" hidden>
    <button type="button" class="gc-btn gc-btn-dark gc-run"><i class="fa fa-play" aria-hidden="true"></i> Run this tour</button>
</div>

</div>

<script type="application/json" id="gc-tour">{{ page.tour | jsonify }}</script>
<script src="https://cdn.jsdelivr.net/npm/guidechimp@5.0.5/dist/guidechimp.min.js" integrity="sha384-FB4v/hFf+kaEn1SOXCvF9/iI7mB5Dmw6wA4x1IUm7y+bcOHdFyCVrX4mDYdYIu0j" crossorigin="anonymous"></script>
<script src="{{ '/js/guidechimp-page.js' | prepend: site.baseurl | prepend: site.url }}?v={{ site.time | date:'%Y%m%d%H%M' }}"></script>
{:/nomarkdown}
