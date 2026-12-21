---
title: "How to Track Traffic and Leads From AI Search (ChatGPT, Perplexity and More)"
date: 2026-12-19T16:50:00.000Z
excerpt: "Visits from ChatGPT, Perplexity, Gemini and Copilot are growing, but many hide in your analytics. Here's how to find AI referrals in Google Analytics 4, what Search Console shows and how to tie it all to real leads."
description: "How to track traffic and leads from ChatGPT, Perplexity, Gemini and Google AI Overviews in GA4 and Search Console, plus simple ways to measure AI visibility."
categories: ["marketing-cheat-codes", "marketing-strategy"]
cover: "/blog/covers/how-to-track-traffic-from-ai-search.jpg"
minutes: 3
takeaways:
  - "Visits from AI assistants usually show in GA4 as referrals from sites like chatgpt.com and perplexity.ai. Group them with a custom channel."
  - "Google counts AI Overviews and AI Mode inside your normal Search Console web data; there's no separate AI report."
  - "Some AI traffic shows up as Direct, so add a 'How did you hear about us?' question and measure leads, not just visits."
tool: "/marketing-roi-calculator"
faq:
  - q: "Can Google Analytics track traffic from ChatGPT?"
    a: "Yes, when the visitor clicks a link in ChatGPT and their browser passes the referrer. Those visits usually appear in GA4 with chatgpt.com as the source. Visits from apps or copied links can arrive without a referrer and show up as Direct."
  - q: "Does Google Search Console show AI Overview traffic?"
    a: "Google says clicks and impressions from AI Overviews and AI Mode are included in Search Console's overall web search data. They aren't broken out in a separate report."
  - q: "How do I know if AI tools recommend my business?"
    a: "Ask the questions your customers ask in ChatGPT, Gemini, Perplexity and Google, and log which businesses and sources appear each month. Pair that with your AI referral numbers and a how-did-you-hear question on your forms."
---
<p><strong>To track traffic from AI search, look for referral sources like chatgpt.com, perplexity.ai, gemini.google.com and copilot.microsoft.com in Google Analytics 4, group them into a custom "AI" channel, and connect them to the leads they produce.</strong> Then add two things analytics can't see on its own: Search Console data and simply asking customers how they found you.</p>
<h2>Why AI traffic is hard to see</h2>
<ul>
<li><strong>Answers without clicks.</strong> Someone can read about you in an AI answer and never click. They might call you or search your name later.</li>
<li><strong>Missing referrers.</strong> Clicks from some apps, or links someone copies and pastes, arrive with no source and get lumped into Direct.</li>
<li><strong>Google blends it in.</strong> Google's documentation says traffic from AI Overviews and AI Mode is counted within the overall Search Console data, not reported separately.</li>
</ul>
<p>So no single report tells the whole story. You'll combine a few.</p>
<h2>Step 1: Find AI referrals in GA4</h2>
<ol>
<li>In GA4, go to <strong>Reports, then Acquisition, then Traffic acquisition</strong>.</li>
<li>Change the primary dimension to <strong>Session source</strong>.</li>
<li>Search the table for names like <code>chatgpt</code>, <code>perplexity</code>, <code>gemini</code>, <code>copilot</code> and <code>claude</code>.</li>
</ol>
<p>Some AI tools also add <code>utm_source=chatgpt.com</code> to the links they share, which makes those visits easier to spot. Google has been adjusting how GA4 classifies AI traffic, so check whether your property already groups it before you build your own.</p>
<h2>Step 2: Build an "AI assistants" channel</h2>
<p>A custom channel group keeps AI visits in one line of your reports:</p>
<ol>
<li>Go to <strong>Admin, then Data display, then Channel groups</strong>, and create a new group (copy the default one).</li>
<li>Add a channel named <strong>AI assistants</strong> with the condition: Source matches regex</li>
</ol>
<pre><code>.*(chatgpt|openai|perplexity|gemini\.google|bard\.google|copilot\.microsoft|claude\.ai|meta\.ai|deepseek|you\.com).*</code></pre>
<ol start="3">
<li>Move it <strong>above Referral</strong> in the list so those visits aren't counted as ordinary referrals.</li>
<li>Save, then pick the new group in your acquisition reports.</li>
</ol>
<p>New AI tools appear often. Review the regex every few months.</p>
<h2>Step 3: Tie AI visits to leads</h2>
<p>Visits only matter if they turn into customers. Make sure form submissions, calls and booked appointments are tracked as key events in GA4, then compare conversion rates by channel. Many businesses find AI referrals are small in number but well qualified, because the person has already been told about you. Our <a href="/post/how-to-track-marketing-results">Click-2-Client tracking guide</a> walks through the setup.</p>
<h2>Step 4: Read Search Console differently</h2>
<p>Because AI Overview clicks and impressions are blended into your web search data, watch for:</p>
<ul>
<li><strong>Impressions up, clicks flat.</strong> Often a sign answers are being shown on the results page. Visibility is still visibility.</li>
<li><strong>Longer, question-style queries</strong> appearing in your Queries report.</li>
<li><strong>Branded searches growing.</strong> People who saw you in an AI answer often search your name next.</li>
</ul>
<h2>Step 5: Ask people</h2>
<p>Add a "How did you hear about us?" field to your contact form, with "ChatGPT or another AI tool" as an option, and ask on first calls. It's the simplest way to catch the AI influence analytics misses.</p>
<h2>Step 6: Run a monthly AI visibility check</h2>
<ol>
<li>Keep a list of ten to twenty questions customers ask before buying.</li>
<li>Each month, ask them in ChatGPT, Gemini, Perplexity, Copilot and Google.</li>
<li>Log whether your business is mentioned, whether your site is linked and who else appears.</li>
<li>Note which of your pages get cited, and improve the ones that don't.</li>
</ol>
<p>Paid tools now track AI mentions automatically, but a simple spreadsheet works well for a small business starting out.</p>
<h2>Putting it together</h2>
<table>
<thead><tr><th>Source</th><th>What it tells you</th></tr></thead>
<tbody>
<tr><td>GA4 AI channel</td><td>Clicks from AI assistants and what they did next</td></tr>
<tr><td>Search Console</td><td>Search visibility, including AI Overviews and AI Mode</td></tr>
<tr><td>Form and call question</td><td>AI influence that left no digital trail</td></tr>
<tr><td>Monthly visibility check</td><td>Whether AI tools mention and recommend you</td></tr>
</tbody>
</table>
<p>Want to know what those leads are worth? Run the numbers in the <a href="/marketing-roi-calculator">Marketing ROI Calculator</a>. To get mentioned more often, read <a href="/post/how-to-show-up-in-ai-overviews-and-chatgpt">how to show up in AI Overviews and ChatGPT</a> and <a href="/post/what-is-geo-generative-engine-optimization">What Is GEO?</a>, or let us handle it through our <a href="/services/ai-search-optimization">AI search optimization service</a>.</p>
