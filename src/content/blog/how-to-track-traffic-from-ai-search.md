---
title: "How to Track Traffic and Leads From AI Search (ChatGPT, Perplexity and More)"
date: 2026-12-19T16:50:00.000Z
updated: 2026-12-23T12:00:00.000Z
excerpt: "Visits from ChatGPT, Perplexity, Gemini and Copilot are growing, but many hide in your analytics. Here's how to find AI visits in Google Analytics 4, read Search Console's new generative AI report and tie it all to real leads."
description: "How to track traffic from ChatGPT, Perplexity, Gemini and Google AI Overviews: the GA4 AI Assistant channel, Search Console's generative AI report and lead tracking."
categories: ["marketing-cheat-codes", "marketing-strategy"]
cover: "/blog/covers/how-to-track-traffic-from-ai-search.jpg"
minutes: 6
takeaways:
  - "GA4 now has a built-in AI Assistant channel for ChatGPT, Gemini, Copilot and others. Google's list doesn't name Perplexity, so check for it under Referral."
  - "Search Console has a separate generative AI report with clicks, impressions and pages for AI Overviews and AI Mode."
  - "Some AI traffic shows up as Direct, so add a 'How did you hear about us?' question and measure leads, not just visits."
tool: "/aeo-readiness-score"
faq:
  - q: "Can Google Analytics track traffic from ChatGPT?"
    a: "Yes, when the visitor clicks a link in ChatGPT and their browser passes the referrer. Those visits usually appear in GA4 with chatgpt.com as the source, in the AI Assistant channel. Visits from apps or copied links can arrive without a referrer and show up as Direct."
  - q: "Does Google Search Console show AI Overview traffic?"
    a: "Yes. Search Console has a generative AI performance report that shows clicks, impressions and click-through rate from AI Overviews and AI Mode by page, country, device and date. It doesn't list the searches people typed. Google finished rolling it out worldwide on August 31, 2026."
  - q: "How do I check my traffic from Perplexity?"
    a: "In GA4, open Reports, then Acquisition, then Traffic acquisition. Switch the primary dimension to Session source and search for perplexity. Clicks usually show as perplexity.ai. Google's definition of the AI Assistant channel doesn't name Perplexity, so its visits may sit under Referral until you add a custom channel."
  - q: "How do I know if AI tools recommend my business?"
    a: "Ask the questions your customers ask in ChatGPT, Gemini, Perplexity and Google, and log which businesses and sources appear each month. Pair that with your AI referral numbers and a how-did-you-hear question on your forms."
---
<p><strong>To track traffic from AI search, look for referral sources like chatgpt.com, perplexity.ai, gemini.google.com and copilot.microsoft.com in Google Analytics 4, then connect them to the leads they produce.</strong> For Google's own AI answers, use the generative AI report in Search Console. Then ask customers how they found you, because some AI influence never shows up in a report.</p>
<h2>Why AI traffic is hard to see</h2>
<ul>
<li><strong>Answers without clicks.</strong> Someone can read about you in an AI answer and never click. They might call you or search your name later.</li>
<li><strong>Missing referrers.</strong> Clicks from some apps, or links someone copies and pastes, arrive with no source and get lumped into Direct.</li>
<li><strong>Google's AI answers look like regular search.</strong> In GA4, clicks from AI Overviews and AI Mode aren't part of the AI Assistant channel. To see them on their own, you need Search Console.</li>
</ul>
<p>So no single report tells the whole story. You'll combine a few.</p>
<h2>Step 1: Find AI referrals in GA4</h2>
<ol>
<li>In GA4, go to <strong>Reports, then Acquisition, then Traffic acquisition</strong>.</li>
<li>Change the primary dimension to <strong>Session source</strong>.</li>
<li>Search the table for names like <code>chatgpt</code>, <code>perplexity</code>, <code>gemini</code>, <code>copilot</code> and <code>claude</code>.</li>
</ol>
<p>ChatGPT also adds <code>utm_source=chatgpt.com</code> to many of the links it shares, which makes those visits easier to spot.</p>
<h2>Step 2: Put every AI tool in one channel</h2>
<p>GA4 now has a built-in <strong>AI Assistant</strong> channel. <a href="https://support.google.com/analytics/answer/9756891" target="_blank" rel="noopener">Google's definition</a> names ChatGPT, Gemini, Deepseek, Copilot and Grok, and leaves out Google's own AI Overviews and AI Mode. Look for it under <strong>Session default channel group</strong>. You don't have to set anything up.</p>
<p>Perplexity isn't named in that definition. If you want it counted with the rest, make a custom channel group:</p>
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
<h2>How to check traffic from Perplexity</h2>
<p><strong>Search your GA4 traffic acquisition report for "perplexity." Clicks usually appear with the source <code>perplexity.ai</code>.</strong> To see what those visitors read and whether they became leads:</p>
<ol>
<li>In <strong>Traffic acquisition</strong>, set the primary dimension to <strong>Session source</strong> and search for <code>perplexity</code>.</li>
<li>Add a second dimension, <strong>Landing page + query string</strong>, to see which of your pages Perplexity sends people to.</li>
<li>Look at <strong>Key events</strong> in the same row to see calls, forms and bookings from those visits.</li>
<li>Set the date range to at least 90 days. Visits are often few at first, so a short range can look empty.</li>
</ol>
<p>GA4 only counts clicks. It can't tell you when Perplexity quoted you and the reader never clicked. For that, ask Perplexity your customers' questions once a month and note which pages it cites (step 6 below).</p>
<p>Want more of those visits? Perplexity lists its sources next to each answer, so clear, specific pages have the best shot at being one. Our guide to <a href="/post/how-to-show-up-in-ai-overviews-and-chatgpt">showing up in AI answers</a> covers how to write them.</p>
<h2>Step 3: Tie AI visits to leads</h2>
<p>Visits only matter if they turn into customers. Make sure form submissions, calls and booked appointments are tracked as key events in GA4, then compare conversion rates by channel. Many businesses find AI referrals are small in number but well qualified, because the person has already been told about you. Our <a href="/post/how-to-track-marketing-results">Click-2-Client tracking guide</a> walks through the setup.</p>
<h2>Step 4: Open Search Console's generative AI report</h2>
<p>Search Console now has a <a href="https://support.google.com/webmasters/answer/16984139" target="_blank" rel="noopener">generative AI performance report</a> just for AI Overviews and AI Mode. Google finished rolling it out worldwide on August 31, 2026. To read it:</p>
<ol>
<li>Open Search Console and pick your site.</li>
<li>In the left menu, open <strong>Performance</strong>, then <strong>Generative AI</strong>. If it isn't there, your site may not have enough impressions in AI features yet.</li>
<li>Turn on <strong>clicks</strong>, <strong>impressions</strong> and <strong>CTR</strong> above the chart.</li>
<li>Use the <strong>Pages</strong> tab to see which pages Google's AI links to. Those are the ones to keep current and to link to your services.</li>
<li>Compare the last 28 days with the 28 days before, so one odd day doesn't fool you.</li>
</ol>
<table>
<thead><tr><th>The report shows</th><th>It doesn't show</th></tr></thead>
<tbody>
<tr><td>Clicks, impressions and CTR from AI Overviews and AI Mode</td><td>The searches or questions people typed</td></tr>
<tr><td>Which pages were linked, by country, device and date</td><td>What the AI answer said about you</td></tr>
<tr><td>AI features in Google Search</td><td>The Gemini app, ChatGPT, Perplexity or Copilot</td></tr>
</tbody>
</table>
<p>For the searches themselves, go back to the regular performance report and watch for:</p>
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
<tr><td>GA4 AI Assistant or custom channel</td><td>Clicks from AI assistants and what they did next</td></tr>
<tr><td>Search Console generative AI report</td><td>Clicks and impressions from AI Overviews and AI Mode, by page</td></tr>
<tr><td>Form and call question</td><td>AI influence that left no digital trail</td></tr>
<tr><td>Monthly visibility check</td><td>Whether AI tools mention and recommend you</td></tr>
</tbody>
</table>
<h2>Rather have someone track it for you?</h2>
<p>Our <a href="/services/ai-search-optimization">AI search optimization service</a> sets up this tracking, checks what the AI tools say about you and improves the pages they should be quoting. Start with the free <a href="/aeo-readiness-score">AEO Readiness Score</a> to see where you stand.</p>
<p>Want to know what those leads are worth? Run the numbers in the <a href="/marketing-roi-calculator">Marketing ROI Calculator</a>. To get mentioned more often, read <a href="/post/how-to-show-up-in-ai-overviews-and-chatgpt">how to show up in AI Overviews and ChatGPT</a> and <a href="/post/what-is-geo-generative-engine-optimization">What Is GEO?</a>.</p>
