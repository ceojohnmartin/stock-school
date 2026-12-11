/* Stock School course content. To add a lesson: append an object to "lessons" with status "ready"
   (see README.md). Generated from the lesson notes, answer keys and hub pages. */
window.STOCK_SCHOOL={
 "course": {
  "summary": "Your day-trading course: narrated video lessons, each with a short summary and a quiz. Educational only, paper trading only, and no promise of profit.",
  "pathIntro": "Work down the list in order. Each lesson has a narrated video, what you'll learn, key takeaways and a 5-question quiz. Every lesson builds on the ones before it.",
  "startTitle": "Lesson 1 · The Three Numbers of Every Trade",
  "startText": "Watch the video, read the takeaways, then take the 5-question quiz. Your progress saves on this device.",
  "disclaimer": "Educational only. Paper trade first, keep a stop on every trade, and no promise of profit."
 },
 "lessons": [
  {
   "n": 1,
   "status": "ready",
   "title": "The Three Numbers of Every Trade",
   "short": "The Three Numbers of Every Trade",
   "unitCode": "A1",
   "unit": "Trading foundations",
   "duration": "12:34",
   "video": "videos/lesson01.mp4",
   "poster": "assets/img/lesson01_poster.jpg",
   "thumb": "assets/img/lesson01_thumb.jpg",
   "seconds": 754.4,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 74.7,
     "label": "PART 1",
     "title": "What a trade really is"
    },
    {
     "t": 168.6,
     "label": "PART 2",
     "title": "Profit and loss"
    },
    {
     "t": 199.4,
     "label": "PART 3",
     "title": "The three numbers"
    },
    {
     "t": 243.4,
     "label": "PART 4",
     "title": "Worked example · CRE · Dec 8, 2026"
    },
    {
     "t": 339,
     "label": "PART 5",
     "title": "Counterexample · FRSX · Dec 8, 2026"
    },
    {
     "t": 377.5,
     "label": "PART 6",
     "title": "What Ross teaches, and what he did"
    },
    {
     "t": 451.1,
     "label": "PART 7",
     "title": "Why the loss can be bigger"
    },
    {
     "t": 494.9,
     "label": "PART 8",
     "title": "Your account"
    },
    {
     "t": 550,
     "label": "PART 9",
     "title": "Five mistakes to catch"
    },
    {
     "t": 578.1,
     "label": "RECAP",
     "title": "The three numbers"
    },
    {
     "t": 597.7,
     "label": "QUIZ",
     "title": "Five questions"
    }
   ],
   "videoAbout": "Real CRE and FRSX charts from Dec 8 2026, and a 5-question quiz.",
   "learn": [
    "Tell position value, planned risk and actual possible loss apart.",
    "Size a trade from a stop and a risk budget, rounding down.",
    "See why your real loss can be bigger than your plan."
   ],
   "takeaways": [
    "Position value = shares × entry. Planned risk = shares × (entry − stop).",
    "Shares = risk budget ÷ (entry − stop), rounded down.",
    "Moving your stop farther away means you risk more, not the same.",
    "A stop is a plan, not a promise. On FRSX the plan was $12.30 and the simulated loss was $13.21.",
    "For a stock you own, the worst case is the whole position value."
   ],
   "extras": [],
   "quiz": [
    {
     "q": "You buy 250 shares at $4.00 with a stop at $3.80. Position value and planned risk?",
     "opts": [
      "$1,000 value · $50 risk",
      "$1,000 value · $1,000 risk",
      "$50 value · $1,000 risk"
     ],
     "ans": 0,
     "why": "250 × $4.00 = $1,000. 250 × ($4.00 − $3.80) = $50."
    },
    {
     "q": "Same trade. You move the stop to $3.60 and keep 250 shares. What happens?",
     "opts": [
      "Planned risk stays $50",
      "Planned risk doubles to $100",
      "Position value doubles"
     ],
     "ans": 1,
     "why": "250 × $0.40 = $100. Moving a stop farther away is a decision to risk more."
    },
    {
     "q": "Risk budget $15. Entry $2.50, stop $2.38. Most shares you can buy?",
     "opts": [
      "6 shares",
      "125 shares",
      "600 shares"
     ],
     "ans": 1,
     "why": "$15 ÷ $0.12 = 125 shares, a $312.50 position. Always round down."
    },
    {
     "q": "60 shares, entry $6.20, stop $6.00. It gaps and the stop fills at $5.94. Planned risk vs actual loss?",
     "opts": [
      "$12 planned · $12 actual",
      "$12 planned · $15.60 actual",
      "$15.60 planned · $12 actual"
     ],
     "ans": 1,
     "why": "Planned 60 × $0.20 = $12.00. Actual 60 × $0.26 = $15.60, before costs."
    },
    {
     "q": "True or false: with a $1,000 position and $50 planned risk, the most you can lose is $50.",
     "opts": [
      "True",
      "False"
     ],
     "ans": 1,
     "why": "False. $50 is the plan. Slippage, gaps and halts can push past it; the worst case for a stock you own is the full $1,000."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L01 (Dept A1) — How a stock trade works, and the three numbers of every trade</h1>\n<h2>1. Capability you should be able to demonstrate</h2>\n<p>Given shares, entry and stop, compute position value, planned risk and R; size a trade from a risk budget (rounding down), check it against buying power, and explain in writing why the actual loss can exceed the planned risk — using a real trade from our bot.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>None (first lesson). Leads to L02 (quotes, spread, order fills), H1 (sizing and R), J8 (sizing for our strategy).</p>\n<h2>3. Explanation</h2>\n<ul>\n<li>A share is a fractional ownership unit. A buy order transfers cash from you to a seller; shares move to you. Your broker routes the order to an exchange or market maker, which matches it.</li>\n<li>The number flashing on screen is usually the LAST trade (history). What you can trade at now is the QUOTE: the ASK (sellers) when you buy, the BID (buyers) when you sell. Investor.gov: \"the last-traded price is not necessarily the price at which a market order will be executed.\"</li>\n<li>Order types (investor.gov, Types of Orders): market = execution priority, no price guarantee; limit = price or better, may not fill; stop = becomes a market order once the stop price is reached, so the fill \"may differ from the stop price, especially in a fast-moving market\" (investor.gov glossary, Stop Order). A <em>marketable limit</em> is a limit priced through the quote (Ross's Webull hotkey: Ask + $0.10; study p. 10252).</li>\n<li>Long P&amp;L = (exit − entry) × shares. Unrealized while held; realized when sold.</li>\n<li><strong>The three numbers</strong>\n  1. Position value = shares × entry.\n  2. Planned risk = shares × (entry − stop). The amount you expect to lose if wrong AND the stop fills exactly at its price.\n  3. Actual possible loss ≥ planned risk: slippage, gaps, halts, no resting stop, extended hours. For a long stock the true worst case is the whole position value; if bought with borrowed buying power, that can exceed your cash.</li>\n<li>R = result ÷ planned risk. A +2R trade made twice what it planned to risk.</li>\n</ul>\n<h2>4. Worked example (real data, SIMULATED fills) — CRE, Tue Dec 8 2026, paper profile <code>ross_match</code></h2>\n<p>Source: server <code>~/ross-bot/logs/2026-12-08.log</code> lines 892/923; rules in <code>config/profiles.json</code> (base.risk, overlays.ross_match).</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Step</th>\n<th>Value</th>\n<th>Check</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Setup</td>\n<td>half-dollar break over 3.50, logged 07:53:06 ET (6:53 CT)</td>\n<td>log</td>\n</tr>\n<tr>\n<td>Entry / stop</td>\n<td>3.52 / 3.45 (low of last 2 candles)</td>\n<td>log</td>\n</tr>\n<tr>\n<td>Risk per share</td>\n<td>3.52 − 3.45 = 0.07</td>\n<td></td>\n</tr>\n<tr>\n<td>Risk budget</td>\n<td>full_risk_per_trade $50 × start_fraction 0.25 = $12.50</td>\n<td>profiles.json base.risk</td>\n</tr>\n<tr>\n<td>Shares</td>\n<td>12.50 ÷ 0.07 = 178.57 → round DOWN → 178</td>\n<td>log says 178 ✓</td>\n</tr>\n<tr>\n<td>Buying power</td>\n<td>$1,000 paper equity; no leverage under $5 → max position $1,000</td>\n<td>profiles.json base.account</td>\n</tr>\n<tr>\n<td>Position value</td>\n<td>178 × 3.52 = $626.56</td>\n<td>fits</td>\n</tr>\n<tr>\n<td>Planned risk</td>\n<td>178 × 0.07 = $12.46</td>\n<td></td>\n</tr>\n<tr>\n<td>Exit</td>\n<td>≈3.70 on \"decreasing_volume\", logged 08:02:05 ET (7:02 CT)</td>\n<td>log</td>\n</tr>\n<tr>\n<td>Gross</td>\n<td>178 × 0.18 = $32.04</td>\n<td></td>\n</tr>\n<tr>\n<td>Logged P&amp;L</td>\n<td>+$30.72 after simulated slippage + $0.0035/sh commission each side</td>\n<td>log</td>\n</tr>\n<tr>\n<td>R</td>\n<td>30.72 ÷ 12.46 = 2.47R</td>\n<td>log says 2.47R ✓</td>\n</tr>\n</tbody>\n</table></div>\n<p>CRE later traded as high as 3.92 (07:58 ET 1-min bar high). The exit rule gave up the top; that is a property of the rule, not an error.</p>\n<h2>5. Counterexample and limits — FRSX, same morning</h2>\n<p>Entry 41 @ 5.39, stop 5.09 (log line 870, 07:49:03 ET / 6:49 CT). Sizing: 12.50 ÷ 0.30 = 41.67 → 41. Planned risk 41 × 0.30 = $12.30. Exit on stop logged 07:52:04 ET: fill modeled ≈5.075 (stop slippage 0.3%) + commission → <strong>−$13.21 = −1.07R</strong>. Actual &gt; planned.\nLimits of this lesson: paper fills are a model, not broker fills; one day of trades proves nothing about edge; Webull's real fills, fees and margin treatment of the user's account are UNVERIFIED.</p>\n<h2>6. Ross's teaching and records on this topic (educator evidence, not proof)</h2>\n<ul>\n<li>Article (warriortrading.com/momentum-day-trading-strategy, \"Updated January 9, 2025\"): \"If I have a 20 cent stop and want to keep my max risk to $500 I'll take 2500 shares (2500 x .20 = 500).\" → risk-based sizing.</li>\n<li>RBNE slide: \"If I put $100k into a trade… I'm not risking $100k. Max loss is if it breaks below support\" (study pp. 10042–10097, 10359).</li>\n<li>But the 2026 Small Account hotkey sized by dollars: shares = floor(budget ÷ limit), $1,950 → $3,000 → $5,000 (p. 10252; F158 pp. 435–439). Allocation is not risk (F153).</li>\n<li>Losses beyond plan in his own screenshots: Day 2 biggest loser −36¢/share ≈3× a typical loss (F151 pp. 402–410); QXL Dec 3: a 6.03 sell filled 0 shares, exit averaged 5.66 (pp. 8771–8783); ANT Nov 19 #1: no resting stop, −$1,444.98 (pp. 7914, 7927); Webull capped QXL at 972 shares despite $22.6K buying power (p. 9141).</li>\n<li>All self-reported, gross, unaudited (FINAL_SUMMARY §14).</li>\n</ul>\n<h2>7. Common mistakes and how to detect them</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Mistake</th>\n<th>Detect it by</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Calling position value \"risk\"</td>\n<td>Your plan has no stop price written down</td>\n</tr>\n<tr>\n<td>Widening the stop without cutting shares</td>\n<td>Recompute shares × (entry − new stop); it went up</td>\n</tr>\n<tr>\n<td>Sizing from buying power</td>\n<td>Shares were chosen before the stop</td>\n</tr>\n<tr>\n<td>Assuming the stop fills at its price</td>\n<td>Journal shows actual loss &gt; planned on stopped trades</td>\n</tr>\n<tr>\n<td>Trusting a stop in premarket</td>\n<td>Check your broker's session rules (some brokers do not execute stop orders outside regular hours, e.g. study F129)</td>\n</tr>\n</tbody>\n</table></div>\n<h2>8. Guided practice (worked with hints)</h2>\n<p>G1. 400 shares at $2.80, stop $2.68. Value? Planned risk? (Hint: 0.12 per share.)\nG2. Budget $20, entry $5.10, stop $4.95. Shares? Value? (Hint: divide, then round down.)</p>\n<h2>Independent practice</h2>\n<p>P1. You have $985 cash, no margin. Entry $6.40, stop $6.25, budget $15. Shares by risk? Can you afford them? What limits you?\nP2. Entry $3.00 with 300 shares; the stock halts and reopens at $2.40. Your stop was $2.90. Planned vs actual loss?\nP3. A friend says \"I only risk $1,000 per trade\" and buys $1,000 of stock. Explain in two sentences what is wrong.</p>\n<h2>9. Assessment (video quiz Q1–Q5; answers in §10)</h2>\n<p>Q1 250 sh @ $4.00, stop $3.80: value &amp; risk? · Q2 stop moved to $3.60, 250 sh: what changes? · Q3 $15 budget, 2.50/2.38: max shares? · Q4 60 sh, 6.20/6.00, fill 5.94: planned vs actual? · Q5 T/F: $1,000 position, $50 planned → max loss $50.</p>\n<h2>10. Answer key (separate; attempt first)</h2>\n<ul>\n<li>G1: $1,120; $48. G2: 0.15/share → 133.3 → 133 sh; $678.30.</li>\n<li>P1: 15 ÷ 0.15 = 100 sh → $640 value ≤ $985 cash → affordable; the risk budget limits size, not cash. Acceptable alternative: fewer shares if spread/liquidity is poor.</li>\n<li>P2: planned 300 × 0.10 = $30; actual 300 × 0.60 = $180 (before costs) — 6× the plan.</li>\n<li>P3: $1,000 is the position value; the risk is shares × (entry − stop) and could be anything; worst case is the full $1,000.</li>\n<li>Q1 A ($1,000 / $50). Q2 B (risk doubles to $100). Q3 B (125 sh, $312.50). Q4 B ($12 planned / $15.60 actual). Q5 False.\n<strong>Rubric:</strong> each item = arithmetic (1) + correct concept named (1). Critical errors that require redo before L02: rounding shares UP; treating position value as risk; ignoring a gap/halt fill. Passing criterion (educational, not readiness): all 5 quiz items correct with work shown.</li>\n</ul>\n<h2>11. Remediation</h2>\n<ul>\n<li>Got Q1/Q3 wrong → redo §4 table by hand, then G1–G2.</li>\n<li>Got Q4/Q5 wrong → re-watch Part 7 (why the loss can beat the plan) and do P2.</li>\n<li>Got Q2 wrong → write the sentence \"moving the stop is a decision to risk more\" and recompute with three stops.</li>\n</ul>\n<h2>12. Reference sheet</h2>\n<p>Position value = shares × entry · Planned risk = shares × (entry − stop) · Shares = floor(risk budget ÷ (entry − stop)), then cap by cash/buying power, liquidity · R = P&amp;L ÷ planned risk · Long P&amp;L = (exit − entry) × shares − costs.</p>\n<h2>Sources</h2>\n<ul>\n<li>investor.gov Types of Orders: https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders (accessed Dec 9 2026)</li>\n<li>investor.gov glossary, Stop Order: https://www.investor.gov/introduction-investing/investing-basics/glossary/stop-order (accessed Dec 9 2026)</li>\n<li>FINRA Regulatory Notice 26-10 (published Apr 20 2026; effective Jun 4 2026; phase-in ends Oct 20 2027): https://www.finra.org/rules-guidance/notices/26-10 (accessed Dec 9 2026)</li>\n<li>Warrior Trading, \"Momentum Day Trading Strategies for Beginners\", updated Jan 9 2025 (educator material): https://www.warriortrading.com/momentum-day-trading-strategy/ (accessed Dec 9 2026)</li>\n<li>Bot: <code>~/ross-bot/logs/2026-12-08.log</code>, <code>config/profiles.json</code> (read-only); bars: <code>massive.bars_1m</code> CRE/FRSX 2026-12-08 (saved to <code>data/bars_2026-12-08.json</code>)</li>\n<li>Study: /workspace/ross_study/FINAL_SUMMARY.md §4–§6, §11–§14 (physical PDF page cites)</li>\n</ul>",
   "keyHtml": "<h1>L01 video quiz — answer key (separate)</h1>\n<p>Q1 A: 250 × $4.00 = $1,000 value; 250 × $0.20 = $50 planned risk.</p>\n<p>Q2 B: 250 × $0.40 = $100. Moving the stop farther is a decision to risk more.</p>\n<p>Q3 B: $15 ÷ $0.12 = 125 shares (position $312.50).</p>\n<p>Q4 B: planned 60 × $0.20 = $12.00; actual 60 × $0.26 = $15.60 (before costs).</p>\n<p>Q5 False: $50 is the plan; slippage, gaps and halts can exceed it; worst case for a long is the full $1,000.</p>\n<p>Critical errors to correct before L02: rounding shares up; calling position value \"risk\"; assuming the stop fills at its price.</p>"
  },
  {
   "n": 2,
   "status": "ready",
   "title": "Bid, Ask, Spread and How Orders Really Fill",
   "short": "Bid, Ask, Spread and How Orders Really Fill",
   "unitCode": "B1",
   "unit": "How markets operate",
   "duration": "13:25",
   "video": "videos/lesson02.mp4",
   "poster": "assets/img/lesson02_poster.jpg",
   "thumb": "assets/img/lesson02_thumb.jpg",
   "seconds": 805.1,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 69.2,
     "label": "PART 1",
     "title": "The quote: bid, ask, last"
    },
    {
     "t": 123.2,
     "label": "PART 2",
     "title": "The spread is a cost"
    },
    {
     "t": 177.3,
     "label": "PART 3",
     "title": "How each order type fills"
    },
    {
     "t": 231.9,
     "label": "PART 4",
     "title": "Stops on a fast stock · FRSX"
    },
    {
     "t": 270.3,
     "label": "DRILL",
     "title": "Decide before the reveal"
    },
    {
     "t": 300.8,
     "label": "PART 5",
     "title": "Fast small cap · QXL · Dec 3"
    },
    {
     "t": 348.8,
     "label": "PART 6",
     "title": "Ross's hotkeys vs our bot"
    },
    {
     "t": 413,
     "label": "PART 7",
     "title": "Webull sessions & stops premarket"
    },
    {
     "t": 479.3,
     "label": "PART 8",
     "title": "Check your own Webull account"
    },
    {
     "t": 566.1,
     "label": "PART 9",
     "title": "Per-stock leverage: the QXL 1/1 cap"
    },
    {
     "t": 614.3,
     "label": "PART 10",
     "title": "Five mistakes to catch"
    },
    {
     "t": 635.8,
     "label": "RECAP",
     "title": "Bid, ask, fills"
    },
    {
     "t": 653.7,
     "label": "QUIZ",
     "title": "Five questions"
    }
   ],
   "videoAbout": "Real tick-by-tick quotes and trades for QXL, FRSX and CRE, a decide-before-reveal drill and a 5-question quiz.",
   "learn": [
    "Read a quote: bid, ask, spread and the size at each.",
    "Predict how market, limit, stop and stop-limit orders fill.",
    "Know which orders and protections Webull allows in each session."
   ],
   "takeaways": [
    "A market buy fills at the ask, not at the last price. The last trade is history.",
    "The spread is a cost you pay the moment you fill. A 1¢ spread is 14% of a 7¢ risk.",
    "Our course guideline: if the spread is more than a quarter of your stop distance, use fewer shares or skip the trade.",
    "A limit order guarantees the price, not the fill. A print at your price is not your fill.",
    "On Webull, outside regular hours (8:30 AM–3:00 PM CT) only limit orders work, and stops don't trigger."
   ],
   "extras": [],
   "quiz": [
    {
     "q": "Quote $3.51 bid × $3.52 ask (400 shares at the ask). Last trade $3.53. You send a marketable buy for 100 shares. Most likely fill?",
     "opts": [
      "$3.51 (the bid)",
      "$3.52 (the ask)",
      "$3.53 (the last trade)"
     ],
     "ans": 1,
     "why": "You buy at the ask. The last trade is history."
    },
    {
     "q": "Spread 8¢. Your stop is 10¢ below entry. You buy at the ask. How much of your planned risk is gone the moment you fill?",
     "opts": [
      "8%",
      "20%",
      "80%"
     ],
     "ans": 2,
     "why": "8¢ ÷ 10¢ = 80%, if you had to sell at the bid right away."
    },
    {
     "q": "Regular hours. Ask side: 300 @ $5.00, then 500 @ $5.04. You send a buy limit for 600 @ $5.02. Nothing else changes. Result?",
     "opts": [
      "600 fill at $5.00",
      "300 fill at $5.00; 300 wait at $5.02",
      "600 fill at $5.04"
     ],
     "ans": 1,
     "why": "The limit caps the price. 300 fill at $5.00; the next seller ($5.04) is above your cap, so 300 wait: a partial fill."
    },
    {
     "q": "7:15 AM CT on Webull. You have a sell stop at $4.80 and the stock trades $4.70. What happens?",
     "opts": [
      "It sells at market",
      "It becomes a limit at $4.80",
      "Nothing: stops don't trigger premarket"
     ],
     "ans": 2,
     "why": "7:15 CT = 8:15 ET, premarket. Webull's docs say stop orders work only in regular hours. You have to sell it yourself."
    },
    {
     "q": "You have $985 in a Webull margin account. Can you use 4× leverage to buy $3,940 of stock?",
     "opts": [
      "Yes, 4 × $985",
      "No: leverage needs $2,000 margin equity",
      "Only after 9:30 AM ET"
     ],
     "ans": 1,
     "why": "FINRA and Webull require at least $2,000 of margin equity for any leverage. Below that, you buy with your own cash."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L02 (Dept B1): Bid, ask, spread, and how orders really fill on a fast small cap</h1>\n<p>Video: <code>/workspace/stock_school/Lesson02_Bid_Ask_Spread_and_Fills.mp4</code> (captions burned in; SRT alongside). Evidence labels: <strong>V</strong> = verified from a cited source or raw data opened while building this lesson · <strong>I</strong> = inference/teaching judgement · <strong>UNVERIFIED</strong> = not yet checked against your own account. Times are shown ET (exchange time) with CT (your time). Every fill labelled <em>SIMULATED</em> is from the paper bot's model, not a broker.</p>\n<h2>1. Capability you should be able to demonstrate</h2>\n<p>From a live quote (bid × size, ask × size, last), predict the fill price <strong>range</strong> for a market, limit, marketable-limit, stop and stop-limit order; express the spread as a % of your planned risk; and say which order types and protections work on Webull in each session (ET and CT). Also: read your own Webull account for cash/margin, day-trade limits, buying power, and per-stock leverage.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>L01 (position value, planned risk, actual possible loss). This lesson explains <em>where</em> the gap between planned risk and actual loss comes from: the quote, the spread, the speed of the tape, and session rules. Next in map order: A2 (who is on the other side of your order), then A3, then B2 (Level 2 / time &amp; sales).</p>\n<h2>3. Explanation</h2>\n<ul>\n<li><strong>Bid</strong> = highest price a buyer is currently waiting to pay. <strong>Ask/offer</strong> = lowest price a seller is waiting to take. <strong>Last</strong> = most recent trade (history). The <strong>NBBO</strong> is the best bid and best offer across all exchanges. (V: investor.gov, Types of Orders.)</li>\n<li><strong>You buy at the ask and sell at the bid</strong> when you want to trade <em>now</em>. Instantly round-tripping costs the <strong>spread</strong> (ask − bid) × shares, even if nothing moved. (I: arithmetic.)</li>\n<li><strong>Measure the spread against your risk per share, not against price.</strong> Spread ÷ (entry − stop). Course rule of thumb (I, our guideline, not an industry rule): if spread &gt; ¼ of stop distance, use fewer shares with a wider stop, or skip.</li>\n<li><strong>Market order</strong>: executes promptly at the best available prices; price not guaranteed; can \"walk the book\" (V: investor.gov). <strong>Limit order</strong>: your price or better; execution not guaranteed (V). <strong>Marketable limit</strong>: a limit priced through the current ask (buy) or bid (sell), so it acts now but cannot pay beyond the cap; whatever the cap can't reach stays open (partial fill) (I: standard definition, consistent with investor.gov's limit definition). <strong>Stop</strong>: becomes a market order once the stop price is reached; <strong>stop-limit</strong>: becomes a limit order, so it may not fill (V: investor.gov glossary).</li>\n<li><strong>A touch is not a fill.</strong> A print at your limit price does not mean your order executed; orders ahead of you in the queue fill first (V: investor.gov limit-order note; Ross examples PIXY/F235, DXR in your study).</li>\n<li><strong>Webull sessions (ET → CT)</strong> (V: Webull FAQ 10960, 10988): overnight 8:00 PM–4:00 AM ET (7:00 PM–3:00 AM CT, Sun–Thu); pre-market 4:00–9:30 AM ET (3:00–8:30 AM CT); regular 9:30 AM–4:00 PM ET (8:30 AM–3:00 PM CT); after-hours 4:00–8:00 PM ET (3:00–7:00 PM CT).</li>\n<li><strong>Extended hours on Webull: limit orders only</strong>; you must select extended hours on the order (V: FAQ 10953/10960). Overnight: \"Only LIMIT orders… Market, Stop, Stop Limit and Trailing Stop orders are not available\" (V: FAQ 10988). Reg NMS order protection does not apply outside regular hours, so prices can be worse and spreads wider (V: FAQ 10960).</li>\n<li><strong>Do stops work premarket? No (per Webull's own docs).</strong> Webull developer Trading API FAQ #7: \"Stop orders (STOP_LOSS and STOP_LOSS_LIMIT) work only in regular trading hours\" (V). Webull UK help (FAQ 1425): you can't place an extended-hours stop and \"any existing stop orders will not be triggered if a stop price is reached during extended hours\" (V, but UK entity). Webull Singapore lists some conditional orders in pre/post market. That is a <em>non-US</em> entity; don't apply it to a US account. <strong>UNVERIFIED for your exact app build: confirm on your own order ticket</strong> (try to set a stop with extended hours on in paper; the ticket should refuse or force RTH-only). Implication: premarket, your protection is a mental stop executed as a <strong>sell limit below the bid</strong> (e.g., Ross's Bid − $0.05 hotkey), or a software stop like our bot's.</li>\n</ul>\n<h2>4. Worked example (real data): CRE, Tue Dec 8 2026, 07:52:18 ET / 6:52:18 CT</h2>\n<p>Source: Massive SIP NBBO quotes + trades pulled read-only through the bot's data module (V), saved to <code>data/ticks_l2.json</code>.</p>\n<ul>\n<li>At 07:52:18.285 ET the NBBO went from $3.50 × $3.50 (locked) to <strong>$3.51 bid × 200 / $3.52 ask × 400</strong>. First trade ≥ $3.51 printed at the same millisecond (3 shares).</li>\n<li>Bot entry (SIMULATED, <code>ross_match</code>): buy-stop trigger $3.51, fill <strong>$3.52</strong>, 178 shares, stop $3.45 → risk 7¢/share ($12.46).</li>\n<li>Real check: the ask at trigger was $3.52 with 400 shares, enough for 178. A real marketable buy would most likely have filled $3.52, matching the model (V data, I inference about queue).</li>\n<li>Spread cost: 1¢ × 178 = $1.78 = <strong>14%</strong> of the $12.46 planned risk; at CRE's typical 2¢ spread later that morning it would be 29%.</li>\n<li>Activity: 07:51–07:54 ET: <strong>538</strong> NBBO changes and <strong>1,329</strong> trades (V).</li>\n<li>Within 10 s after the trigger, trades ranged $3.49–$3.51: the buyer at $3.52 was immediately 1–3¢ under water (V).</li>\n</ul>\n<h2>5. Counterexamples and limits</h2>\n<p><strong>FRSX, Dec 8, stop $5.09 (bot log, V):</strong> bid $5.25 at 07:51:53.802 ET → $5.09 at 07:51:55.747 (2 s). First trade ≤ $5.09 at <strong>07:51:55.750 ET (6:51:55.750 CT)</strong>. Bid after trigger: +0.5 s $5.08 · +2 s $5.06 · <strong>+3 s $5.02</strong> · +10 s $4.97 · +30 s $4.96 (V). Bot's SIMULATED stop fill ≈ $5.075. Planned risk 30¢/share (entry $5.39). A 3-second hesitation costs ~7¢/share (≈ ¼ of the risk). <strong>And at 6:51 AM CT this was premarket: a Webull stop order would not have triggered at all.</strong>\n<strong>QXL, Thu Dec 3 2026, news at 07:48:00 ET (6:48 CT) (V):</strong> NBBO before news $2.36 × $2.43. Widest quote 07:48:10.049: <strong>$2.62 × $3.28 (66¢)</strong>. At 07:48:22.480 one print of <strong>732 sh at $4.66</strong> while other prints in the same millisecond were $4.25–$4.43 (NBBO $4.27 × $4.66). Bid ~2 s later: $3.59; by 07:48:24 the NBBO was $3.14 × $3.15. Low after: <strong>$2.00 at 07:49:29.383</strong> (200 sh). Window 07:47:30–07:49:30: median spread 8¢ (2.77% of price), 90th percentile 31¢ (8.73%), 26 crossed quotes. Lesson: the candle high can be a single unlucky fill.\n<strong>Limits (I):</strong> two matching model-vs-tape checks are not a statistical validation; SIP timestamps are not your app's display time; Webull's displayed quote can lag; we have no Webull order-routing or fill data for your account.</p>\n<h2>6. Ross's teaching and records (educator evidence, not proof)</h2>\n<ul>\n<li>Webull hotkeys (your study p. 10252): Buy = limit at <strong>Ask + $0.10</strong>, dollar-size, TIF Day, Extended hours Yes, stop-loss unchecked. Sell (pp. 9944–9951) = limit at <strong>Bid − $0.05</strong>. Other exit offsets seen: bid − 10¢ (F91, F131), bid − 15¢ (F75); big account ask + 15¢ (F75) up to 30¢ (F227). (V for what the study shows.)</li>\n<li>Fill realities he records: a print at his limit without his fill (PIXY, F235); offers going unfilled (DXR −$982); pressed 4.42 filled 4.36; \"Cannot exceed buying power\" (F235); trades busted as clearly erroneous (POM, F165). Robinhood stops not executing in extended/overnight sessions (F129).</li>\n<li>QXL Dec 3: Webull per-symbol <strong>Intraday/Overnight Leverage 1/1</strong> capped him at <strong>972 shares</strong> despite ≈$22.6K buying power (p. 9141); Max Shares 1,190 on p. 10258; his Webull account showed \"Individual Margin\", NAV $2,000 / intraday BP $8,000 / overnight BP $4,000 (pp. 9727, 9911–9943).</li>\n</ul>\n<h2>7. Your Webull account: five checks (worksheet; fill in from YOUR screens)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>#</th>\n<th>Check</th>\n<th>Where (per Webull docs)</th>\n<th>What it means for ~$985</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n<td>Cash or margin</td>\n<td>Account name/type on the Account page (Ross's showed \"Individual Margin\")</td>\n<td>Determines GFV rules (cash) vs margin rules</td>\n</tr>\n<tr>\n<td>2</td>\n<td>PDT vs FINRA 26-10</td>\n<td>App: Webull logo → Detail → <strong>Day Trades Left</strong>; Desktop: Account → Account Details (FAQ 10954)</td>\n<td>Webull's pdt-info page: old PDT rule ended <strong>Jun 3 2026</strong>, new intraday margin rules from <strong>Jun 4 2026</strong>, no day-trade count. FAQ 10954 still shows the old 3-in-5 text (<strong>doc inconsistency</strong>). If a Day Trades Left counter limits you, ask Webull support (support@webull.com, +1 888 828 0618) which rule applies. <strong>UNVERIFIED</strong></td>\n</tr>\n<tr>\n<td>3</td>\n<td>Leverage</td>\n<td>Margin needs <strong>$2,000 margin equity</strong> (FAQ 10950; FINRA \"Understanding the New Intraday Margin Requirements\")</td>\n<td>Below $2,000 → <strong>no leverage</strong>; you trade your own cash only</td>\n</tr>\n<tr>\n<td>4</td>\n<td>Cash-account settlement</td>\n<td>FAQ 11160: stock trades settle next business day (if before 8 PM ET)</td>\n<td>Unlimited day trades with settled cash; selling a position bought with unsettled funds before they settle = <strong>Good Faith Violation</strong>; repeats restrict you to settled cash</td>\n</tr>\n<tr>\n<td>5</td>\n<td>Buying power</td>\n<td>FAQ 1117: Intraday BP = 4 × Margin Excess; Overnight BP = 2 × lesser of SMA/Margin Excess; open orders reserve BP; market orders before the open need 115% BP, +2% during regular hours</td>\n<td>For a cash account: settled + unsettled + eligible instant deposit (FAQ 11160)</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>Per-stock leverage:</strong> a <strong>$ icon</strong> on the quote page marks a marginable stock; tap it for max leverage (FAQ 10950). Required BP = trade ÷ leverage; a 100% requirement = no leverage; the order confirmation shows max shares (FAQ 1117). General long table (FAQ 559): over $5 → 50% initial / 25% maintenance / 25% day-trade; $3–$4.99 → 50/50/25; under $2.99 → 100/100/25; \"may change at any time without prior notice\"; individual symbols can be set higher (e.g., QXL 1/1).</p>\n<h2>8. Common mistakes and how to detect them</h2>\n<ol>\n<li>Treating LAST as your price → check: did you write bid <em>and</em> ask before the trade? 2. Ignoring spread when sizing → compute spread ÷ stop distance. 3. Trusting a stop order premarket → check the session (ET) before relying on any stop. 4. Calling a print at your limit a fill → check filled quantity in Orders, not the chart. 5. Assuming buying power is the same for every stock → read Max Shares on the ticket.</li>\n</ol>\n<h2>9. Guided practice (hints)</h2>\n<p>G1. NBBO $4.10 × $4.14. You'd buy at the ask with a stop at $4.00. Spread as % of risk? <em>Hint: risk/share = 4.14 − 4.00.</em>\nG2. Ask side: 300 @ $2.50, 200 @ $2.52, 500 @ $2.55. Buy limit 600 @ $2.53. Filled shares, average, unfilled? <em>Hint: stop at the first level above $2.53.</em></p>\n<h2>Independent practice</h2>\n<p>I1. FRSX: if you had frozen 10 s after the stop instead of 3 s, what would your 41-share loss from $5.39 have been at that bid (before costs)? Compare with the $12.30 plan.\nI2. It is 7:05 AM CT. Convert to ET, name the Webull session, list the order types you can use, and say whether a stop would trigger.\nI3. Cash account with $985 settled. Mon 7:30 AM CT you buy $900 and sell it at 8:10 AM CT. At 9:00 AM CT you buy $900 again using those sale proceeds and sell it at 10:00 AM CT. Violation? Which one, and why?\nI4. Account $2,000 margin equity, Intraday BP $8,000. Stock A: 4× allowed; Stock B: 1/1. Max $ position in each (ignoring open orders)?\nI5. Do the five-check worksheet (§7) on your own Webull app; write the exact labels you see.</p>\n<h2>10. Assessment</h2>\n<p>Video quiz Q1–Q5 (answers in <code>L02_quiz_answer_key.md</code>). Mastery = 5/5 with correct reasons; ≥4/5 → do the remediation item for the miss; ≤3/5 → re-watch Parts 2–4 and redo G1–G2.</p>\n<h2>11. Remediation</h2>\n<ul>\n<li>Missed spread math → redo G1 with spreads 1¢, 2¢, 5¢ against a 10¢ stop.</li>\n<li>Missed fills → draw a 3-level ladder and fill a market, limit and marketable limit by hand.</li>\n<li>Missed sessions/stops → write the session table from memory in ET and CT.</li>\n<li>Missed leverage → re-read §7 row 3 and the FAQ 559 table.</li>\n</ul>\n<h2>12. Reference sheet</h2>\n<p>Buy at ASK · sell at BID · spread% of risk = spread ÷ (entry − stop) · market = speed, no price guarantee · limit = price, no fill guarantee · marketable limit = both, capped (partial fills) · stop → market; stop-limit → limit · Webull ext. hours: limit only; stops don't trigger · premarket 4:00–9:30 ET = 3:00–8:30 CT · leverage needs $2,000 margin equity · check per-stock leverage ($ icon) and Max Shares.</p>\n<h2>Sources (accessed Dec 9 2026)</h2>\n<ul>\n<li>investor.gov, Types of Orders: https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders</li>\n<li>Webull FAQ 10960 Regular and Extended Hours Trading Sessions: https://www.webull.com/help/faq/10960 · FAQ 10953 How do I trade during extended hours?: https://www.webull.com/help/faq/10953 · FAQ 10988 All About Overnight Trading: https://www.webull.com/help/faq/10988-All-about-overnight-trading</li>\n<li>Webull Trading API FAQ (#7 stops regular hours only): https://developer.webull.com/apis/docs/trade-api/faq.md</li>\n<li>Webull UK, What is a Stop Order? (FAQ 1425): https://www.webull-uk.com/help/faq/1425</li>\n<li>Webull PDT change page: https://www.webull.com/pdt-info · Webull FAQ 10954 Day Trading Rules (older text): https://www.webull.com/help/faq/10954</li>\n<li>Webull FAQ 10950 General Margin Questions: https://www.webull.com/help/faq/10950 · FAQ 1117 Margin Buying Power: https://www.webull.com/help/faq/1117-Margin-Buying-Power · FAQ 559 Margin Maintenance Requirements: https://www.webull.com/help/faq/559 · FAQ 11160 Buying Power (cash, settlement, GFV): https://www.webull.com/help/faq/11160-Buying-Power</li>\n<li>FINRA, Understanding the New Intraday Margin Requirements: https://www.finra.org/investors/insights/intraday-margin-requirements · FINRA Regulatory Notice 26-10: https://www.finra.org/rules-guidance/notices/26-10</li>\n<li>Data: Massive SIP NBBO quotes &amp; trades (CRE/FRSX Dec 8, QXL Dec 3 2026) via the bot's read-only data module → <code>data/ticks_l2.json</code>; bot log/profiles (read-only).</li>\n<li>Study: /workspace/ross_study (pp. 9141, 9727, 9911–9951, 10252, 10258; F75, F91, F129, F131, F152, F165, F227, F235).</li>\n</ul>",
   "keyHtml": "<h1>L02 video quiz and practice: answer key (separate; attempt first)</h1>\n<p>Q1 B: $3.52, the ask (400 shares available covers 100). LAST $3.53 is history.</p>\n<p>Q2 C: 8¢ ÷ 10¢ = 80% of planned risk is gone if you had to exit at the bid.</p>\n<p>Q3 B: 300 fill at $5.00; next seller $5.04 is above the $5.02 cap, so 300 rest unfilled (partial fill).</p>\n<p>Q4 C: Nothing. 7:15 CT = 8:15 ET = pre-market; Webull docs: stops work only in regular hours / won't trigger in extended hours. Sell yourself with a limit below the bid.</p>\n<p>Q5 B: No. Leverage needs ≥ $2,000 margin equity (FINRA; Webull FAQ 10950). Below that you buy with your own cash.</p>\n<p>Drill (in video): $5.02 bid at stop + 3 s → 7¢/share worse (≈ ¼ of the 30¢ risk).</p>\n<p>G1: risk/share = $4.14 − $4.00 = 14¢; spread 4¢ → 4 ÷ 14 = 29% (over the ¼ guideline → fewer shares/wider stop or skip).</p>\n<p>G2: 300 @ $2.50 + 200 @ $2.52 = 500 filled; avg = ($750 + $504) ÷ 500 = $2.508; 100 rest unfilled at $2.53.</p>\n<p>I1: bid at +10 s = $4.97 → ($5.39 − $4.97) × 41 = $17.22 vs planned $12.30 (+40%), before costs.</p>\n<p>I2: 7:05 CT = 8:05 ET, pre-market; Webull: limit orders only (extended hours on); stop would NOT trigger.</p>\n<p>I3: Yes, a Good Faith Violation: the 9:00 buy used unsettled proceeds of the 8:10 sale (settle next business day), and you sold it before those funds settled.</p>\n<p>I4: A: up to $8,000 (4×); B: 1/1 means 100% requirement, so ≈ $2,000 (margin excess × 1). The ticket's Max Shares is the authority.</p>\n<p>I5 rubric: 5 items recorded with exact screen labels (2 pts each): account type; Day Trades Left present/absent; leverage status vs $2,000; settlement/GFV status (cash) or Intraday/Overnight BP (margin); one stock's $-icon leverage and ticket Max Shares. 8+/10 = pass.</p>\n<p>Critical errors before L03: treating LAST as fill price; assuming stops protect premarket; assuming buying power applies equally to every stock.</p>"
  },
  {
   "n": 3,
   "status": "ready",
   "title": "Who Is on the Other Side of Your Order?",
   "short": "Who Is on the Other Side of Your Order?",
   "unitCode": "A2",
   "unit": "Trading foundations",
   "duration": "8:39",
   "video": "videos/lesson03.mp4",
   "poster": "assets/img/lesson03_poster.jpg",
   "thumb": "assets/img/lesson03_thumb.jpg",
   "seconds": 518.5,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 46.4,
     "label": "PART 1",
     "title": "Stock, ETF, index"
    },
    {
     "t": 76.3,
     "label": "PART 2",
     "title": "The path of your order"
    },
    {
     "t": 122.1,
     "label": "PART 3",
     "title": "Where CRE really traded"
    },
    {
     "t": 166.6,
     "label": "PART 4",
     "title": "The sub-penny clue"
    },
    {
     "t": 205.4,
     "label": "PART 5",
     "title": "Market makers & payment for order flow"
    },
    {
     "t": 245.3,
     "label": "PART 6",
     "title": "Where Webull sends orders"
    },
    {
     "t": 294.5,
     "label": "DRILL",
     "title": "Decide before the reveal"
    },
    {
     "t": 329.2,
     "label": "PART 7",
     "title": "What you can do"
    },
    {
     "t": 360.8,
     "label": "PART 8",
     "title": "Four mistakes to catch"
    },
    {
     "t": 382.4,
     "label": "RECAP",
     "title": "The other side"
    },
    {
     "t": 406.5,
     "label": "QUIZ",
     "title": "Five questions"
    }
   ],
   "videoAbout": "Real CRE time and sales by venue, the order-routing path, sub-penny prints, market makers, and Webull's Rule 606 routing report.",
   "learn": [
    "Trace an order from your app to where it fills.",
    "Tell an exchange, a dark pool and a wholesaler apart.",
    "Explain payment for order flow and where Webull discloses it."
   ],
   "takeaways": [
    "Your broker decides where your order goes. Your app doesn't connect to the market directly.",
    "On CRE, Dec 8, 6:00–8:30 AM CT, 61.1% of 13.2M shares traded off-exchange.",
    "Rule 612 bans sub-penny quotes on exchanges for stocks of $1 or more, so a sub-penny print is a strong clue the trade happened off-exchange.",
    "In payment for order flow, the market maker pays your broker for your orders.",
    "Under Rule 606(b) you can ask your broker where your orders went over the last six months."
   ],
   "extras": [],
   "quiz": [
    {
     "q": "Can you buy the S&P 500 index itself?",
     "opts": [
      "Yes, on any exchange",
      "No: buy a fund (e.g. an ETF) that tracks it",
      "Only in a margin account"
     ],
     "ans": 1,
     "why": "An index is a measurement. You buy a fund that tracks it."
    },
    {
     "q": "A $3.50 stock prints at $3.4978. Where did that trade most likely happen?",
     "opts": [
      "On Nasdaq's displayed quote",
      "Off-exchange, reported to a FINRA TRF",
      "It must be an error"
     ],
     "ans": 1,
     "why": "SEC Rule 612 bars sub-penny quotes on exchanges for stocks of $1 or more. 98% of CRE's sub-penny prints were off-exchange."
    },
    {
     "q": "In payment for order flow, who pays whom?",
     "opts": [
      "The market maker pays the broker",
      "The broker pays the market maker",
      "You pay the exchange"
     ],
     "ans": 0,
     "why": "The market maker pays your broker for routing orders to it."
    },
    {
     "q": "CRE, Dec 8, 6:00–8:30 AM CT: what share of volume traded off-exchange?",
     "opts": [
      "About 5%",
      "About 25%",
      "About 61%"
     ],
     "ans": 2,
     "why": "61.1% of 13.2M shares were reported to FINRA trade reporting facilities."
    },
    {
     "q": "You want to know where Webull sent YOUR orders. What can you ask for?",
     "opts": [
      "Nothing: it's secret",
      "A Rule 606(b) report (last 6 months)",
      "Your 1099 tax form"
     ],
     "ans": 1,
     "why": "Under Rule 606(b), a broker must tell you on request where your orders went over the past six months."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L03 (Dept A2): Stocks, ETFs, indexes, exchanges, brokers, market makers: who is on the other side of your order</h1>\n<p>Video: <code>/workspace/stock_school/Lesson03_Who_Is_on_the_Other_Side.mp4</code> (captions burned in; SRT alongside). Labels: <strong>V</strong> verified from cited source/raw data · <strong>I</strong> inference · <strong>UNVERIFIED</strong>. Times ET with CT. Bot fills are SIMULATED and never appear on the public tape.</p>\n<h2>1. Capability</h2>\n<p>Trace the path of an order from your app to an execution venue; tell an exchange, an ATS/dark pool and a wholesaler apart; read venue clues on time &amp; sales (TRF prints, sub-penny prices); explain payment for order flow and where Webull discloses it; and know you can request your own routing report.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>L01 (three numbers), L02 (bid/ask/spread, fills). This lesson explains <em>who</em> filled you. Next in map order: A3 (long/short, realized/unrealized P&amp;L, equity, buying power), then B2 (Level 2, time &amp; sales).</p>\n<h2>3. Explanation</h2>\n<ul>\n<li><strong>Stock</strong> = ownership share in one company. <strong>ETF</strong> = a fund holding many investments whose shares trade on an exchange like a stock. <strong>Index</strong> = a measurement of a group of securities; you can't buy it directly, you buy a fund that tracks it (V: investor.gov glossary: ETF, Market Index, Index Fund).</li>\n<li><strong>Routing:</strong> your app sends the order to your broker, which decides where to send it; you don't connect to the market directly (V: investor.gov \"Executing an Order\"; FINRA \"Where Do Stocks Trade?\").</li>\n<li><strong>Venues</strong> (V: FINRA): <em>exchanges</em> (registered, SROs, \"lit\": public quotes); <em>ATSs</em> (match multiple buyers and sellers, not exchanges; \"dark pools\" are ATSs without public quotes); <em>wholesalers</em> (broker-dealers acting as market makers for other brokers' orders, executing or re-routing them); single-dealer platforms. All trades are reported; listed-stock off-exchange trades go to a <strong>FINRA Trade Reporting Facility (TRF)</strong> and appear on the consolidated tape.</li>\n<li><strong>Market maker:</strong> a firm that stands ready to buy or sell at publicly quoted prices (V: investor.gov). It aims to earn the spread (I). In fast news spikes, market makers widen or pull quotes (I; consistent with QXL's 66¢ NBBO in L02).</li>\n<li><strong>Payment for order flow (PFOF):</strong> some market makers pay brokers for routing orders to them (V: investor.gov). Brokers still owe <strong>best execution</strong> and must consider price improvement (V: investor.gov). <strong>Price improvement</strong> = an execution better than the current quote; an opportunity, not a guarantee (V).</li>\n<li><strong>Sub-penny rule:</strong> SEC Rule 612 (17 CFR 242.612) bars exchanges, ATSs, brokers and vendors from displaying or accepting quotes/orders in increments below the minimum (generally $0.01; $0.005 for some tight-spread stocks) for prices ≥ $1.00 (V). Off-exchange executions can still print at sub-penny prices (V: data below shows it).</li>\n<li><strong>Your rights:</strong> Rule 606(a) quarterly public routing report; <strong>Rule 606(b)</strong>: on request, the venues your orders were routed to in the prior six months, directed vs non-directed, and execution times (V: Webull Rule 606/607 disclosure PDF).</li>\n</ul>\n<h2>4. Worked example (real data): CRE, Dec 8 2026 (Massive SIP trades with exchange and TRF ids, V)</h2>\n<ul>\n<li>07:52:18.285 ET (6:52:18.285 CT): <strong>26</strong> real prints in one millisecond: NYSE Arca 9, FINRA TRF 7, Cboe EDGX 7, Nasdaq 2, Members Exchange 1. TRF prints included sub-penny prices $3.4978 (1,100 sh) and $3.4979 (700, 200 sh).</li>\n<li>07:00–09:30 ET (6:00–8:30 CT): 119,468 trades, 13.16M shares, 17 reporting venues. Share of volume: <strong>off-exchange (FINRA TRF) 61.1%</strong>, NYSE Arca 17.5%, Cboe EDGX 11.5%, Members Exchange 3.1%, Nasdaq 2.2%, Cboe BZX 1.7%, MIAX Pearl 1.3%, Cboe EDGA 0.5%.</li>\n<li>09:30–11:00 ET: 63.4% off-exchange. QXL news window (Dec 3, 07:47:30–07:49:30 ET): 43.2% off-exchange, 13 venues.</li>\n<li>Sub-penny: CRE 07:00–09:30 ET 31,894 sub-penny prints, 31,262 (98.0%) off-exchange. Odd lots (&lt;100 sh) were 67.2% of CRE's pre-open trades.</li>\n</ul>\n<h2>5. Counterexample and limits</h2>\n<ul>\n<li>QXL's $4.66 one-print high (07:48:22.480 ET, 732 sh) printed on <strong>Nasdaq</strong>, a lit exchange, condition Form T (extended hours), no TRF id (V). Outliers are not only \"dark\"; thin premarket books can be swept on exchanges (I).</li>\n<li>A few exchange prints are sub-penny too (632 of 31,894 in CRE's pre-open), e.g., midpoint executions (I), so sub-penny is a strong clue, not proof.</li>\n<li>We can't see which broker or customer was on the other side of any print; the tape shows venue, price, size, time, conditions only.</li>\n</ul>\n<h2>6. Webull's routing disclosure (primary source)</h2>\n<p>Webull Financial LLC Q3 2026 Rule 606 report (generated Oct 23 2026; public.s3.com/rule606/webull, V). September 2026, stocks outside the S&amp;P 500: non-directed orders = market 12.12%, marketable limit 21.30%, non-marketable limit 56.12%. Venues (% of non-directed orders / % of market orders): Citadel Securities 28.31 / 42.95; Hudson River Trading 25.65 / 35.54; Virtu Americas 23.45 / 16.02; Cboe EDGX 10.79 / 0.00; MEMX 7.09 / 0.00. Material aspects: wholesalers pay Webull <strong>13% of the NBBO spread</strong> for market/marketable-limit orders in regular hours; up to <strong>$0.0035/sh</strong> for non-marketable limits ≥ $1; up to <strong>$0.0026/sh</strong> for market/marketable-limit orders ≥ $1 in extended hours; \"Webull does not receive payment for orders executed between 8:00 p.m. and 4:00 a.m. ET\" (stated in the Virtu section). Same rate for all market makers per flow type (V). Example (I, arithmetic): 178 sh × $0.0026 = $0.46; 178 × 13% × $0.02 = $0.46.</p>\n<h2>7. Common mistakes and detection</h2>\n<ol>\n<li>\"My app connects me to Nasdaq\": check the 606 report: most of your orders go to wholesalers. 2. \"I bought the S&amp;P 500\": you bought a fund; check the ticker's fund name. 3. Treating every print as a price you could have traded: look for TRF/sub-penny. 4. \"Zero commission = zero cost\": spread, price improvement (or lack), and PFOF are still part of the economics.</li>\n</ol>\n<h2>8. Guided practice</h2>\n<p>G1. Classify: (a) $2.7787 × 300 TRF; (b) $2.81 × 100 NYSE Arca; (c) $4.66 × 732 Nasdaq. Which are lit-exchange prints? Which most likely came from a wholesaler or ATS? <em>Hint: TRF id and sub-penny.</em>\nG2. Using the Q3 2026 report: what share of Webull market orders in non-S&amp;P 500 stocks went to Citadel, HRT and Virtu combined in September 2026?</p>\n<h2>Independent practice</h2>\n<p>I1. In one or two sentences each, define exchange, ATS, dark pool, wholesaler, TRF.\nI2. You buy 500 shares at a $5.00 ask, and a wholesaler fills you at $4.9985. How much price improvement did you get in dollars? Under Webull's regular-hours terms, if the NBBO spread was 2¢, about how much PFOF would Webull receive?\nI3. Write the request you would send Webull support asking for your Rule 606(b) report (don't send it; draft only).</p>\n<h2>9. Assessment</h2>\n<p>Video quiz Q1–Q5; answers in <code>L03_quiz_answer_key.md</code>. Mastery 5/5 with reasons.</p>\n<h2>10. Remediation</h2>\n<p>Missed venues → redraw the routing chain from memory. Missed sub-penny → re-read §3 Rule 612 and §5 limits. Missed PFOF → re-read §6 and redo I2.</p>\n<h2>11. Reference sheet</h2>\n<p>Stock = company · ETF = fund that trades like a stock · index = measurement · broker routes → exchange (lit) / ATS (dark pool if no quotes) / wholesaler (market maker) · off-exchange trades reported via FINRA TRF · Rule 612: no sub-penny quotes ≥ $1 · PFOF: market maker pays broker; disclosed in 606 · Rule 606(b): your own routing, last 6 months.</p>\n<h2>Sources (accessed Dec 9 2026)</h2>\n<ul>\n<li>FINRA, Where Do Stocks Trade? (Sep 28 2023; updated Jul 17 2024): https://www.finra.org/investors/insights/where-do-stocks-trade</li>\n<li>investor.gov, Executing an Order: https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order</li>\n<li>investor.gov glossary: Market Makers https://www.investor.gov/introduction-investing/investing-basics/glossary/market-makers · ETF https://www.investor.gov/introduction-investing/investing-basics/glossary/exchange-traded-fund-etf · Market Index https://www.investor.gov/introduction-investing/investing-basics/glossary/market-index · Index Fund https://www.investor.gov/introduction-investing/investing-basics/glossary/index-fund</li>\n<li>17 CFR 242.612 (Rule 612), via Cornell LII: https://www.law.cornell.edu/cfr/text/17/242.612</li>\n<li>Webull, Disclosure of Payment for Order Flow and Order Routing Information (Rule 606 and 607): https://pic.webull.com/PDFs/Disclosure%20of%20Payment%20for%20Order%20flow%20and%20Order%20Routing%20Information%20(Rule%20606%20and%20607).pdf</li>\n<li>Webull Q3 2026 Rule 606 report: https://public.s3.com/rule606/webull/289063_606_NMS_2026_Q3_WBUL.zip</li>\n<li>Data: Massive SIP trades + reference exchanges/conditions via bot (read-only) → <code>data/ticks_l3.json</code>.</li>\n</ul>",
   "keyHtml": "<h1>L03 video quiz and practice: answer key (separate; attempt first)</h1>\n<p>Q1 B: No; an index is a measurement. Buy a fund (e.g., an ETF) that tracks it.</p>\n<p>Q2 B: Off-exchange, reported to a FINRA TRF. Rule 612 bars sub-penny quotes ≥ $1 on exchanges; 98% of CRE's sub-penny prints were off-exchange.</p>\n<p>Q3 A: The market maker pays the broker for routing orders to it.</p>\n<p>Q4 C: About 61% (61.1% of 13.16M shares, 7:00–9:30 ET).</p>\n<p>Q5 B: A Rule 606(b) report: venues for your orders over the prior six months.</p>\n<p>Drill: A, Nasdaq (lit exchange), 732 sh, Form T/extended hours.</p>\n<p>G1: (b) and (c) are lit-exchange prints; (a) TRF + sub-penny → most likely wholesaler/ATS.</p>\n<p>G2: 42.95 + 35.54 + 16.02 = 94.51% of market orders.</p>\n<p>I2: improvement = 500 × ($5.00 − $4.9985) = $0.75. PFOF ≈ 500 × 13% × $0.02 = $1.30 (regular hours; the report states the rate, not per-trade receipts).</p>\n<p>I3 rubric: names account (no account number in shared docs), cites Rule 606(b), asks for venues, directed vs non-directed, and execution times for the prior six months. Draft only.</p>"
  },
  {
   "n": 4,
   "status": "ready",
   "title": "Long & Short, P&L, Equity & Buying Power",
   "short": "Long & Short, P&L, Equity & Buying Power",
   "unitCode": "A3",
   "unit": "Trading foundations",
   "duration": "13:44",
   "video": "videos/lesson04.mp4",
   "poster": "assets/img/lesson04_poster.jpg",
   "thumb": "assets/img/lesson04_thumb.jpg",
   "seconds": 824.2,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 36.1,
     "label": "PART 1",
     "title": "Long and short"
    },
    {
     "t": 81.5,
     "label": "PART 2",
     "title": "A short, on real quotes"
    },
    {
     "t": 138.5,
     "label": "PART 3",
     "title": "What shorting requires"
    },
    {
     "t": 188.6,
     "label": "PART 4",
     "title": "Investing vs trading"
    },
    {
     "t": 239.8,
     "label": "PART 5",
     "title": "Unrealized vs realized"
    },
    {
     "t": 317.8,
     "label": "PART 6",
     "title": "A whole morning of P&L"
    },
    {
     "t": 379.4,
     "label": "PART 7",
     "title": "Account equity"
    },
    {
     "t": 437.6,
     "label": "PART 8",
     "title": "Leverage cuts both ways"
    },
    {
     "t": 477.8,
     "label": "PART 9",
     "title": "Buying power"
    },
    {
     "t": 549.9,
     "label": "PART 10",
     "title": "Same trades, different account"
    },
    {
     "t": 596.3,
     "label": "DRILL",
     "title": "Decide before the reveal"
    },
    {
     "t": 646.9,
     "label": "PART 11",
     "title": "Five mistakes to catch"
    },
    {
     "t": 673.5,
     "label": "RECAP",
     "title": "The money words"
    },
    {
     "t": 697.1,
     "label": "QUIZ",
     "title": "Five questions"
    }
   ],
   "videoAbout": "A live replay of the bot's real CRE trade showing unrealized vs realized P&L, a hypothetical QXL short on real quotes, the bot's Dec 8 equity marked every minute, buying power, a leverage example, a drill and a 5-question quiz.",
   "learn": [
    "Compute long and short P&L.",
    "Tell unrealized (open) P&L from realized P&L, and gross from net.",
    "Explain what buying power and equity are, and what they aren't."
   ],
   "takeaways": [
    "Open P&L is only a mark. It becomes real when you close. The bot's CRE trade showed +$71.20 at one print and was booked at +$30.72 after fees.",
    "Long P&L = (exit − entry) × shares. Short P&L = (entry − exit) × shares, and a short's loss has no ceiling.",
    "Webull gives no leverage below $2,000 of margin equity, so at about $985 you trade your own cash.",
    "Leverage multiplies the % move: $2,000 buying $8,000 of stock loses 40% of the account on a 10% drop.",
    "The same five trades gave +$6.86, −$1,241.69 or −$23.18 depending on size. Size, not the trades, made the difference."
   ],
   "extras": [],
   "quiz": [
    {
     "q": "You short 100 shares at $5.00 and buy them back at $5.40. What is your P&L before fees?",
     "opts": [
      "+$40",
      "−$40",
      "−$540"
     ],
     "ans": 1,
     "why": "Short P&L = (entry − exit) × shares = ($5.00 − $5.40) × 100 = −$40."
    },
    {
     "q": "You're long 178 shares at $3.52 and the last price is $3.80. What does Webull show as Open P&L?",
     "opts": [
      "+$49.84",
      "+$676.40",
      "$0 until you sell"
     ],
     "ans": 0,
     "why": "($3.80 − $3.52) × 178 = +$49.84. It's a mark: you'd actually sell at the bid."
    },
    {
     "q": "Which number changes only when a trade closes?",
     "opts": [
      "Unrealized P&L",
      "Realized P&L",
      "Account equity"
     ],
     "ans": 1,
     "why": "Realized P&L steps at each close. Unrealized P&L and equity move with every price change."
    },
    {
     "q": "Your Webull margin equity is $1,500. What is your intraday buying power?",
     "opts": [
      "4× = $6,000",
      "2× = $3,000",
      "No leverage: about your cash"
     ],
     "ans": 2,
     "why": "Webull needs $2,000 of margin equity before it gives any leverage (FAQ 10950, 1117)."
    },
    {
     "q": "$2,000 of equity buys $8,000 of stock. The stock falls 10%. How much of the account is lost?",
     "opts": [
      "10%",
      "40%",
      "4%"
     ],
     "ans": 1,
     "why": "$8,000 × 10% = $800, which is 40% of $2,000. Leverage multiplies the % move."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L04 (Dept A3): Long and short, investing vs trading, realized vs unrealized P&amp;L, account equity, buying power</h1>\n<p>Video: <code>/workspace/stock_school/Lesson04_Long_Short_PnL_Equity_Buying_Power.mp4</code> (captions burned in; SRT alongside). Labels: <strong>V</strong> verified from cited source/raw data · <strong>I</strong> inference · <strong>EXAMPLE</strong> made-up numbers · <strong>UNVERIFIED</strong>. Times ET with CT. Bot fills are SIMULATED (paper) and never appear on the public tape.</p>\n<h2>1. Capability</h2>\n<p>Compute long and short P&L; tell unrealized (open) P&amp;L from realized P&amp;L, gross from net; compute account equity in a cash account and in a margin account at any moment (realized + unrealized); explain what buying power is and is not; size a trade from risk and name buying power as the ceiling; explain why the same trades give different P&amp;L at different sizes.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>L01 (position value vs planned risk), L02 (you buy at the ask, sell at the bid; Webull's $2,000 margin minimum), L03 (venues). Next in map order: <strong>B2</strong> (Level 1 vs Level 2, order book, time &amp; sales, hidden liquidity), then B3. C1 (cash vs margin, settlement) builds on this lesson.</p>\n<h2>3. Explanation</h2>\n<ul>\n<li><strong>Long:</strong> buy first, sell later. P&amp;L = (exit − entry) × shares. Worst case: the stock goes to $0 and you lose what you paid (V: SEC Investor Bulletin \"An Introduction to Short Sales\").</li>\n<li><strong>Short:</strong> borrow shares, sell them now, buy them back later to return them. P&amp;L = (entry − exit) × shares. \"Shorting a stock leaves an investor open to the possibility of unlimited losses, since a stock can theoretically keep rising indefinitely\" (V: same bulletin; SEC \"Key Points About Regulation SHO\"). Brokers must have borrowed, arranged to borrow, or have reasonable grounds to believe the shares can be borrowed (V: 17 CFR 242.203(b)).</li>\n<li><strong>Shorting on Webull</strong> (V: Webull FAQ 253): margin account; margin equity ≥ $2,000 (excludes options and pending deposits); stock must be shortable (blue down-arrow icon); maintenance requirement with a $5/share minimum. Hard-to-borrow (V: FAQ 505): daily borrow fee; the lender can recall shares and the clearing firm (Apex) may close the short at the current market price; you owe dividends to the lender.</li>\n<li><strong>SEC Rule 201 (short-sale circuit breaker):</strong> if a stock falls ≥ 10% from the prior day's close, short sales may not be executed or displayed at or below the current national best bid for the rest of that day and the next trading day (V: 17 CFR 242.201; SEC Rule 201 FAQ).</li>\n<li><strong>For this learner:</strong> real account ≈ $985 &lt; $2,000 → no margin, no shorting on Webull. Ross's IPO course slide lists shorts among what beginners should avoid (V: ross_study FINAL_SUMMARY line 109). Our bot's engine only opens long positions (V: rossbot/engine.py read-only).</li>\n<li><strong>Investing vs trading:</strong> an investor holds part of a business for months or years (I: general definition); a day trader holds for seconds or minutes. investor.gov: day trading \"is extremely risky and can result in substantial financial losses in a very short period of time\" (V: investor.gov glossary \"Day Trading\"). Our bot enters until and flattens at 11:00 ET (10:00 CT) (V: profiles.json session).</li>\n<li><strong>Unrealized (Open) P&amp;L:</strong> Webull: \"(Last Price − Average Cost Basis) × Number of shares\"; it can differ from the price you'd actually get in fast or thin markets (V: Webull FAQ 10691). For a short: (entry − last) × shares (V: Webull SG FAQ 1508). You sell at the bid, so a mark at the last price overstates what you'd get (I, from L02).</li>\n<li><strong>Realized P&amp;L:</strong> fixed when the position closes. Net = gross − fees. The bot models $0.0035/share each way (V: profiles.json base.orders.commission_per_share; a model, not Webull's price list; Webull advertises $0 commission on US stocks with regulatory fees on sells — check your own confirmations).</li>\n<li><strong>Webull Day's P&amp;L:</strong> \"Today's Sell Value − Today's Purchase Value + Current Market Value − Previous Close Market Value − Today's Transfers\"; open and close same day → Day's P&amp;L = realized P&L; bought today and still held → Day's P&amp;L = Open P&amp;L (V: FAQ 10691).</li>\n<li><strong>Account equity:</strong> cash account: cash + market value of positions (I: standard definition). Margin account: \"the value of your securities less how much you owe to your brokerage firm\" (V: investor.gov \"Understanding Margin Accounts\"). FINRA: maintenance generally ≥ 25% of long market value; house rules can be higher; a firm isn't required to notify you before selling to meet a call (V: FINRA \"Margin Calls\", \"Investing with Borrowed Funds\").</li>\n<li><strong>Buying power:</strong> the most your broker lets you buy now. Webull margin ≥ $2,000: intraday BP = 4 × margin excess; overnight 2 × lesser of SMA / margin excess; open orders reserve BP; per-stock requirements can be higher (V: FAQ 1117, 10950; covered in L02). Below $2,000: no leverage (V: FAQ 10950). Ross's QXL ticket: per-symbol leverage 1/1 capped him at 972 shares with ≈ $22.6K BP (V: study p. 9141).</li>\n</ul>\n<h2>4. Worked example (real data): the bot's CRE trade, Dec 8 2026 (ross_match, $1,000 paper; fills SIMULATED)</h2>\n<ul>\n<li>Entry: buy-stop over $3.50, filled 178 sh @ $3.52 on the 07:52 ET bar (6:52 CT); stop $3.45 (V: ledger). Size = risk $12.50 (quarter of $50) ÷ $0.07 = 178 (V).</li>\n<li>Open P&amp;L at each 1-min close (Massive bars, V): 07:53 ET (6:53 CT) $3.49 → <strong>−$5.34</strong>; 07:58 ET (6:58 CT) high $3.92 → <strong>+$71.20</strong> at that single high; close $3.8003 → <strong>+$49.89</strong>; 08:00 ET close $3.63 → +$19.58.</li>\n<li>Exit: decreasing-volume rule, 08:01 ET bar (7:01 CT) @ $3.6996. Gross (3.6996 − 3.52) × 178 = <strong>+$31.97</strong>; fees 2 × 178 × $0.0035 = <strong>$1.25</strong>; net <strong>+$30.72</strong> (2.47R) (V: ledger, recomputed).</li>\n<li>Peak mark +$71.20 vs realized +$30.72: unrealized profit is a mark, not money.</li>\n</ul>\n<h2>5. The whole morning (real; ross_match Dec 8)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>#</th>\n<th>Trade (ET entry–exit)</th>\n<th>Shares @ entry → exit</th>\n<th>Net P&amp;L</th>\n<th>Fees</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n<td>CRE 07:21–07:33</td>\n<td>65 @ 3.70 → 3.5879</td>\n<td>−$7.74</td>\n<td>$0.46</td>\n</tr>\n<tr>\n<td>2</td>\n<td>FRSX 07:48–07:51</td>\n<td>41 @ 5.39 → 5.0747 (stop)</td>\n<td>−$13.21</td>\n<td>$0.29</td>\n</tr>\n<tr>\n<td>3</td>\n<td>CRE 07:52–08:01</td>\n<td>178 @ 3.52 → 3.6996</td>\n<td>+$30.72</td>\n<td>$1.25</td>\n</tr>\n<tr>\n<td>4</td>\n<td>CRE 08:22–08:27</td>\n<td>113 @ 3.65 → 3.6107</td>\n<td>−$5.23</td>\n<td>$0.79</td>\n</tr>\n<tr>\n<td>5</td>\n<td>CRE 08:42–08:47</td>\n<td>73 @ 3.67 → 3.7088</td>\n<td>+$2.32</td>\n<td>$0.51</td>\n</tr>\n</tbody>\n</table></div>\n<p>Realized day <strong>+$6.86</strong>, 2 W / 3 L. Equity marked at each 1-min close (start $1,000 + realized + unrealized): low <strong>$973.71</strong> at 07:53 ET (6:53 CT), high <strong>$1,028.94</strong> at 07:58 ET (6:58 CT), both during trade 3 (V, computed from ledger + bars; <code>src/data_l4.py</code> → <code>data/l4.json</code>).</p>\n<ul>\n<li>Buying power in this profile (V: profiles.json base.account): $1,000 × 6, but 1× under $5 → CRE @ $3.52: BP $1,000, used $626.56 (62.7%); FRSX @ $5.39: BP $6,000, used $220.99 (3.7%). Risk, not BP, set both sizes: min(12.50 ÷ 0.07 = 178, 1000 ÷ 3.52 = 284) = 178.</li>\n<li>Holding instead of trading (hindsight, I): CRE's 10:59 ET (9:59 CT) close was $3.2801 → 178 × (3.28 − 3.52) ≈ <strong>−$42.70</strong> before fees.</li>\n</ul>\n<h2>6. Same trades, different sizing</h2>\n<ul>\n<li>ross_match ($1,000; risk ≈ $12.50/trade): <strong>+$6.86</strong> (V).</li>\n<li>ross_match_25k5 ($25,000; risk up to ≈ $1,250/trade), same entries/exits from the bot log: −$738.49, −$1,275.43, +$703.20, −$55.02, +$124.05 = <strong>−$1,241.69</strong> (V: logs/2026-12-08.log).</li>\n<li>ILLUSTRATION (computed by hand, not a bot result): ross_match_allmorning_20k's rules ($500 positions while the day's realized P&amp;L ≤ $0, $1,000 once it's &gt; $0, $200 risk cap, $0.0035/sh) applied to the same five fills: 135, 92, 142, 136, 136 sh → −$16.08, −$29.65, +$24.51, −$6.29, +$4.33 = <strong>−$23.18</strong>. The day was never green, so it never sized up. That profile's real paper test starts Dec 9 (STU-52) and may take different trades (no 30-min idle stop).</li>\n</ul>\n<h2>7. Counterexample (hypothetical short on real quotes): QXL, Dec 3 2026 (Massive SIP NBBO, V)</h2>\n<ul>\n<li>07:47:49.137 ET (6:47:49 CT): NBBO $2.36 × $2.43. HYPOTHETICAL short 100 @ bid $2.36 → proceeds $236.</li>\n<li>07:48:22.358 ET: NBBO $4.27 × <strong>$4.66</strong> → cost to cover $466 → unrealized <strong>−$230</strong> (−97% of proceeds) in 33 s.</li>\n<li>07:49:29.879 ET: NBBO $2.00 × $2.10 → +$26 if still short. Borrow availability, SSR status and fills were NOT checked; illustration only.</li>\n</ul>\n<h2>8. Leverage EXAMPLE (not real data)</h2>\n<p>$2,000 equity, 4× intraday BP → buy 1,000 sh × $8.00 = $8,000 (owe $6,000). −10% → $7,200 − $6,000 = $1,200 equity (−40%). −25% → $6,000 − $6,000 = $0 (−100%). Rule of thumb (I): with L× leverage, a move of x% changes equity by about L·x%.</p>\n<h2>9. Common mistakes and detection</h2>\n<ol>\n<li>Counting unrealized profit as money made → check: is the position closed? 2. Treating buying power as account size → size from risk; read Max Shares. 3. Leaving fees out of realized P&amp;L → reconcile to the trade confirmation. 4. Thinking a short's worst case is like a long's → no ceiling on price. 5. Reading Day's P&amp;L as a trade's P&amp;L for an overnight hold → Day's P&amp;L is measured from the previous close.</li>\n</ol>\n<h2>10. Guided practice</h2>\n<p>G1. Long 250 sh at $4.10; last $4.26, bid $4.24. Open P&amp;L by Webull's formula? What would you get selling 250 at the bid (before fees)? <em>Hint: two different prices.</em>\nG2. Start $1,000. Closed trades −$12.30 and +$18.40. Now long 120 sh at $5.20, last $5.05. Equity?</p>\n<h2>Independent practice</h2>\n<p>I1. Short 200 sh at $3.00; buy back 200 at $2.82; borrow fee $0.40; fees $0.50. Gross and net P&amp;L?\nI2. Cash account, $985 cash. Buy 150 sh at $4.00. Cash, market value, equity at $4.00 and at $3.70?\nI3. Margin equity $2,500, intraday BP $10,000. Stock A allows 4×; Stock B is 1/1. Entry $6.00, stop $5.85, risk budget $30. Shares in each? Which constraint binds?\nI4. In two sentences: why did ross_match_25k5 lose $1,241.69 on the same trades that made ross_match $6.86?</p>\n<h2>11. Assessment</h2>\n<p>Video quiz Q1–Q5 (answers in <code>L04_quiz_answer_key.md</code>) + drill. Mastery: 5/5 with reasons, and G2/I2 to the cent.</p>\n<h2>12. Remediation</h2>\n<p>Missed short math → redo §3 formulas with I1. Missed equity → redo the drill and G2 by writing cash / positions / owed as three lines. Missed buying power → re-read §5 BP bullet and L02's five-point check, then I3.</p>\n<h2>13. Reference sheet</h2>\n<p>Long P&amp;L = (exit − entry) × sh · Short P&amp;L = (entry − exit) × sh, no ceiling on loss · Open P&amp;L = (last − avg cost) × sh (a mark) · Realized = closed, net of fees · Equity (cash acct) = cash + market value · Equity (margin) = securities − owed · Webull: shorting &amp; leverage need margin + $2,000 · BP = a ceiling, risk sets size · Rule 201: −10% → no short sales at/below the bid, today + tomorrow.</p>\n<h2>Sources (accessed Dec 9 2026)</h2>\n<ul>\n<li>SEC/investor.gov, Investor Bulletin: An Introduction to Short Sales: https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-51</li>\n<li>SEC, Key Points About Regulation SHO: https://www.sec.gov/investor/pubs/regsho.htm · 17 CFR 242.203: https://www.ecfr.gov/current/title-17/section-242.203</li>\n<li>17 CFR 242.201 (Rule 201) via Cornell LII: https://www.law.cornell.edu/cfr/text/17/242.201 · SEC Rule 201 FAQ: https://www.sec.gov/divisions/marketreg/rule201faq.htm</li>\n<li>investor.gov glossary, Day Trading: https://www.investor.gov/introduction-investing/investing-basics/glossary/day-trading</li>\n<li>investor.gov, Investor Bulletin: Understanding Margin Accounts: https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-understanding-margin-accounts</li>\n<li>FINRA, Margin Calls: https://www.finra.org/investors/insights/margin-calls · FINRA, Investing with Borrowed Funds: https://www.finra.org/investors/alerts/investing-borrowed-funds-no-margin-error</li>\n<li>Webull FAQ 10691 Profit and Loss: https://www.webull.com/help/faq/10691-Profit-and-Loss · FAQ 253 Short Selling: https://www.webull.com/help/faq/253-Short-Selling · FAQ 505 Hard-To-Borrow &amp; Reg SHO: https://www.webull.com/help/faq/505-Hard-To-Borrow-Securities-and-Reg-SHO · FAQ 1117 Margin Buying Power: https://www.webull.com/help/faq/1117-Margin-Buying-Power · FAQ 10950: https://www.webull.com/help/faq/10950 · Webull SG FAQ 1508 Open P&amp;L (short formula): https://www.webull.com.sg/help/faq/1508-What-is-Open-Profit-Loss-P-L</li>\n<li>Data: paper bot ledger <code>data/ledger.sqlite</code> + <code>logs/2026-12-08.log</code> + <code>config/profiles.json</code> (read-only; no secrets read) → <code>data/l4.json</code> via <code>src/data_l4.py</code>; Massive 1-min bars <code>data/bars_2026-12-08.json</code>; QXL NBBO <code>data/ticks_l2.json</code>.</li>\n</ul>",
   "keyHtml": "<h1>L04 quiz, drill and practice answer key</h1>\n<ul>\n<li>Drill: <strong>C, $973.71</strong> = 1,000 − 7.74 − 13.21 = 979.05 realized; + 178 × (3.49 − 3.52) = −5.34 open. (Real low of the bot's marked equity, 07:53 ET / 6:53 CT.)</li>\n<li>Q1 <strong>B, −$40</strong>: short P&amp;L = (5.00 − 5.40) × 100.</li>\n<li>Q2 <strong>A, +$49.84</strong> = (3.80 − 3.52) × 178; a mark, you'd sell at the bid.</li>\n<li>Q3 <strong>B, realized P&amp;L</strong> steps only at a close; unrealized and equity move with price.</li>\n<li>Q4 <strong>C, no leverage</strong>: Webull needs $2,000 margin equity (FAQ 10950/1117).</li>\n<li>Q5 <strong>B, 40%</strong>: $8,000 × 10% = $800 of $2,000.</li>\n<li>G1: Open P&amp;L (4.26 − 4.10) × 250 = +$40.00; selling at the bid (4.24 − 4.10) × 250 = +$35.00.</li>\n<li>G2: 1,000 − 12.30 + 18.40 = 1,006.10; open 120 × (5.05 − 5.20) = −18.00 → equity <strong>$988.10</strong>.</li>\n<li>I1: gross (3.00 − 2.82) × 200 = +$36.00; net 36.00 − 0.40 − 0.50 = <strong>+$35.10</strong>.</li>\n<li>I2: cash 985 − 600 = $385; at $4.00 MV $600, equity $985; at $3.70 MV $555, equity <strong>$940</strong> (unrealized −$45).</li>\n<li>I3: risk shares = 30 ÷ 0.15 = 200 (cost $1,200). A: BP $10,000 → 200 sh, risk binds. B (1/1): BP = equity-based $2,500 → max 416 sh, so 200 sh, risk binds again. (If the risk budget were $90 → 600 sh = $3,600: A fits, B capped at 416 by the 1/1 limit.)</li>\n<li>I4: 25k5 risked up to ≈ 100× more per trade (≈ $1,250 vs $12.50), and its winner was sized much smaller (risk $274) than its losers; P&amp;L scales with size, so the same mixed sequence turned into a large loss. Rubric: mentions size per trade AND the winner/loser size mismatch.</li>\n</ul>"
  },
  {
   "n": 5,
   "status": "ready",
   "title": "Level 1, Level 2, the Order Book & Time & Sales",
   "short": "Level 1, Level 2, the Order Book & Time & Sales",
   "unitCode": "B2",
   "unit": "How markets operate",
   "duration": "13:14",
   "video": "videos/lesson05.mp4",
   "poster": "assets/img/lesson05_poster.jpg",
   "thumb": "assets/img/lesson05_thumb.jpg",
   "seconds": 794.1,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 47.7,
     "label": "PART 1",
     "title": "Level 1: the top of the book"
    },
    {
     "t": 133.2,
     "label": "PART 2",
     "title": "Level 2: the order book"
    },
    {
     "t": 180.4,
     "label": "PART 3",
     "title": "Queues: who gets filled first"
    },
    {
     "t": 229.9,
     "label": "PART 4",
     "title": "Time & sales: the tape"
    },
    {
     "t": 298.1,
     "label": "PART 5",
     "title": "Hidden liquidity"
    },
    {
     "t": 363.8,
     "label": "PART 6",
     "title": "Walls: eaten or pulled"
    },
    {
     "t": 420.2,
     "label": "PART 7",
     "title": "Reading the tape at the top"
    },
    {
     "t": 477.3,
     "label": "PART 8",
     "title": "What the book can't tell you"
    },
    {
     "t": 523.2,
     "label": "PART 9",
     "title": "Ross, our bot, and you"
    },
    {
     "t": 567.2,
     "label": "DRILL",
     "title": "Decide before the reveal"
    },
    {
     "t": 626.5,
     "label": "PART 10",
     "title": "Five mistakes to catch"
    },
    {
     "t": 646.9,
     "label": "RECAP",
     "title": "What the screen shows"
    },
    {
     "t": 671.2,
     "label": "QUIZ",
     "title": "Five questions"
    }
   ],
   "videoAbout": "CRE's real national quotes and every trade replayed tick by tick, Webull's Level 1 and Level 2, queue priority, time and sales colours, hidden and refilling liquidity, a 9,900-share bid wall being filled, the tape at the top of the move, a drill and a 5-question quiz.",
   "learn": [
    "Say what Level 1, Level 2 and Time & Sales show, and what they don't.",
    "Read the colour of a print and how queue priority works.",
    "Treat big bids and offers as information that can vanish, never a promise."
   ],
   "takeaways": [
    "Webull's free Level 1 is Nasdaq Basic, Nasdaq's own best bid and offer, not the national quote.",
    "A green print means it traded at the ask. It doesn't say the price is going up.",
    "At the same price, displayed orders fill by time, not size.",
    "Displayed size can hide more: 3,204 shares traded at $3.50 while the ask never showed more than 200.",
    "A big bid is not a floor. CRE's 9,900-share bid was filled, then the price fell 11¢ in 27 seconds."
   ],
   "extras": [],
   "quiz": [
    {
     "q": "Webull's free Level 1 quote shows what?",
     "opts": [
      "Nasdaq's own best bid and ask",
      "Up to 50 levels of depth",
      "The streaming national quote (NBBO)"
     ],
     "ans": 0,
     "why": "Free Level 1 is Nasdaq Basic, Nasdaq's best bid and offer. The streaming NBBO is a separate $9.99/month package; a free NBBO snapshot shows on the order confirmation page (Webull FAQ 126)."
    },
    {
     "q": "On Webull's Time & Sales, a green print means what?",
     "opts": [
      "The price just went up",
      "It traded at the ask",
      "A big buyer is coming"
     ],
     "ans": 1,
     "why": "Green = traded at the ask. The colour compares the print with the quote; it says nothing about where price goes next."
    },
    {
     "q": "The ask shows 200 shares at $3.50. Over 3,000 shares trade there and the ask doesn't move. Most likely?",
     "opts": [
      "The quote feed is broken",
      "More selling than was displayed (refills or hidden size)",
      "Buyers cancelled their orders"
     ],
     "ans": 1,
     "why": "CRE, 6:52:21–6:52:26 CT: 3,204 shares traded at $3.50 while the ask never showed more than 200. Reserve orders or new sellers kept refilling it."
    },
    {
     "q": "On Nasdaq, two displayed buy orders sit at $3.49. Which fills first?",
     "opts": [
      "The larger one",
      "The one entered first",
      "They split evenly"
     ],
     "ans": 1,
     "why": "Price, then display, then time (Nasdaq Rule 4757). Size doesn't buy a place in line."
    },
    {
     "q": "A 9,900-share bid appears under the price. What do you know for sure?",
     "opts": [
      "Price won't fall below it",
      "Someone shows that size now; it can be filled or vanish",
      "A big buyer will chase higher"
     ],
     "ans": 1,
     "why": "CRE, 6:59 CT: sellers filled 10,000 shares at $3.82 on Members Exchange, the bid disappeared, and the price was $3.71 by 6:59:27 CT."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L05 (Dept B2): Level 1 vs Level 2, the order book, queues, time &amp; sales, hidden liquidity</h1>\n<p>Video: <code>/workspace/stock_school/Lesson05_Level1_Level2_Order_Book_Time_and_Sales.mp4</code> (captions burned in; SRT alongside). Labels: <strong>V</strong> verified from cited source/raw data · <strong>I</strong> inference · <strong>EXAMPLE</strong> made-up numbers · <strong>UNVERIFIED</strong>. Times CT with ET. Bot fills are SIMULATED (paper) and never appear on the public tape.</p>\n<h2>1. Capability</h2>\n<p>Say what Level 1, Level 2 and time &amp; sales show and do NOT show; know which quote Webull's free Level 1 actually is; read a time &amp; sales print's colour against the quote; explain queue priority (price → display → time) and why a resting order can fill at the worst moment; recognise hidden liquidity (off-exchange, reserve/iceberg, sub-penny prints) and refilling size; treat walls as information that can be eaten or pulled, never as a promise.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>L02 (bid/ask/spread, fills), L03 (venues, TRF, Rule 612 sub-penny, 61% off-exchange), L04 (P&amp;L). Next in map order: <strong>B3</strong> (sessions: premarket, regular, after-hours, overnight; holidays; auctions), then B4 (halts/LULD). N1 (charting vs broker vs data feed) builds on this lesson.</p>\n<h2>3. Explanation</h2>\n<ul>\n<li><strong>Level 1</strong> = top of book: best bid, best ask, the size at each, last trade. The best across all exchanges = the <strong>NBBO</strong>.</li>\n<li><strong>Webull's free Level 1 = Nasdaq Basic</strong>: \"real-time transaction, order book (best bid &amp; offer) provided by NASDAQ\" (V: Webull FAQ 126). Nasdaq: Nasdaq Basic is \"based on liquidity within the Nasdaq market center\" plus trades reported to the FINRA/Nasdaq TRF (V: nasdaq.com Nasdaq Basic). So it is <strong>not</strong> the consolidated NBBO (I, from both definitions). Webull sells streaming NBBO (16 exchanges + FINRA TRF) for $9.99/mo (non-pro) and shows a free NBBO <strong>snapshot</strong> \"on the order confirmation page\" (V: FAQ 126).</li>\n<li><strong>Level 2 on Webull = Nasdaq TotalView</strong>, $2.99/mo non-pro: best 50 bids &amp; offers, NOII, time &amp; sales; Market by Order shows individual orders with MPIDs (V: FAQ 126; Webull Learn \"What Can You Get with Level 2 Quotes?\"). TotalView is the order book of Nasdaq's own market center (V: Webull Learn \"on Nasdaq Center\"); other exchanges' books and off-exchange liquidity are not in it (I).</li>\n<li><strong>Queue priority (Nasdaq Rule 4757):</strong> price first; at the same price, displayed orders in time priority, then non-displayed orders (incl. the hidden part of reserve orders) in time priority (V). A resting limit fills only after everything ahead of it; if price leaves, it never fills; if a large seller sweeps the bid, it fills just before the drop (I: adverse selection). Ross's hotkeys use marketable limits (Ask + $0.10, Bid − $0.05) instead of resting (V: study p. 10252, pp. 9944–9951).</li>\n<li><strong>Time &amp; sales colours on Webull</strong> (V: FAQ 126): green = traded at the ask; red = at the bid; black/white = between; highlighted green = above the ask; highlighted red = below the bid. Colour describes where the print happened versus the quote, not price direction.</li>\n<li><strong>Hidden liquidity:</strong> off-exchange executions (wholesalers, ATSs/dark pools) aren't quoted in advance (V: FINRA, from L03); exchanges accept non-displayed and <strong>reserve</strong> orders, e.g. 200 shares displayed + 3,000 non-displayed, the display refilling as it executes with a new timestamp (V: Nasdaq Equity 4, Rule 4702 Reserve Size). Sub-penny prints in a stock ≥ $1 can't come from a displayed exchange quote (V: Rule 612, L03).</li>\n<li><strong>What the book does not reveal:</strong> intentions (orders cancel at will), hidden/off-exchange size, who is behind an order (often only an exchange code), whether size is genuine. Spoofing/layering = non-bona fide orders entered to create a false appearance of supply/demand, then cancelled; FINRA's cross-market surveillance reports flag both (V: FINRA Potential Manipulation Report definitions). Federal securities law prohibits manipulation (I: general).</li>\n</ul>\n<h2>4. Worked example (real data): CRE, Dec 8 2026, 6:51:30–6:54:30 CT (7:51:30–7:54:30 ET) · Massive SIP NBBO quotes with venue ids + trades (V; <code>src/data_l5.py</code> → <code>data/l5.json</code>)</h2>\n<ul>\n<li>488 NBBO updates, 1,050 trades, 97,597 shares.</li>\n<li><strong>Venue named at the national best</strong> (time-weighted): best bid NYSE Arca 60.1%, Cboe EDGX 13.3%, MIAX Pearl 11.5%, <strong>Nasdaq 7.0%</strong>, Members Exchange 6.6%; best ask NYSE Arca 69.0%, Cboe EDGX 23.1%, MIAX Pearl 2.6%, Cboe BYX 2.5%, <strong>Nasdaq 1.6%</strong>. Caveat (I): on ties the SIP names one venue, so Nasdaq may have been <em>at</em> the best more often than it was <em>named</em>.</li>\n<li><strong>Tape colours</strong> (shares, classified vs prevailing NBBO, Webull's rule): at ask 36.8% + above 2.5% = <strong>39%</strong>; at bid 29.2% + below 2.1% = <strong>31%</strong>; between <strong>29.5%</strong> (28,780 sh), of which <strong>87.9%</strong> printed off-exchange (FINRA TRF).</li>\n<li><strong>The wall:</strong> 6:52:15.257 CT the national ask became $3.50 × 2,000 on Cboe EDGX. At 6:52:18.285 CT, 2,056 shares traded at $3.50 on EDGX in the same millisecond (plus 1,900 sh off-exchange at $3.50); the ask moved to $3.51 then $3.52 (×400, NYSE Arca) — the price the bot's simulated buy-stop used (L02).</li>\n<li><strong>The refill:</strong> 6:52:21.435–6:52:26.710 CT the national ask stayed $3.50, never displaying more than 200 shares; <strong>3,204</strong> shares traded at $3.50 (1,420 on exchanges, 1,784 off-exchange). Reserve order vs new sellers: not distinguishable from this data.</li>\n<li><strong>Churn:</strong> 161 of 254 (63.4%) size changes at an unchanged best price had no trade at that price in between (orders added or cancelled). Around the top (6:56:30–7:01:30 CT): 1,198 of 2,029 (59.0%).</li>\n</ul>\n<h2>5. Second case (real): the $3.82 bid wall and the tape at the top · CRE 6:56:30–7:01:30 CT (3,897 NBBO updates, 12,250 trades, 1.40M sh)</h2>\n<ul>\n<li>6:59:00.510 CT a <strong>9,900-share bid at $3.82 on Members Exchange</strong> became the national best bid. 6:59:00.5–6:59:05.0 CT: <strong>10,000</strong> shares traded at $3.82 on MEMX (15,336 at $3.82 on all venues), <strong>4,651</strong> of them in the final 67 ms; the bid vanished at 6:59:04.988; trades at $3.78 within 0.4 s and $3.7101 at 6:59:27.044 CT. A big bid was filled by sellers; it was not a floor.</li>\n<li>10-second tape buckets: 6:58:00 CT 56,693 sh at/above ask vs 6,786 at/below bid, price 3.69 → 3.82; busiest second 279 trades (6:58:06 CT). The high <strong>$3.92</strong> printed at 6:58:30.443 CT (93 sh, off-exchange); that bucket had <strong>38,057 at the bid vs 30,720 at the ask</strong> — the tape turned red <em>with</em> the high, not before it. 7:00:30 CT: 26,770 bid vs 9,211 ask, price to $3.61.</li>\n<li>The bot (no tape, no book) exited on its 1-minute decreasing-volume rule at ≈ $3.6996 on the 7:01 CT bar (SIMULATED; ledger).</li>\n</ul>\n<h2>6. Ross evidence (V as images/text in the study; results self-reported)</h2>\n<ul>\n<li>Anticipation: buying just under a level when big bids show on Level 2 (ABIO 2,000-share bids at $12.20–12.25 under $12.50) — needs order-book data; not testable on bars (FINAL_SUMMARY §3C).</li>\n<li>Skip \"thick two-sided order books\" (§2 skip list). Exit indicators: (1) big seller refilling on the ask, (2) red on the tape, (3) topping-tail candle (pp. 9805–9807).</li>\n<li>ANT: sold 1,200 sh manually into the $110 bid wall as it shrank from 38,262 to 26,784 units (×100 sh): −$1,444.98, no resting stop (pp. 7914, 7927); a $110 L2 wall of ~10,985 lots vanished within ~1 s at 11:51:32 ET (pp. 8084–8118).</li>\n<li>Our bot reads trades + 1-minute bars from Massive (V: rossbot/massive.py docstring); Massive provides NBBO quotes and trades but, per its docs as summarised by third-party reviews (Oct–Dec 2026), no order-book depth endpoint (I/UNVERIFIED on massive.com directly). The one backtest could not test Level 2, tape or 10-second entries (V: FINAL_SUMMARY, BACKTEST.md).</li>\n</ul>\n<h2>7. Counterexample / limits</h2>\n<ul>\n<li>The CRE refill could have been one reserve order or many new sellers; NBBO-only data can't say. Our \"venue named at the best\" understates ties. The NBBO size is the size shown at the named venue, not the total at that price across venues (I). No Level 2 (depth) data was available for these cases; nothing in this lesson reconstructs a full book.</li>\n</ul>\n<h2>8. Common mistakes and detection</h2>\n<ol>\n<li>Displayed size treated as a promise → ask \"can it cancel?\" (always yes). 2. Level 2 treated as the whole market → recall 61% off-exchange; TotalView = Nasdaq's book. 3. Green print read as \"going up\" → colour is vs the quote. 4. Free Level 1 assumed to be the NBBO → check the order-ticket NBBO snapshot. 5. A big bid treated as a floor → CRE $3.82: filled, then −11¢ in 27 s.</li>\n</ol>\n<h2>9. Guided practice</h2>\n<p>G1. NBBO $4.10 × $4.12. Colour (Webull rule) each print: (a) 4.12 × 300, (b) 4.10 × 100, (c) 4.1150 × 500 TRF, (d) 4.13 × 200.\nG2. Ask shows 300 at $5.00. Over 20 s, 2,700 shares trade at $5.00 on exchanges and the ask stays $5.00, never showing more than 300. At least how many shares were never displayed at one time?</p>\n<h2>Independent practice</h2>\n<p>I1. EXAMPLE: you join the $3.49 bid behind 1,200 shares. 500 trade at $3.49; then 300 shares ahead of you cancel. How many are ahead now? What happens to your order if the stock then jumps to $3.60?\nI2. In two sentences, explain why Webull's free Level 1 may show a worse ask than the NBBO, using the CRE venue statistic.\nI3. (Paper, when your app is set up) Watch Level 1 and Time &amp; Sales on an active stock for 5 minutes premarket. Write down 3 prints with the quote at that moment and colour them; check whether the order-ticket NBBO snapshot matched your Level 1 quote.\nI4. Ross's ANT $110 wall: name two things the wall could NOT tell him.</p>\n<h2>10. Assessment</h2>\n<p>Video quiz Q1–Q5 + drill (answers in <code>L05_quiz_answer_key.md</code>). Mastery: 5/5 with reasons, and G1 all four correct.</p>\n<h2>11. Remediation</h2>\n<p>Missed Q1/I2 → re-read §3 first two bullets and FAQ 126. Missed Q2/G1 → redo the colour table with three fresh prints. Missed Q3/G2 → re-watch Part 5 (refill). Missed Q4/I1 → re-read Rule 4757 bullet. Missed Q5 → re-watch Part 6.</p>\n<h2>12. Reference sheet</h2>\n<p>L1 = top of book (Webull free = Nasdaq Basic = Nasdaq's BBO, not NBBO; NBBO snapshot on the ticket) · L2 = Nasdaq TotalView, 50 levels, MBO, one exchange's book · queue = price → display → time · T&amp;S: green ask / red bid / white between / highlighted outside · hidden: off-exchange, reserve, sub-penny · walls get eaten or pulled · spoofing is illegal, size is not a promise.</p>\n<h2>Sources (accessed Dec 9 2026)</h2>\n<ul>\n<li>Webull FAQ 126 \"What sorts of market data can I use for free with Webull?\" (packages, prices, MBO, T&amp;S colours): https://www.webull.com/help/faq/126-What-market-data-is-available-on-Webull</li>\n<li>Webull Learn, \"What Can You Get with Level 2 Quotes?\": https://www.webull.com/learn/WM1Dok/oS4Xf0/What-Can-You-Get-with-Level-2-Quotes</li>\n<li>Nasdaq, Nasdaq Basic: https://www.nasdaq.com/solutions/nasdaq-basic</li>\n<li>Nasdaq Rulebook, Equity 4 (Rule 4702 Reserve Size; Rule 4757 Book Processing): https://listingcenter.nasdaq.com/rulebook/nasdaq/rules/Nasdaq%20Equity%204</li>\n<li>FINRA, Cross-Market Equities Supervision Potential Manipulation Report (layering, spoofing definitions): https://www.finra.org/compliance-tools/report-center/cross-market-equities-supervision/potential-manipulation-report</li>\n<li>Massive, \"Upcoming Changes to Bid and Ask Sizes in Stocks Quotes\" (sizes in shares since Nov 3 2025): https://massive.com/blog/change-stocks-quotes-round-lots-to-shares</li>\n<li>Third-party review noting no Massive depth endpoint (I): https://waylandz.com/quant-book-en/Data-Provider-Comparison/</li>\n<li>Data: Massive SIP NBBO quotes (with bid/ask exchange ids) + trades for CRE Dec 8 2026, 07:51:30–07:54:30 and 07:56:30–08:01:30 ET, fetched read-only through the paper bot's client (<code>data/ticks_l5.json</code>; no keys printed) → <code>data/l5.json</code> via <code>src/data_l5.py</code>; L03 venue volume <code>data/ticks_l3.json</code>; bot ledger (read-only, L04).</li>\n</ul>",
   "keyHtml": "<h1>L05 video quiz and practice: answer key (separate; attempt first)</h1>\n<p>Q1 A: Nasdaq's own best bid &amp; ask (Nasdaq Basic). Streaming NBBO is a separate $9.99/mo package; a free NBBO snapshot appears on the order confirmation page (Webull FAQ 126).</p>\n<p>Q2 B: Traded at the ask. Colour is versus the quote, not price direction.</p>\n<p>Q3 B: More selling than displayed: hidden reserve size or new sellers refilling (CRE 6:52:21–26 CT: 3,204 traded vs ≤ 200 shown).</p>\n<p>Q4 B: The one entered first: price → display → time (Nasdaq Rule 4757). Size doesn't jump the line.</p>\n<p>Q5 B: Someone shows that size now; it can be filled or vanish. CRE 6:59 CT: sellers filled 10,000 sh at $3.82 on MEMX, price $3.71 by 6:59:27 CT.</p>\n<p>Drill: C ($3.5099 × 150, TRF): sub-penny, can't be displayed on any exchange (Rule 612) → hidden/off-exchange. Colours: A green (at ask), B red (at bid), C white (between).</p>\n<p>G1: (a) green, (b) red, (c) white (between, off-exchange), (d) highlighted green (above the ask).</p>\n<p>G2: at least 2,700 − 300 = 2,400 shares were never displayed at one time (refills/reserve/new sellers).</p>\n<p>I1: 1,200 − 500 − 300 = 400 ahead. If price jumps to $3.60 your $3.49 bid never fills (you miss the move).</p>\n<p>I2 rubric: says free L1 = Nasdaq Basic = Nasdaq's own BBO; cites CRE: Nasdaq named at the national best ask 1.6% (bid 7.0%) of the time vs NYSE Arca 69% at the ask; notes ties. Two sentences.</p>\n<p>I3 rubric: 3 prints with time, price, size, venue and the quote at that moment; correct colours; NBBO snapshot vs L1 compared; paper only; no orders sent live.</p>\n<p>I4 (any two): whether the bidders would stay (it could cancel — a $110 wall later vanished in ~1 s); how much hidden or off-exchange size sat behind it; who was bidding; whether the size was genuine; where price would go after it was filled.</p>"
  },
  {
   "n": 6,
   "status": "ready",
   "title": "Trading Sessions: Premarket to Overnight",
   "short": "Trading Sessions: Premarket to Overnight",
   "unitCode": "B3",
   "unit": "How markets operate",
   "duration": "13:28",
   "video": "videos/lesson06.mp4",
   "poster": "assets/img/lesson06_poster.jpg",
   "thumb": "assets/img/lesson06_thumb.jpg",
   "seconds": 807.5,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 43.2,
     "label": "PART 1",
     "title": "The 24-hour clock, in ET and CT"
    },
    {
     "t": 105.6,
     "label": "PART 2",
     "title": "Three days old: 23-hour trading"
    },
    {
     "t": 204.7,
     "label": "PART 3",
     "title": "Premarket: where small caps move"
    },
    {
     "t": 262.4,
     "label": "PART 4",
     "title": "What works in each session"
    },
    {
     "t": 325.2,
     "label": "PART 5",
     "title": "Liquidity by session: real spreads"
    },
    {
     "t": 391.4,
     "label": "PART 6",
     "title": "The opening and closing auctions"
    },
    {
     "t": 468.1,
     "label": "PART 7",
     "title": "Holidays and half-days"
    },
    {
     "t": 530.6,
     "label": "PART 8",
     "title": "Our bot's clock, and yours"
    },
    {
     "t": 585.9,
     "label": "DRILL",
     "title": "Decide before the reveal"
    },
    {
     "t": 638.3,
     "label": "PART 9",
     "title": "Five mistakes to catch"
    },
    {
     "t": 665.8,
     "label": "RECAP",
     "title": "Every hour has rules"
    },
    {
     "t": 690.8,
     "label": "QUIZ",
     "title": "Five questions"
    }
   ],
   "videoAbout": "A 24-hour session clock in Eastern and Central time, the new 23-hour exchange schedule and Webull's overnight rules, CRE's real volume and spreads by session, FRSX's after-hours spike, CRE's real opening cross print, the holiday calendar, the paper bot's clock, a drill and a 5-question quiz.",
   "learn": [
    "Convert times between ET and CT and name the session.",
    "List which Webull orders and protections work in each session.",
    "Plan around the opening auction, holidays and half days."
   ],
   "takeaways": [
    "Central time is always Eastern minus one hour. Premarket is 3:00–8:30 AM CT, regular hours 8:30 AM–3:00 PM CT.",
    "Outside regular hours Webull takes limit orders only, and stops don't trigger.",
    "On Dec 8, CRE traded 67% of its day before 8:30 AM CT. For news-driven small caps, premarket is the main event.",
    "Spreads widen after hours: CRE's was 0.34% at 6:30 AM CT and 1.89% at 5:00 PM CT.",
    "If you hold into the 8:30 AM CT open, decide your size and stop before 8:25 AM CT. Dec 24 closes at noon CT and Dec 25 is closed."
   ],
   "extras": [],
   "quiz": [
    {
     "q": "It's 7:15 AM CT. Which session is it?",
     "opts": [
      "Premarket",
      "Regular hours",
      "Overnight"
     ],
     "ans": 0,
     "why": "7:15 CT = 8:15 ET. Regular hours start at 9:30 ET = 8:30 CT."
    },
    {
     "q": "Which order type can you use in Webull's overnight session?",
     "opts": [
      "Stop-loss",
      "Limit",
      "Market"
     ],
     "ans": 1,
     "why": "Overnight is limit orders only. Market, stop, stop-limit and trailing stops aren't available (Webull FAQ 10988)."
    },
    {
     "q": "On Dec 8, about what share of CRE's day traded before 8:30 AM CT?",
     "opts": [
      "About 10%",
      "About one-third",
      "About two-thirds"
     ],
     "ans": 2,
     "why": "Premarket was 20.32M of 30.14M shares = 67.4% (Massive SIP 1-minute bars)."
    },
    {
     "q": "When does Nasdaq start publishing the opening imbalance (NOII)?",
     "opts": [
      "7:00 AM CT (8:00 ET)",
      "8:25 AM CT (9:25 ET)",
      "8:30 AM CT (9:30 ET)"
     ],
     "ans": 1,
     "why": "NOII starts at 9:25 ET, five minutes before the 9:30 ET Opening Cross."
    },
    {
     "q": "Thursday Dec 24 2026: when does the regular session end, in CT?",
     "opts": [
      "3:00 PM CT",
      "12:00 noon CT",
      "Closed all day"
     ],
     "ans": 1,
     "why": "Early close at 1:00 PM ET = noon CT (NYSE calendar). Dec 25 is closed."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L06 (Dept B3): Trading sessions — premarket, regular, after-hours, overnight; auctions; holidays</h1>\n<p>Video: <code>Lesson06_Trading_Sessions_Premarket_to_Overnight.mp4</code> (+ <code>.srt</code>). Educational only, paper trading only, no profit promises. V = verified from data or an official page this run; R = reported by a secondary source; S = Ross's self-reported material; E = example / made-up numbers.</p>\n<h2>1. Capability</h2>\n<p>For any clock time, convert ET ↔ CT, name the session (overnight, premarket, regular, after-hours, pause, closed), and list which Webull orders and market protections work in it; explain the opening/closing auctions; check the holiday/early-close calendar before a session; and explain why our strategy lives in the premarket and what that means for stops.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>B1 (L02: order types, extended-hours limit-only, stops don't trigger premarket). This lesson extends L02's session table instead of repeating it: the new 23/5 exchange schedule, real liquidity by session, auctions, the calendar, and the bot's clock. Next in map order: B4 (L07) halts, LULD bands, circuit breakers, reopening risk.</p>\n<h2>3. Explanation</h2>\n<p><strong>Time zones.</strong> Market times are Eastern. CT = ET − 1 h, always: both zones switch daylight saving on the same dates. 9:30 AM ET = 8:30 AM CT.</p>\n<p><strong>The day (ET → CT).</strong></p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Session</th>\n<th>ET</th>\n<th>CT</th>\n<th>Notes</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Overnight / night</td>\n<td>8:00 PM–4:00 AM (Webull, Blue Ocean ATS) · 9:00 PM–3:55 AM (Nasdaq Night) · 9 PM–4 AM (NYSE Arca)</td>\n<td>7 PM–3 AM · 8 PM–2:55 AM</td>\n<td>Sun–Thu nights; limit only; Nasdaq cancels all open night orders at 3:55 AM ET (V Webull 10988; R Nasdaq alerts)</td>\n</tr>\n<tr>\n<td>Premarket</td>\n<td>4:00–9:30 AM</td>\n<td>3:00–8:30 AM</td>\n<td>limit only on Webull; stops don't trigger (V L02)</td>\n</tr>\n<tr>\n<td>Regular</td>\n<td>9:30 AM–4:00 PM</td>\n<td>8:30 AM–3:00 PM</td>\n<td>all order types; Reg NMS order protection; LULD</td>\n</tr>\n<tr>\n<td>After-hours</td>\n<td>4:00–8:00 PM</td>\n<td>3:00–7:00 PM</td>\n<td>limit only; stops don't trigger</td>\n</tr>\n<tr>\n<td>Pause</td>\n<td>8:00–9:00 PM (Mon–Thu)</td>\n<td>7:00–8:00 PM</td>\n<td>industry-wide pause for clearing and trade-date roll (R)</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>23/5 trading (new, Dec 6 2026).</strong> From Sunday Dec 6 2026, 9 PM ET, Nasdaq and NYSE Arca trade US stocks 23 hours a day, 5 days a week (R: Stock Titan, Sidley Austin, Womble Bond Dickinson, MLQ.ai, Greenwick, citing Nasdaq trader alerts of Nov 20 and Dec 4 2026 and the NYSE Arca member memo). Nasdaq Night 9:00 PM–3:55 AM ET at launch, all open orders cancelled at 3:55; only limit orders (market and pegged orders rejected); trades between 9 PM and midnight carry the next day's trade date; overnight price bands about 20% (plus a minimum width) instead of LULD (R). The study's Ross material (Dec 6 2026, S) says the same: overnight session, 20% bands, 8–9 PM pause, 3:55 cancel.</p>\n<p><strong>Webull overnight (V, FAQ 10988, read Dec 9 2026).</strong> 8:00 PM–4:00 AM ET Sun–Thu via overnight ATS (Blue Ocean); limit orders only (market, stop, stop-limit, trailing not available); whole shares; day orders only, cancelled 4:00 AM ET; no shorting; no margin (cash buying power; any short position → $0 overnight BP); trades 8 PM–11:59:59 PM ET get the next business day's trade date (counts for day trades); <strong>\"Overnight trading and Overnight market data are not supported on the iPad HD version of the app\"</strong>; charts and positions show the 4 PM close by default unless you turn on overnight in session settings; Overnight Consolidated Level 2 $4.99/month.</p>\n<p><strong>Safety nets outside 9:30–4:00 ET.</strong> Reg NMS order protection (Rule 611) applies in regular hours; LULD bands/pauses apply 9:30–4:00 (study F201: \"no halt levels in 4–9:30 a.m. and 4–8 p.m.\", S, consistent with the LULD Plan); the new overnight sessions use exchange price bands (R). → In premarket your stop is you or your software sending a limit order (details in L07).</p>\n<p><strong>Auctions (V, nasdaqtrader.com quick guide + closing-cross FAQ).</strong> Opening Cross: orders accepted from 4:00 AM; NOII (paired shares, imbalance, side, reference/indicative price) disseminated from 9:25 ET (8:25 CT); LOO orders after 9:29:30 are treated as imbalance-only; cross at 9:30 sets the Nasdaq Official Opening Price. Closing Cross: NOII from 3:50 ET (2:50 CT); MOC accepted until 3:55; LOC until 3:58; cross at 4:00 sets the Nasdaq Official Closing Price. NOII is in TotalView (Webull L2, $2.99/mo, FAQ 126). Whether Webull lets retail users enter MOO/MOC/LOO/LOC orders was NOT verified.</p>\n<p><strong>Calendar (V, nyse.com 'Holidays &amp; Trading Hours').</strong> Rest of 2026: Thu Dec 24 early close 1:00 PM ET (noon CT; NYSE American/Arca/National/Texas late sessions end 5:00 PM ET); Fri Dec 25 closed; Thu Dec 31 normal full day. 2027 closed: Jan 1, Jan 18, Feb 15, Mar 26 (Good Friday), May 31, Jun 18 (Juneteenth observed), Jul 5 (Independence Day observed), Sep 6, Nov 25, Dec 24 (Christmas observed); early close Fri Nov 26 1:00 PM ET. A Saturday holiday closes the Friday before; a Sunday holiday closes the Monday after.</p>\n<h2>4. Worked example (real data): CRE and FRSX, Tue Dec 8 2026 (Massive SIP via the paper bot, read-only; src/data_l6.py → data/l6.json)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Measure</th>\n<th>CRE</th>\n<th>FRSX</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Premarket shares (round lots, 1-min bars)</td>\n<td>20,320,238 = <strong>67.4%</strong> (first bar 6:00 ET = 5:00 CT; range $2.65–$4.33)</td>\n<td>5,619,151 = <strong>85.8%</strong></td>\n</tr>\n<tr>\n<td>Regular</td>\n<td>9,444,515 = 31.3% (range $3.03–$3.76)</td>\n<td>533,322 = 8.1%</td>\n</tr>\n<tr>\n<td>After-hours</td>\n<td>379,865 = 1.3%</td>\n<td>399,454 = 6.1% (range $3.37–$4.90)</td>\n</tr>\n<tr>\n<td>Night before (Dec 7 9 PM → Dec 8 4 AM ET)</td>\n<td>6 trades, <strong>116 sh</strong>, all odd lots, $2.29–$2.64 (NYSE Arca 5, Cboe EDGX 1)</td>\n<td>—</td>\n</tr>\n<tr>\n<td>Night after (Dec 8 9 PM → Dec 9 3 AM ET)</td>\n<td>15,860 sh in bars, low <strong>$2.79</strong> vs official close $3.32</td>\n<td>100 sh</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>SPY (V):</strong> night Dec 7→8: 162,247 sh = <strong>0.58%</strong> of its regular session (28,034,116). First 10 minutes of the night: 1,310 trades, 40,271 sh; 1,208 (92%) reported to the FINRA ADF (off-exchange).</p>\n<p><strong>CRE spread, time-weighted, 2-minute windows (V, NBBO quotes):</strong> 5:30 CT 0.62% · 6:00 CT 0.50% (1,692 quote updates) · 6:30 CT 0.34% · 7:00 CT 0.35% · 8:00 CT 0.42% · 8:31 CT 0.62% · 9:00 CT 0.46% · 9:45 CT 0.41% · 11:00 CT 0.71% · 1:00 PM CT 0.45% · 2:30 PM CT 0.45% · <strong>3:30 PM CT 1.17% · 5:00 PM CT 1.89% (2 quote updates)</strong> · 6:30 PM CT 0.94%. No quotes at 3:30 and 4:30 AM CT windows.</p>\n<p><strong>FRSX after-hours (V):</strong> 3:59 PM ET bar close $3.69; 5:07 PM ET (4:07 CT) $3.73 → 5:19 PM ET (4:19 CT) high $4.90 (+31%) in 12 minutes; ~$4.00 by 6:30 PM ET (5:30 CT); 1-minute volume mostly ~1k–30k shares.</p>\n<p><strong>Opening cross (V):</strong> last premarket NBBO $3.62 × $3.65 at 9:29:30.996 ET (8:29:31 CT). <strong>9:30:01.590 ET (8:30:01.590 CT): 25,340 sh @ $3.62 on Nasdaq</strong>, conditions Cross Trade + Market Center Opening Trade, plus an Official Open record. First regular minute: 394,665 sh, $3.53–$3.72 (19¢ ≈ 5.3%). <strong>Closing cross: 16:00:00.043 ET, 10,807 sh @ $3.32 on Nasdaq</strong> (Closing Prints + Official Close).</p>\n<p><strong>Bot (V, read-only):</strong> base.session = scan 06:00, trade 07:00–11:00, flatten 11:00 ET (5:00 / 6:00–10:00 CT); ross_match_allmorning(_20k) also end/flatten 11:00. All 5 ross_match trades on Dec 8 (entries 07:21–08:42, exits 07:33–08:47 ET = 6:21–7:47 CT) were premarket; exits are software checks on 1-minute bars (paper, simulated fills). <code>rossbot/util.py</code> HOLIDAYS = all 20 NYSE 2026–27 full holidays (matched). The bot has no early-close logic, which is fine because its window ends at 11:00 ET. Its session label table (display only) uses overnight 20:00–04:00 (Webull/Blue Ocean hours), not Nasdaq's 21:00–03:55.</p>\n<h2>5. Ross evidence (S)</h2>\n<p>Dec 2026: trades from ~7:00 to ~9:30–10:00 ET (6–9 CT); earlier eras 9:30–11:30 (2016) and 7:30/8:00–10:30/11:30 (2022). News clusters 7:00–9:30 and 4–5 PM ET; volume bursts at the open and close; overnight expected to be thin; extended hours lack market and stop orders; \"no halt levels\" 4–9:30 AM and 4–8 PM. Operational mistake he lists: holding a premarket position into the 9:30 open (≈ −$8.4k example). Trades less in holiday weeks and cold markets.</p>\n<h2>6. Counterexample / limits</h2>\n<p>Premarket dominance is a property of news-driven small caps on news days; large caps (SPY) do &gt;90% of volume in regular hours. One day (Dec 8) is a case, not a statistic. Odd-lot trades are excluded from bars, so bar volume understates night activity in share count only slightly (CRE night: 116 sh total).</p>\n<h2>7. Common mistakes and detection</h2>\n<ol>\n<li>Mixing ET and CT → write both on every plan. 2. Trusting a broker stop outside 9:30–4:00 ET → check the session before relying on any stop. 3. Carrying a premarket position into the open without a plan → decide size/stop/action before 8:25 CT. 4. Treating overnight like the day → compare the night quote with the 4 PM close; expect wide spreads and few trades. 5. Forgetting holidays/half days → check nyse.com's calendar each Sunday.</li>\n</ol>\n<h2>8. Guided practice</h2>\n<p>G1. Convert and name the session: (a) 5:45 AM CT, (b) 8:29 AM CT, (c) 3:10 PM CT, (d) 7:30 PM CT on a Wednesday, (e) 7:30 PM CT on a Friday.\nG2. CRE's spread at 5:00 PM CT was 1.89% of ~$3.18. In cents, what does crossing that spread cost on 300 shares?</p>\n<h2>Independent practice</h2>\n<p>I1. Write your own session card: each session in ET and CT, the Webull order types allowed, whether a stop triggers, and one liquidity note.\nI2. It's 8:20 AM CT and you hold 200 shares bought at 7:40 CT with a mental stop. List three things you decide before 8:25 CT and why.\nI3. Find the next three market holidays and the next early close from nyse.com, and say how each affects your 6–9 AM CT window.\nI4 (paper). Open Webull on your Mac or iPad: does your app show the overnight session? Is the 24H icon visible on a ticker? Is overnight data switched on in your chart settings? Write what you see.</p>\n<h2>9. Assessment</h2>\n<p>Video quiz Q1–Q5 + drill; answer key in docs/L06_quiz_answer_key.md. Pass = 5/5 with the reason for each, plus I1 complete.</p>\n<h2>10. Remediation</h2>\n<p>Missed time conversions → redo G1 and write the session card from memory twice. Missed order rules → re-watch Part 4 and L02's sessions section. Missed auctions → re-watch Part 6 and say NOII times aloud in CT.</p>\n<h2>11. Reference sheet</h2>\n<p>CT = ET − 1 · Pre 3:00–8:30 AM CT · Regular 8:30 AM–3:00 PM CT · After 3:00–7:00 PM CT · Webull overnight 7 PM–3 AM CT (Sun–Thu; not on iPad HD) · Outside regular hours: limit only, stops don't trigger, no order protection, no LULD · NOII 8:25 CT / 2:50 CT · Opening Cross 8:30 CT, Closing Cross 3:00 PM CT · Dec 24: noon CT close · Dec 25, Jan 1: closed.</p>\n<h2>Sources (accessed Dec 9 2026)</h2>\n<ul>\n<li>Webull FAQ 10988 All About Overnight Trading: https://www.webull.com/help/faq/10988-All-about-overnight-trading (V) · FAQ 10960, 10953 (L02, V) · Webull developer Trading API FAQ #7, Webull UK FAQ 1425 (L02, V) · FAQ 126 market data (L05, V)</li>\n<li>NYSE Holidays &amp; Trading Hours: https://www.nyse.com/trade/hours-calendars (V)</li>\n<li>Nasdaq Opening and Closing Crosses quick guide: https://www.nasdaqtrader.com/content/technicalsupport/specifications/TradingProducts/openclosequickguide.pdf ; Closing Cross FAQ: https://www.nasdaqtrader.com/content/ETFs/closing_cross_faqs.pdf (V via search extracts)</li>\n<li>23/5 launch (R): Stock Titan \"When Nasdaq's 23-Hour Trading Starts\" (Dec 6 2026) https://www.stocktitan.net/articles/nasdaq-23-hour-trading-night-session-december-2026 ; Sidley Austin \"23/5 Trading Begins December 6\" (Dec 4 2026) https://www.sidley.com/en/insights/newsupdates/2026/12/235-trading-begins-december-6-a-reminder-for-nasdaq-and-new-york-stock-exchangelisted-companies ; Womble Bond Dickinson via JD Supra https://www.jdsupra.com/legalnews/markets-that-never-sleep-part-1-the-new-9084618/ ; Greenwick https://greenwick.trade/learn/overnight-stock-trading/</li>\n<li>Massive SIP 1-min aggregates, trades and NBBO quotes for CRE, FRSX, SPY (fetched read-only through the paper bot's client; key never printed): work/l6/fetch6.py → work/l6/raw6.json → data/l6.json</li>\n<li>Paper bot (read-only): config/profiles.json base.session; rossbot/util.py HOLIDAYS and market_session; Dec 8 ledger (data/l4.json)</li>\n<li>Study: /workspace/ross_study/FINAL_SUMMARY.md (F118, F127–F129, F200–F201), DIGEST.md §7, §9, §10</li>\n</ul>",
   "keyHtml": "<h1>L06 video quiz and practice: answer key (separate; attempt first)</h1>\n<p>Q1 A: Premarket. 7:15 CT = 8:15 ET; regular hours start 9:30 ET = 8:30 CT.</p>\n<p>Q2 B: Limit. Webull overnight: market, stop, stop-limit and trailing stop orders are not available (FAQ 10988).</p>\n<p>Q3 C: About two-thirds. CRE premarket 20.32M of 30.14M shares = 67.4% (Massive SIP 1-min bars, round lots).</p>\n<p>Q4 B: 8:25 AM CT (9:25 ET). The Opening Cross runs at 9:30 ET (8:30 CT).</p>\n<p>Q5 B: 12:00 noon CT (1:00 PM ET early close, NYSE calendar). Dec 25 is closed.</p>\n<p>Drill: B. 7:20 PM CT Tuesday = 8:20 PM ET = Webull overnight session: limit orders only, no stop or market orders, so nothing sells automatically; the iPad HD app doesn't support overnight trading. Protective exits must be planned before 3:00 PM CT (the last minute broker stops work), or managed by hand with limit orders.</p>\n<p>G1: (a) 6:45 ET premarket; (b) 9:29 ET premarket (opening imbalance already published); (c) 4:10 PM ET after-hours; (d) 8:30 PM ET Wed = overnight (Webull 8 PM–4 AM ET; Nasdaq Night starts 9 PM ET, 8:30 PM ET is the exchange pause); (e) Friday 8:30 PM ET = closed (the week ends Fri 8 PM ET; no Friday-night session).</p>\n<p>G2: 1.89% × $3.18 ≈ $0.060 (the window's spread was 6¢) → 300 × $0.06 = $18 to cross once.</p>\n<p>I1 rubric: all 5 sessions with correct ET and CT; Webull order types per session; \"stops don't trigger\" outside regular hours; one liquidity note each (e.g., CRE spread 0.34% at 6:30 CT vs 1.89% at 5 PM CT).</p>\n<p>I2 (any three): size to keep risk inside plan if it gaps 19¢+ in the first minute (CRE: $3.53–$3.72); exact exit price and who sends it (a limit order, you or software); whether to take profit before 8:30; whether to hold through the cross at all (Ross lists holding into the open as a costly mistake); what you'll do if it opens below the stop.</p>\n<p>I3 rubric: dates match nyse.com; notes Dec 24 closes at noon CT (after the window) and closed days have no premarket either.</p>\n<p>I4 rubric: describes what his own app shows; no orders placed; paper only.</p>"
  },
  {
   "n": 7,
   "status": "ready",
   "title": "Halts, LULD Bands & Circuit Breakers",
   "short": "Halts, LULD Bands & Circuit Breakers",
   "unitCode": "B4",
   "unit": "How markets operate",
   "duration": "13:33",
   "video": "videos/lesson07.mp4",
   "poster": "assets/img/lesson07_poster.jpg",
   "thumb": "assets/img/lesson07_thumb.jpg",
   "seconds": 813.1,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 44.4,
     "label": "PART 1",
     "title": "What a halt is, and the four kinds"
    },
    {
     "t": 92.1,
     "label": "PART 2",
     "title": "LULD: the price bands"
    },
    {
     "t": 165.8,
     "label": "PART 3",
     "title": "Real replay: SXTC hits its band"
    },
    {
     "t": 219.8,
     "label": "PART 4",
     "title": "The reopening auction"
    },
    {
     "t": 272.7,
     "label": "PART 5",
     "title": "Gap risk, measured"
    },
    {
     "t": 314.4,
     "label": "PART 6",
     "title": "Why your stop can't save you"
    },
    {
     "t": 367.2,
     "label": "PART 7",
     "title": "Premarket: no bands, but news halts"
    },
    {
     "t": 408.9,
     "label": "PART 8",
     "title": "Market-wide circuit breakers"
    },
    {
     "t": 442.8,
     "label": "PART 9",
     "title": "What Ross says about halts"
    },
    {
     "t": 482.9,
     "label": "PART 10",
     "title": "Our bot and halts: an honest check"
    },
    {
     "t": 542,
     "label": "PART 11",
     "title": "Plan a position for a halt"
    }
   ],
   "videoAbout": "SXTC's real 65-minute halt and 75% reopen gap, the three kinds of halt, LULD band math with an illustration, SXTC's 15-second limit state tick by tick, reopening auctions, the reopen-gap histogram for 472 real pauses, an example position trapped by a halt, IMUX's premarket news halt, today's market-wide circuit breaker levels, Ross's self-reported halt lessons, an honest check of our paper bot, a 5-step plan, a drill and a 5-question quiz.",
   "learn": [
    "Name the kind of halt you're looking at.",
    "Work out a stock's LULD bands and when they apply.",
    "Size a position so a halt gap can't blow through your maximum loss."
   ],
   "takeaways": [
    "A stop can't fill while a stock is halted. SXTC's last trade was $2.74, then 65 minutes of nothing, then a reopen at $0.69 (and $0.62).",
    "An LULD pause happens when the quote sits at a price band for 15 seconds. Then trading stops for 5 minutes.",
    "LULD only runs 8:30 AM–3:00 PM CT. Premarket has no bands, but news halts can still happen: IMUX reopened down 78% on Dec 8.",
    "Across 472 real pauses, the median reopen was 4.1% from the last price, and about 1 in 4 moved more than 10%.",
    "Size for the gap, not just the stop. A $50 risk with a 10¢ stop is 500 shares, but sizing for a one-band gap gives 92 shares."
   ],
   "extras": [],
   "quiz": [
    {
     "q": "A Tier 2 stock's reference price is $2.50 at 10 AM CT. Where is the upper band?",
     "opts": [
      "$2.75",
      "$3.00",
      "$3.50"
     ],
     "ans": 1,
     "why": "From $0.75 to $3.00 the band is 20%: $2.50 × 1.20 = $3.00 (LULD Plan)."
    },
    {
     "q": "How long must the quote sit at the band before a 5-minute trading pause?",
     "opts": [
      "5 seconds",
      "15 seconds",
      "60 seconds"
     ],
     "ans": 1,
     "why": "The limit state lasts 15 seconds. SXTC's ask hit $4.33 at 8:36:57.5 AM CT and it paused at 8:37:12.5 AM CT, exactly 15.0 seconds later."
    },
    {
     "q": "SXTC halted at $2.74 and your stop was at $2.60. Roughly where did that stop fill?",
     "opts": [
      "$2.60",
      "About $2.74",
      "About $0.62–$0.69"
     ],
     "ans": 2,
     "why": "Nothing fills during a halt. The reopening cross was 63,623 shares at $0.69, then $0.62 (Massive SIP)."
    },
    {
     "q": "It's 7:15 AM CT and a stock jumps 30% in one minute. Does LULD pause it?",
     "opts": [
      "Yes, for 5 minutes",
      "No: LULD runs 8:30 AM–3:00 PM CT only",
      "Only Tier 1 stocks"
     ],
     "ans": 1,
     "why": "LULD applies 9:30 AM–4:00 PM ET only. A news halt can still happen premarket, as IMUX showed on Dec 8."
    },
    {
     "q": "The S&P 500 is down 7% at 1:00 PM CT. What happens?",
     "opts": [
      "Nothing",
      "A 15-minute market-wide halt",
      "Closed for the day"
     ],
     "ans": 1,
     "why": "Level 1 before 3:25 PM ET (2:25 PM CT) halts the whole market for 15 minutes. 1 PM CT is 2 PM ET."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L07 (Dept B4): Halts, LULD bands, circuit breakers, reopening risk</h1>\n<p>Video: <code>Lesson07_Halts_LULD_Circuit_Breakers.mp4</code> (+ <code>.srt</code>). Educational only, paper trading only, no profit promises. V = verified from data or an official page this run; R = reported by a secondary source; S = Ross's self-reported material; E = example / made-up numbers; I = inferred / reconstructed.</p>\n<h2>1. Capability</h2>\n<p>Name the kind of halt you are looking at (LULD pause, news/regulatory halt, market-wide circuit breaker). Compute a stock's LULD bands from its reference price and tier, and say when they apply. Explain the 15-second limit state, the 5-minute pause and the reopening auction. <strong>Plan a position so a halt gap doesn't blow through your max loss</strong>: size for the gap, not just the stop.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>B3 (L06): session clock, ET↔CT, the auctions, and the fact that stops don't trigger outside regular hours. L02: order types. This lesson adds what happens when trading <em>stops</em>. Next in map order: C1 (L08) cash vs margin, settlement, good-faith violations — on Course Hub 2.</p>\n<h2>3. Explanation</h2>\n<p><strong>Three kinds of stop.</strong></p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Kind</th>\n<th>Trigger</th>\n<th>Codes (Nasdaq halt list)</th>\n<th>Hours</th>\n<th>Typical length</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>LULD trading pause</td>\n<td>quote sits at a price band for 15 s</td>\n<td>LUDP (Nasdaq-listed), M (volatility pause, other listings)</td>\n<td>9:30 AM–4:00 PM ET (8:30–3:00 CT)</td>\n<td>5 min, extendable (V: Dec 1–8: 410 of 605 ≤5 min, 146 ≈10 min, max 65 min)</td>\n</tr>\n<tr>\n<td>News / regulatory halt</td>\n<td>company news pending, SEC/exchange action</td>\n<td>T1 news pending → T3 news out, quotes resume, trading time set; also T2, T5–T7, T12, H4/H9/H10/H11, D, M1</td>\n<td>any time, incl. premarket and after-hours</td>\n<td>minutes to days</td>\n</tr>\n<tr>\n<td>Market-wide circuit breaker</td>\n<td>S&amp;P 500 down 7 / 13 / 20 % vs prior close</td>\n<td>MWC1/2/3 (MWCQ, MWC0)</td>\n<td>regular hours</td>\n<td>15 min (L1/L2 before 3:25 PM ET = 2:25 CT), rest of day (L3)</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>LULD bands (V, luldplan.com / Cboe LULD FAQ).</strong> Band = reference price × (1 ± %), rounded to the penny.</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Reference price</th>\n<th>Tier 2 (most small caps)</th>\n<th>Tier 1 (S&amp;P 500, Russell 1000, some ETPs)</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>above $3.00</td>\n<td>10 %</td>\n<td>5 %</td>\n</tr>\n<tr>\n<td>$0.75 to $3.00 (inclusive)</td>\n<td>20 %</td>\n<td>20 %</td>\n</tr>\n<tr>\n<td>under $0.75</td>\n<td>lesser of $0.15 or 75 %</td>\n<td>same</td>\n</tr>\n</tbody>\n</table></div>\n<ul>\n<li>Reference price = arithmetic mean of eligible trades over the prior 5 minutes; published when it moves ≥1 % (checked every 30 s).</li>\n<li><strong>Doubling:</strong> only in the last 25 minutes (3:35–4:00 PM ET = 2:35–3:00 CT) for Tier 1 and for Tier 2 stocks at or under $3. The old 9:30–9:45 opening doubling <strong>ended with Amendment 18 (Feb 24 2020)</strong>.</li>\n<li><strong>Limit state:</strong> best bid = upper band or best offer = lower band. Trades can still print at the band. If it doesn't clear in 15 s → 5-minute trading pause, which the primary exchange can extend.</li>\n<li><strong>Reopen:</strong> an auction at the primary listing exchange. The first price can be far from the halt price (see §4).</li>\n</ul>\n<p><strong>Premarket.</strong> No LULD before 9:30 ET (8:30 CT), so no pauses — a 60 % premarket range is possible with no protection (L6: CRE $2.65→$4.33). News halts still happen (IMUX below). Broker stops don't trigger premarket (L2/L6). Your stop is you, or software sending a limit order.</p>\n<p><strong>Market-wide circuit breakers (V, Nasdaq Trader / NYSE FAQ / investor.gov).</strong> Each level fires at most once per day. Today's levels (Wed Dec 9 2026, nasdaqtrader.com): <strong>L1 6,716.96 · L2 6,283.60 · L3 5,778.03</strong> (implied prior close ≈ 7,222.54). Last triggered March 9, 12, 16 and 18, 2020 (all Level 1); before that Oct 27 1997 under older Dow-based rules (R: SEC 2021 report, press).</p>\n<h2>4. Worked example (real data): Nasdaq halts Dec 1–8 2026 and SXTC Mon Dec 7 (Nasdaq halts RSS + Massive SIP via the paper bot, read-only; src/data_l7.py → data/l7.json)</h2>\n<p><strong>The halt list, 6 trading days (V).</strong> 671 rows by code: LUDP 539, M 66, T3 24, D 10, M1 5, H11 1, T12 1. Halts per day: Dec 1 56 · Dec 2 69 · Dec 3 160 · Dec 4 101 · Dec 7 195 · Dec 8 65.</p>\n<ul>\n<li>605 LULD pauses (LUDP+M) on 186 stock-days. Pauses by ET hour: 9→132, 10→120, 11→91, 12→69, 13→73, 14→65, 15→55 — they cluster in the first hour.</li>\n<li>26 news/regulatory halts: 4 started before 9:30 ET, 16 after 4 PM ET.</li>\n</ul>\n<p><strong>Reopen gaps (V from 1-min bars, I for direction).</strong> For each pause, gap = first reopen bar's open vs the last bar before the halt (472 after removing duplicates):</p>\n<ul>\n<li>median |gap| 4.1 %, 90th percentile 17.2 %; &gt;5 %: 210 · &gt;10 %: 120 (≈1 in 4) · &gt;20 %: 34.</li>\n<li>270 of 393 classifiable reopened further in the halt's direction (continuation, ≈69 %).</li>\n<li>In our 8:30–10:00 CT window: n = 171, median 3.3 %, 32 moved &gt;10 %, 10 moved &gt;20 %.</li>\n<li>Worst: SXTC −74.8 %, CIGL −49.9 %, JYD −44.4 %.</li>\n</ul>\n<p><strong>SXTC, Mon Dec 7 2026 (V).</strong> Prev close $3.53. Premarket high $7.55 at 6:58 AM CT. Regular open $4.835, close $0.2183, low $0.1701. Volume 38.1M. 13 halts.</p>\n<ul>\n<li><strong>8:37 AM CT pause, tick by tick.</strong> National best ask hit $4.33 at 8:36:57.5 CT. Halted at 8:37:12.503 CT, a limit state of <strong>15.0 s</strong>. The reference price rebuilt from the tape is ≈ $4.81 (I), and $4.81 × 0.90 = <strong>$4.33</strong> = the ask (V). Max ask size at $4.33: 9,400 sh. Reopened 8:42:12.504 CT: 4,945 sh @ $4.32 (Nasdaq cross).</li>\n<li><strong>12:10 PM CT halt (65 minutes).</strong> Last trade 12:10:15.100 CT @ $2.74. Reopen cross 1:15:15.685 CT: <strong>63,623 sh @ $0.69</strong>, then $0.62 — −75 %.</li>\n<li><strong>Example position (E on real prices):</strong> 100 sh @ $2.90, stop $2.75 → planned risk $15. The stop can't fill in the halt; it fills near $0.62–$0.69 → loss ≈ $221–$228, about 15× the plan.</li>\n</ul>\n<p><strong>FRSX (V).</strong> Dec 7: halted 8:41:52 CT, reopened 8:51:52 CT at $3.11 (2,341 sh) vs a last odd-lot print of $3.57. Dec 8: halted 10:49:02 CT, reopened 10:54:02.592 CT at $3.23 (last before: $3.33).</p>\n<p><strong>IMUX Tue Dec 8 — a premarket news halt (V).</strong> Last pre-halt bar 5:06 AM CT closed $7.82. Halted 5:55 AM CT (T1 → T3). Quotes back 6:25 CT ≈ $2.00, trading scheduled 6:30 CT, but the first bar was 6:45 CT, opening at $1.75 (−78 %) — inside our bot's 6–10 AM CT window.</p>\n<h2>5. Ross evidence (S)</h2>\n<p>From the Ross study (FINAL_SUMMARY / FULL_READ_FINDINGS, F11, p.3750, IPO course slide; self-reported, not verified): \"A halt can reopen far from your stop. A stop is not a max-loss guarantee.\" Beginners should avoid \"dip buys on halt resumption.\" \"Halt indications are not tradable prices.\" 2016 record: one ticker, a +$3,000 first trade, then a re-entry after a second halt ≈ −$6,000. EZGO halts hurt him 3 times; he passed on SHPH because of its halt sequence.</p>\n<h2>6. Our paper bot and halts (V, read-only; proposals only, nothing changed)</h2>\n<ul>\n<li>The scanner/dashboard gets official halt messages (Massive LULD feed: indicator 17 halted / 18 resumed; dash.py reads the Nasdaq halts RSS — 6 \"halts fetch err\" lines on Dec 7, one at 8:38:08 CT).</li>\n<li>The <strong>engine</strong> guesses halts from bars (engine.py on_bar): regular hours only; no bars for 300–900 s; reopen ≥3 % from last close; ≥5,000 sh in the last 5 bars. Then it cancels armed orders, resets the pullback count and logs \"probable_halt\".</li>\n<li>Tested on every real pause Dec 1–8: it flags 213 of 472 overall, <strong>74 of 171 in 8:30–10:00 CT</strong>. Misses (can overlap): reopen moved &lt;3 % 79; volume &lt;5k 17; gap outside 5–15 min 7. SXTC 8:37 (reopen −0.2 %) → not flagged; SXTC 12:10 (65-min gap) → never flaggable.</li>\n<li>Dashboard band estimate (scanners.py luld_band / luld_from_bars): average of last 5 closes and <strong>doubles bands before 9:45 ET and from 3:35 ET for all stocks</strong>. At SXTC 8:37 CT it would show a lower band of $3.73 (doubled, old rule) vs the real $4.33.</li>\n<li>The bot traded SXTC at 6:19 AM CT (premarket): 138 sh @ $4.34, stop $4.25, out $4.24, −$15.14 — before any of the halts.</li>\n<li><strong>Proposed fixes (need the owner's yes):</strong> use the official halt messages in the engine; drop the opening doubling (keep the closing one only for Tier 1 and ≤$3); average real trades instead of 5 closes.</li>\n</ul>\n<h2>7. Counterexample / limits</h2>\n<p>Most pauses are small: the median reopen moved ~4 %, and 31 % went against the halt's direction. Halt risk is a tail, not the norm — but the tail is what sizing has to survive. One week of data is a sample, not a law. Gaps come from 1-minute bars, not auction prints (except the SXTC/FRSX tick examples).</p>\n<h2>8. Plan a position for a halt (5 steps)</h2>\n<ol>\n<li><strong>Know the bands.</strong> Reference × (1 ± %). The dashboard's band is an estimate; the SIP's band is the real one.</li>\n<li><strong>Size for the gap, not just the stop</strong> (E): risk $50, entry $4.40, stop $4.30. Stop-only size = $50 ÷ $0.10 = 500 sh; a down-halt that reopens one band lower (10 % ≈ $0.44) costs 500 × $0.54 = $270. Halt-aware size = $50 ÷ $0.54 = 92 sh; the gap case costs ≈ $49.68.</li>\n<li><strong>Don't buy right at the upper band</strong> — a pause there can reopen lower and trap you.</li>\n<li><strong>Never market-order the reopen.</strong> Wait 1–2 minutes; use limit orders.</li>\n<li><strong>Premarket has no pauses:</strong> size smaller, and know exactly who or what sends your exit.</li>\n</ol>\n<h2>9. Common mistakes and detection</h2>\n<ol>\n<li>Treating a stop as a maximum loss → compute the gap case before entry. 2. Buying right at the upper band → check the band before you click. 3. Chasing the reopen with a market order → limit only, wait. 4. Using old band math (opening doubling ended 2020) → doubling only 3:35–4:00 ET, Tier 1 or ≤$3. 5. Forgetting premarket has no pauses but news halts can come any time.</li>\n</ol>\n<h2>10. Guided practice</h2>\n<p>G1. Tier 2, reference $1.80 at 9:15 CT: both bands? (→ $1.44 / $2.16.) Same stock at 2:45 CT? (doubled 40 % → $1.08 / $2.52.)\nG2. Tier 2, reference $5.20 at 8:40 CT: lower band? (→ $4.68; no doubling.)\nG3. Drill from the video: 9:50 CT, Tier 2, reference $3.40 → upper band $3.74.</p>\n<h2>Independent practice</h2>\n<p>I1. Pick one halted stock from today's Nasdaq halt list (nasdaqtrader.com/trader.aspx?id=TradeHalts). Write the code, halt time and reopen time in CT, and the first reopen price vs the last price before the halt.\nI2. Re-size the example in §8 for a $2.40 Tier 2 stock (20 % band) with a $0.08 stop and $50 risk: stop-only size, gap-case loss, halt-aware size.\nI3 (paper). In Webull, place a paper limit order on a stock while it is halted (if one is): does the app accept it, queue it, or reject it? Write down exactly what you see (UNVERIFIED in this course).</p>\n<h2>11. Assessment</h2>\n<p>Video quiz Q1–Q5 + drill; answer key in docs/L07_quiz_answer_key.md. Pass = 5/5 with the reason for each, plus I2 correct.</p>\n<h2>12. Remediation</h2>\n<p>Missed band math → re-watch Part 2 and do G1–G2 twice. Missed limit state/reopen → re-watch Parts 3–4 (SXTC tick chart). Missed gap sizing → redo §8 step 2 with new numbers. Missed MWCB → re-watch Part 8 and say the levels and the 2:25 CT cutoff aloud.</p>\n<h2>13. Reference sheet</h2>\n<p>LULD 8:30 AM–3:00 PM CT only · Tier 2: &gt;$3 10 %, $0.75–$3 20 %, &lt;$0.75 min($0.15, 75 %) · Tier 1 &gt;$3 5 % · reference = 5-min average trade price · doubled 2:35–3:00 CT for Tier 1 and ≤$3 only · 15 s at band → 5-min pause (often longer) · reopen = auction, median move 4 %, 1 in 4 &gt;10 % (Dec 1–8) · news halts any time (T1 → T3) · MWCB −7 / −13 % → 15 min before 2:25 CT, −20 % → day over · size = risk ÷ (stop distance + one band).</p>\n<h2>Sources (accessed Dec 9 2026)</h2>\n<ul>\n<li>LULD Plan: https://www.luldplan.com/ (V) · Cboe LULD FAQ: https://www.cboe.com/us/equities/trading/offerings/luld/ (V)</li>\n<li>Nasdaq halt codes: https://www.nasdaqtrader.com/Trader.aspx?id=TradeHaltCodes (V) · Nasdaq halts RSS: https://www.nasdaqtrader.com/rss.aspx?feed=tradehalts (V, Nov 23–Dec 8 saved in work/l7/)</li>\n<li>Nasdaq MWCB levels: https://www.nasdaqtrader.com/Trader.aspx?id=CircuitBreaker (V) · NYSE MWCB FAQ (V) · investor.gov circuit breakers (V) · SEC staff MWCB report 2021 (R)</li>\n<li>Massive (Polygon) SIP trades/quotes/bars via the paper bot's client, read-only, script piped over ssh stdin, nothing written on the server (V)</li>\n<li>Ross study files (S); rossbot engine.py / scanners.py / massive.py / dash.py, read-only (V)</li>\n</ul>",
   "keyHtml": "<h1>Lesson L07 · Quiz and practice answer key (Halts, LULD, circuit breakers)</h1>\n<p>Educational only. Pass mark: 5/5 with the reason for each. A quiz score is not proof you're ready to trade.</p>\n<p><strong>Drill.</strong> 9:50 AM CT (10:50 ET), Tier 2, 5-minute average $3.40. Upper band? <strong>A $3.74</strong> — above $3 → 10 %: $3.40 × 1.10. B $4.08 = 20 % (wrong tier, or the old opening doubling, ended Feb 2020). C $3.57 = 5 % (Tier 1).</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Q</th>\n<th>Question</th>\n<th>Answer</th>\n<th>Why</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n<td>Tier 2, reference $2.50, 10 AM CT: upper band?</td>\n<td><strong>B $3.00</strong></td>\n<td>$0.75–$3.00 → 20 %: $2.50 × 1.20</td>\n</tr>\n<tr>\n<td>2</td>\n<td>How long at the band before a 5-min pause?</td>\n<td><strong>B 15 seconds</strong></td>\n<td>Limit state 15 s. SXTC: ask $4.33 at 8:36:57.5 CT, paused 8:37:12.5 CT</td>\n</tr>\n<tr>\n<td>3</td>\n<td>SXTC halted at $2.74, stop $2.60: where did the stop fill?</td>\n<td><strong>C about $0.62–$0.69</strong></td>\n<td>No fills in a halt; reopen cross 63,623 sh @ $0.69, then $0.62</td>\n</tr>\n<tr>\n<td>4</td>\n<td>7:15 AM CT, +30 % in one minute: LULD pause?</td>\n<td><strong>B No</strong></td>\n<td>LULD runs 8:30 AM–3:00 PM CT only; a news halt is still possible (IMUX)</td>\n</tr>\n<tr>\n<td>5</td>\n<td>S&amp;P 500 −7 % at 1:00 PM CT?</td>\n<td><strong>B 15-minute market-wide halt</strong></td>\n<td>Level 1 before 3:25 PM ET (2:25 CT); 1 PM CT = 2 PM ET</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>Guided practice.</strong> G1: $1.44 / $2.16; at 2:45 CT (doubled, ≤$3) $1.08 / $2.52. G2: $4.68. G3: $3.74.</p>\n<p><strong>I2.</strong> $2.40 is in the $0.75–$3 tier → 20 % band ≈ $0.48. Stop-only: $50 ÷ $0.08 = 625 sh; gap case 625 × ($0.08 + $0.48) = $350. Halt-aware: $50 ÷ $0.56 ≈ 89 sh (gap case ≈ $49.84).</p>\n<p><strong>Rubric for I1:</strong> code correct (LUDP/M/T1/T3…), times in CT, gap % computed with sign = 1 pt each.</p>"
  },
  {
   "n": 8,
   "status": "ready",
   "title": "Cash, Margin, Settlement & Good-Faith Violations",
   "short": "Cash, Margin, Settlement & Good-Faith Violations",
   "unitCode": "C1",
   "unit": "Accounts, rules, taxes & costs",
   "duration": "14:27",
   "video": "videos/lesson08.mp4",
   "poster": "assets/img/lesson08_poster.jpg",
   "thumb": "assets/img/lesson08_thumb.jpg",
   "seconds": 866.5,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 50.8,
     "label": "PART 1",
     "title": "Two kinds of account"
    },
    {
     "t": 103.9,
     "label": "PART 2",
     "title": "Settlement: T plus one"
    },
    {
     "t": 158.6,
     "label": "PART 3",
     "title": "Settled and unsettled cash"
    },
    {
     "t": 185.7,
     "label": "PART 4",
     "title": "The good faith violation"
    },
    {
     "t": 236.4,
     "label": "PART 5",
     "title": "Free riding: the harsher cousin"
    },
    {
     "t": 262.1,
     "label": "PART 6",
     "title": "Replay: the bot's real morning, in a cash account"
    },
    {
     "t": 354.5,
     "label": "PART 7",
     "title": "A bigger sample, and what it says about our bot"
    },
    {
     "t": 407.4,
     "label": "PART 8",
     "title": "The pattern day trader rule, and what replaced it"
    },
    {
     "t": 467.4,
     "label": "PART 9",
     "title": "What Webull says, and what to check"
    },
    {
     "t": 519.5,
     "label": "PART 10",
     "title": "Ross: small account vs big account"
    },
    {
     "t": 575.7,
     "label": "PART 11",
     "title": "Your $985: a settled-cash plan"
    }
   ],
   "videoAbout": "The paper bot's 5 real Dec 8 trades replayed in a $1,000 cash account with settled and unsettled cash tanks, cash vs margin, T+1 settlement on a December calendar, good-faith violations and Webull's penalty ladder, free riding, the bot's backtests replayed, the old PDT rule and FINRA 26-10, Webull's conflicting pages, Ross's account resets, a settled-cash plan for $985, a drill and a 5-question quiz.",
   "learn": [
    "Work out settlement dates, including weekends and holidays.",
    "Tell a good-faith violation from free riding.",
    "Know what the new FINRA rule changes and what it doesn't."
   ],
   "takeaways": [
    "Most stock trades settle one business day later (T+1). A Friday sale settles Monday.",
    "A good-faith violation is buying with unsettled money and selling before it settles. At Webull, 3 of them mean settled funds only for 90 days.",
    "Replayed in a $1,000 cash account, the bot's Dec 8 trades 3, 4 and 5 would have been violations, even though the paper result was +$6.86.",
    "Under $2,000 of margin equity there's no leverage. At about $985 you trade your own cash.",
    "Before every buy in a cash account, ask: is this no bigger than the settled cash I have left? Which day-trading rule applies to your account is still unverified."
   ],
   "extras": [],
   "quiz": [
    {
     "q": "You sell a stock on Friday Dec 11 at 9 AM CT. When does that cash settle?",
     "opts": [
      "Friday, Dec 11",
      "Monday, Dec 14",
      "Tuesday, Dec 15"
     ],
     "ans": 1,
     "why": "T+1 counts business days, so Friday's sale settles Monday. Webull settles trades made before 8 PM ET (7 PM CT) on the next business day (FAQ 11160)."
    },
    {
     "q": "$1,000 settled. You buy $240 and $221 (both sold), then buy $627. Is selling the $627 today a GFV?",
     "opts": [
      "No, it's under $1,000",
      "Yes: about $88 of it is unsettled cash",
      "Only if the trade loses"
     ],
     "ans": 1,
     "why": "$1,000 − $240.50 − $220.99 = $538.51 settled left, so $88.05 came from unsettled sale proceeds. This was the bot's real 3rd trade on Dec 8."
    },
    {
     "q": "What does Webull do after a 4th Good Faith Violation?",
     "opts": [
      "Nothing",
      "Settled funds only for 90 days",
      "Liquidate only for 90 days"
     ],
     "ans": 2,
     "why": "FAQ 10775: 3 GFVs → settled funds only for 90 days; 4 → liquidate only for 90 days. Each expires 1 year and 1 day after its due date, and a deposit can't erase one."
    },
    {
     "q": "A $985 margin account under the new FINRA rule. How much leverage?",
     "opts": [
      "4× intraday",
      "2× overnight",
      "None"
     ],
     "ans": 2,
     "why": "Leverage needs $2,000 of equity (FINRA; Webull FAQ 10950). Below that a margin account trades only your own cash."
    },
    {
     "q": "You sell on Thursday Dec 24 2026. When does it settle?",
     "opts": [
      "Friday, Dec 25",
      "Monday, Dec 28",
      "Tuesday, Dec 29"
     ],
     "ans": 1,
     "why": "Dec 25 is an NYSE holiday and Dec 26–27 is a weekend, so the next business day is Monday Dec 28. (Dec 24 also closes early, at noon CT.)"
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L08 (Dept C1): Cash vs margin, settlement (T+1), settled funds, cash-account violations — and how PDT → FINRA 26-10 interacts</h1>\n<p>Video: <code>Lesson08_Cash_Margin_Settlement_GFV.mp4</code> (+ <code>.srt</code>). Educational only, paper trading only, no profit promises, not account advice. V = verified this run from an official page or data; R = reported by a secondary source; S = Ross's self-reported material; E = example / made-up numbers; I = inferred / our calculation.</p>\n<h2>1. Capability</h2>\n<p>Before any buy in a cash account, say whether the money is <strong>settled</strong> or <strong>unsettled</strong> and whether selling that position today would be a <strong>Good Faith Violation (GFV)</strong>; compute a settlement date (T+1, business days, holidays); tell a GFV from <strong>free riding</strong>; know what changes (and what doesn't) between a cash and a margin account under FINRA Notice 26-10; and run a settled-cash plan for a ≈ $985 account.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>A3 (L04): equity and buying power, Webull's $2,000 margin minimum. L02 §7 introduced the five-point Webull account check and one GFV practice item (I3); this lesson goes deeper: settlement mechanics, the rule text, penalties, free riding, the bot's real trades in a cash account, the PDT → 26-10 change. L06: the overnight session and the holiday calendar. Next: <strong>C2 (L09)</strong> — FINRA 26-10 intraday margin in detail and reading Webull buying power / per-stock limits.</p>\n<h2>3. Explanation</h2>\n<p><strong>Two account types.</strong></p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th></th>\n<th>Cash account</th>\n<th>Margin account</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Pay for buys</td>\n<td>100 % with your own money</td>\n<td>broker may lend against your securities</td>\n</tr>\n<tr>\n<td>Leverage</td>\n<td>none</td>\n<td>only with ≥ <strong>$2,000</strong> equity (FINRA investor page, V); Webull same (FAQ 10950, V)</td>\n</tr>\n<tr>\n<td>Short selling</td>\n<td>no</td>\n<td>yes, Webull needs ≥ $2,000 margin equity (FAQ 253, V)</td>\n</tr>\n<tr>\n<td>Day trades</td>\n<td>unlimited <strong>with settled cash</strong> (Webull FAQ 10954 / 11160, V via L02)</td>\n<td>old PDT rule, or 26-10 intraday margin once the broker applies it</td>\n</tr>\n<tr>\n<td>Settlement violations</td>\n<td>GFV, free riding, 90-day freeze</td>\n<td>not GFVs (cash-account concept, I)</td>\n</tr>\n<tr>\n<td>Extra risks</td>\n<td>—</td>\n<td>interest; maintenance ≥ 25 % of long market value, intraday under 26-10 (V); firm can sell without notice (investor.gov, V via L04)</td>\n</tr>\n</tbody>\n</table></div>\n<p>Below $2,000 a margin account can still trade, <strong>unleveraged, with only your own cash</strong> (FINRA investor page, V).</p>\n<p><strong>Settlement.</strong> Trade date = T. Since <strong>May 28 2024</strong> most U.S. securities settle <strong>T+1</strong> (SEC Rule 15c6-1 amendments; SEC T+1 FAQ and investor.gov bulletin, V). History: ~T+5 → T+3 (1993) → T+2 (2017) → T+1 (2024) (SEC statement 2024-62, V). Webull: stocks/ETFs/options settle the next business day <strong>if traded before 8:00 PM ET (7:00 PM CT)</strong> (FAQ 11160, V); overnight-session trades after that settle a day later (I). Business days skip weekends and NYSE holidays (V, L06 calendar): Fri → Mon; <strong>Thu Dec 24 2026 → Mon Dec 28</strong> (Dec 25 closed); Thu Dec 31 2026 → Mon Jan 4 2027 (Jan 1 closed). Settlement also needs the banks open; check the settlement date on your trade confirmation when in doubt (I).</p>\n<p><strong>Two buckets.</strong> Settled cash = paid for, free. Unsettled cash = sale proceeds not yet settled. <strong>Webull cash buying power = settled + unsettled + eligible instant-deposit credit</strong> (FAQ 11160, V), so the app lets you <em>buy</em> with unsettled money; the issue is the <em>sale</em>. FAQ 11160 also says that if you sell a position bought with unsettled funds before they settle, your buying power doesn't fully recover until the original funds settle (V).</p>\n<p><strong>Good Faith Violation (Webull FAQ 10775, V).</strong> \"A Good Faith Violation occurs when a stock is bought using unsettled funds and then sold before the original funds have settled.\" Webull's example: sell ABC Monday (settles Tuesday), use the proceeds to buy XYZ Monday, sell XYZ Monday → GFV.</p>\n<ul>\n<li>After <strong>3</strong> GFVs: settled funds only for <strong>90 days</strong>, starting the day after the 3rd.</li>\n<li>After <strong>4</strong>: <strong>liquidate only</strong> for 90 days.</li>\n<li>GFVs <strong>can't be cleared</strong> by deposits or liquidation; each expires 1 year and 1 day after its due date.</li>\n<li>Other brokers may count and restrict differently (check your own broker's page).</li>\n<li>The name: Regulation T lets a broker accept a cash-account buy if it \"accepts in good faith the customer's agreement that the customer will promptly make full cash payment for the security or asset before selling it\" (12 CFR 220.8(a)(1)(ii), V). Calling a breach a \"good faith violation\" is industry usage (I).</li>\n</ul>\n<p><strong>Free riding (V: 12 CFR 220.8(c); investor.gov \"Freeriding\" and \"Trading in Cash Accounts\" bulletin, updated Aug 7 2026).</strong> Buying a security and selling it <strong>before paying for it</strong> — the sale proceeds of that same security pay for the purchase. Reg T: the privilege of delaying payment is withdrawn for <strong>90 calendar days</strong> (the \"freeze\"); during it you can still buy, but must pay in full on trade date. One occurrence is enough. Webull: unsettled funds are excluded from cash buying power for 90 calendar days (FAQ 11160, V). The freeze is avoided if full payment arrives by settlement with funds that aren't the sale proceeds (bulletin, V).</p>\n<p><strong>PDT → FINRA Regulatory Notice 26-10 (V: notice + FINRA investor page).</strong></p>\n<ul>\n<li>Old rule (≈ 25 years, \"nearly a quarter of a century\"): in a <strong>margin</strong> account, 4+ day trades in 5 business days → pattern day trader → $25,000 minimum equity to keep day trading (Webull FAQ 10954 text, V). Cash accounts had no count → the usual small-account workaround.</li>\n<li>26-10: published Apr 20 2026, <strong>effective Jun 4 2026</strong>, members may <strong>phase in until Oct 20 2027</strong>. Replaces the day-trading margin rules \"in their entirety\": no day-trade count, no PDT designation, no $25,000 minimum. New Rule 4210(d)(2): members determine an <strong>intraday margin deficit</strong> (highest shortfall after an \"IML-reducing\" transaction); it must be satisfied as promptly as possible; outstanding until satisfied or the 15th business day; a customer who <strong>makes a practice</strong> of not satisfying deficits by the 5th business day gets a <strong>90-day freeze</strong> on creating debit balances/short positions (deficits ≤ the lesser of 5 % of equity or $1,000, or extraordinary circumstances, don't count as a practice). Maintenance margin (25 %) now applies through the day. Firms may monitor in real time and block trades, or compute once at end of day.</li>\n<li>It's a <strong>margin</strong> rule: cash-account settlement, GFVs and free riding are unchanged (I from the rule's scope: it amends Rule 4210 margin requirements; \"other than a good faith account\").</li>\n</ul>\n<p><strong>Webull's pages (read Dec 9 2026, V) conflict.</strong> webull.com/pdt-info: \"Old PDT Rule (Ending June 3rd, 2026)\", \"New intraday trading margin regulations (Effective June 4th, 2026)\", \"Accounts are not restricted by number of day trades\", margin calls become \"Intraday Margin Deficit (IMD) Calls\". FAQ 10954 still describes the 3-in-5 limit, \"Day Trades Left\", PDT flags/resets, and says \"We will share more information on when we will implement the new rules as the effective date approaches.\" → <strong>Which rule applies to his account is UNVERIFIED.</strong></p>\n<h2>4. Worked example (real data): the paper bot's Tue Dec 8 morning replayed in a $1,000 cash account</h2>\n<p>Source: ross_match live paper ledger (read-only via ssh, work/l8/fetch8.py → work/l8/raw8.json → src/data_l8.py → data/l8.json). Fills are simulated. Allocation rule: buys use settled cash first, then unsettled (I: common practice; Webull doesn't publish its allocation).</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>#</th>\n<th>Buy (CT)</th>\n<th>Shares @ price</th>\n<th>Cost</th>\n<th>Paid from</th>\n<th>Sold (CT)</th>\n<th>Status</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n<td>6:21</td>\n<td>65 CRE @ $3.70</td>\n<td>$240.50</td>\n<td>settled</td>\n<td>6:33</td>\n<td>OK</td>\n</tr>\n<tr>\n<td>2</td>\n<td>6:48</td>\n<td>41 FRSX @ $5.39</td>\n<td>$220.99</td>\n<td>settled (left: $538.51)</td>\n<td>6:51</td>\n<td>OK</td>\n</tr>\n<tr>\n<td>3</td>\n<td>6:52</td>\n<td>178 CRE @ $3.52</td>\n<td>$626.56</td>\n<td>$538.51 settled + <strong>$88.05 unsettled</strong></td>\n<td>7:01</td>\n<td><strong>GFV #1</strong></td>\n</tr>\n<tr>\n<td>4</td>\n<td>7:22</td>\n<td>113 CRE @ $3.65</td>\n<td>$412.45</td>\n<td><strong>unsettled</strong></td>\n<td>7:27</td>\n<td><strong>GFV #2</strong></td>\n</tr>\n<tr>\n<td>5</td>\n<td>7:42</td>\n<td>73 CRE @ $3.67</td>\n<td>$267.91</td>\n<td><strong>unsettled</strong></td>\n<td>7:47</td>\n<td><strong>GFV #3</strong></td>\n</tr>\n</tbody>\n</table></div>\n<p>Total bought $1,768.41 on $1,000. Paper P&amp;L +$6.86 (bot fee model). Under Webull's rule, 3 GFVs → settled funds only from Wed Dec 9 for 90 days (≈ Mar 9 2027) (I).\n<strong>Settled-cash-only version (E on real prices):</strong> trades 1–2 unchanged, trade 3 cut to 152 sh ($538.51 ÷ $3.52), trades 4–5 skipped → <strong>+$5.27</strong> (model fees $0.0035/sh/side) vs +$6.86, <strong>0 GFVs</strong>.</p>\n<p><strong>Bigger sample (V ledger, I replay).</strong> Bot profile <code>exact</code>, runs <code>bt_insample_verified</code> (Jun 3–Aug 28 2026: 22 days, 44 trades) and <code>bt_oos_verified</code> (Sep 14–Dec 4 2026: 20 days, 31 trades); each day restarted at $1,000 settled; trades larger than all cash skipped.</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Sample</th>\n<th>Trades</th>\n<th>Fit in settled cash</th>\n<th>GFV</th>\n<th>Bigger than all cash</th>\n<th>3rd GFV</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>In-sample</td>\n<td>44</td>\n<td>28</td>\n<td>11</td>\n<td>5</td>\n<td>Jul 13 2026</td>\n</tr>\n<tr>\n<td>Out-of-sample</td>\n<td>31</td>\n<td>17</td>\n<td>5 (4 on Nov 10, a 5-trade day)</td>\n<td>9</td>\n<td>Nov 10 2026</td>\n</tr>\n<tr>\n<td><strong>Total</strong></td>\n<td><strong>75</strong></td>\n<td><strong>45</strong></td>\n<td><strong>16</strong></td>\n<td><strong>14</strong></td>\n<td>—</td>\n</tr>\n</tbody>\n</table></div>\n<p>The \"bigger than all cash\" trades exist because profiles.json <code>base.account.buying_power_multiple = 6.0</code> (\"6x leverage at an international broker\", Ross P1 PDF), with no leverage only below $5. A U.S. account under $2,000 has 1× (V: FINRA). <code>rossbot/engine.py buying_power()</code> = equity × multiple; there is <strong>no settled-cash model</strong> anywhere in the engine (grep, V).\n<strong>Proposals (not made; need the owner's yes):</strong> (1) a cash-account mode that tracks settled vs unsettled cash and sizes each buy to the settled cash left (or marks it \"hold overnight\"); (2) <code>buying_power_multiple 1.0</code> for any profile meant to mirror a U.S. account under $2,000.</p>\n<h2>5. Ross evidence (S)</h2>\n<ul>\n<li>Small Account Challenge reset history: 6× margin → Webull no-leverage → Webull cash reset (\"Cash Acct with No Leverage\", contradiction C9) → Robinhood → Schwab 2× → Webull $2,000 margin. Nov–Dec 2026 run: \"Individual Margin\", NAV $2,000, intraday BP $8,000, overnight BP $4,000 (pp. 9727, 9911–9943).</li>\n<li>Day 2 (Tue Dec 1): 14 rounds, PARA rounds of about $2,900 each, TAV $3,091.42 → $4,192.94. <strong>In a cash account (I):</strong> only round 1 fits in settled cash; rounds 2+ would be bought with unsettled proceeds and sold the same day → GFV #3 by round 4 → settled-only, #4 → liquidate-only. That pace is only possible on margin.</li>\n<li>Dec 2: small account +$944.19 vs big account (Lightspeed, full margin) −$73,493.40 on the same tickers. Account rules change what you <em>can</em> do, not your edge.</li>\n<li>The bot's 6× default came from Ross's offshore-broker remark (P1 PDF: \"6x leverage at an international broker\").</li>\n</ul>\n<h2>6. Counterexample / limits</h2>\n<ul>\n<li>The bot's $6.86 vs $5.27: respecting settled cash barely changed the result that day — on another day skipping trades 4–5 could cost a winner or save a loser. Settled-cash rules are about staying unrestricted, not about P&amp;L.</li>\n<li>A GFV needs a <strong>sale before settlement</strong>. Buying with unsettled cash and holding to the next business day is fine. Day trading in a cash account with settled cash is unlimited.</li>\n<li>Our replay assumes settled-first allocation and a daily reset to $1,000; a real account carries P&amp;L and unsettled cash across days.</li>\n</ul>\n<h2>7. Your ≈ $985: a settled-cash plan (if the account is a cash account)</h2>\n<ol>\n<li>Before every buy: <strong>is this buy ≤ the settled cash left?</strong> Yes → sell any time. No → smaller, or be ready to hold until the cash settles.</li>\n<li>Daily budget = <strong>settled cash at the open</strong>, shared by all trades: 1 × $985, or 2 × ≈ $490, or 4 × ≈ $245 (E).</li>\n<li>Today's sales = tomorrow's settled cash (T+1).</li>\n<li>Write the settled number on the morning plan, read from the app.</li>\n<li>Count GFVs (12-month window). At Webull 3 restricts you; treat even 1 as a stop sign.\n<strong>If Webull applies 26-10 to his account:</strong> a margin account under $2,000 = no leverage, no day-trade count, no GFV concept; same-day reuse of sale proceeds in a margin account is generally allowed (R: brokerage-review.com) — <strong>UNVERIFIED for his account; confirm with Webull support in writing before changing anything. This is not a recommendation to switch.</strong></li>\n</ol>\n<h2>8. Common mistakes and detection</h2>\n<ol>\n<li>Treating buying power as settled cash → read \"settled cash\" separately before each buy. 2. Thinking day trading in a cash account is the violation → it's using unsettled money and selling before it settles. 3. Forgetting weekends/holidays → check the NYSE calendar (Dec 25, Jan 1). 4. Believing 26-10 ended GFVs → it's a margin rule. 5. Copying a bot/trader whose sizes assume leverage you don't have (bot 6×, Ross 4× intraday).</li>\n</ol>\n<h2>9. Guided practice</h2>\n<p>G1. Sell Tue Dec 22 at 8 AM CT. Settles? (Wed Dec 23.) Sell Thu Dec 31? (Mon Jan 4 2027.)\nG2. Cash, $985 settled, Mon. Buy $600 at 7:00 CT, sell 7:30 for $640. Buy $300 at 8:00 CT. GFV if sold today? (No: $385 settled was still left.) Then buy $300 more at 9:00 CT and sell at 9:30? (Yes: $85 settled left, $215 from unsettled proceeds.)\nG3. Drill from the video (answer B): $185 settled left; $450 buy needs $265 unsettled → GFV if sold today; safe 61 sh × $3.00 = $183.</p>\n<h2>Independent practice</h2>\n<p>I1. Open your Webull app: write the account type (Cash/Margin), whether \"Day Trades Left\" appears, and the settled vs unsettled cash numbers if shown. Ask support in writing which day-trading rule applies to your account.\nI2. Replay your own (or a paper) trading day with the five rules: which buys would have been GFVs?\nI3. Explain in two sentences the difference between a GFV and free riding, with one example each.</p>\n<h2>10. Assessment</h2>\n<p>Video drill + quiz Q1–Q5 (key: docs/L08_quiz_answer_key.md). Pass = 5/5 with reasons, plus G2 correct.</p>\n<h2>11. Remediation</h2>\n<p>Missed settlement dates → re-watch Part 2 and do G1. Missed GFV logic → re-watch Parts 3–4 and the replay (Part 6), redo G2 with a written bucket table. Confused GFV vs free riding → Part 5 + I3. Confused PDT/26-10 → Part 8–9; remember \"margin rule, phase-in to Oct 20 2027, check the app\".</p>\n<h2>12. Reference sheet</h2>\n<p>Cash = your money, settled + unsettled · T+1 business days (since May 28 2024) · Webull: trades before 8 PM ET / 7 PM CT settle next business day · Fri → Mon · Dec 24 → Dec 28 · Webull cash BP = settled + unsettled + instant deposit · GFV = buy with unsettled, sell before it settles · Webull: 3 → settled only 90 d, 4 → liquidate only 90 d, expire 1 yr + 1 d, can't be cleared · free riding = never paid, one → 90-day freeze · leverage &amp; shorting need $2,000 · 26-10: no PDT/$25K (margin), eff. Jun 4 2026, phase-in to Oct 20 2027 · Webull pages conflict → check \"Day Trades Left\".</p>\n<h2>Sources (accessed Dec 9 2026)</h2>\n<ul>\n<li>FINRA Regulatory Notice 26-10: https://www.finra.org/rules-guidance/notices/26-10 (V) · FINRA \"Understanding the New Intraday Margin Requirements\": https://www.finra.org/investors/insights/intraday-margin-requirements (V)</li>\n<li>12 CFR 220.8 (Reg T cash account): https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-220/section-220.8 (V)</li>\n<li>investor.gov \"Freeriding\": https://www.investor.gov/introduction-investing/investing-basics/glossary/freeriding (V) · \"Trading in Cash Accounts\" bulletin: https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-9 (V)</li>\n<li>SEC T+1: https://www.sec.gov/exams/educationhelpguidesfaqs/t1-faq (V) · https://www.sec.gov/newsroom/press-releases/2024-62 (V) · investor.gov T+1 bulletin (V)</li>\n<li>Webull FAQ 11160 Buying Power: https://www.webull.com/help/faq/11160-Buying-Power (V) · FAQ 10775 Margin Calls in a Cash Account: https://www.webull.com/help/faq/10775-Margin-Calls-in-a-Cash-Account (V) · FAQ 10954 Day Trading Rules: https://www.webull.com/help/faq/10954 (V) · https://www.webull.com/pdt-info (V)</li>\n<li>Secondary (R): greenwick.trade (Nov 2026); brokerage-review.com Webull unsettled cash (Nov 2026)</li>\n<li>Paper bot ledger + config + engine (read-only, V); Ross study FINAL_SUMMARY §11–12, C9, DIGEST (S)</li>\n</ul>",
   "keyHtml": "<h1>Lesson L08 · Quiz and practice answer key (Cash vs margin, settlement, GFV, free riding, PDT → 26-10)</h1>\n<p>Educational only. Pass mark: 5/5 with the reason for each, plus G2. A quiz score is not proof you're ready to trade.</p>\n<p><strong>Drill.</strong> Cash, $985 settled. 7:05 CT buy 200 @ $4.00 ($800), sell 7:20 for $820; 7:45 buy 150 @ $3.00 ($450); sell 8:10? <strong>B — Yes, GFV; largest safe buy ≈ $185 (61 sh × $3.00 = $183).</strong> $985 − $800 = $185 settled; the $450 buy uses $265 unsettled. A (buying power $1,005) confuses buying power with settled cash. C is wrong: up to $185 is safe. Acceptable alternative: \"hold the $450 position until the next business day\".</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Q</th>\n<th>Question</th>\n<th>Answer</th>\n<th>Why</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n<td>Sell Fri Dec 11, 9 AM CT: settles?</td>\n<td><strong>B Mon Dec 14</strong></td>\n<td>T+1 business days; before 7 PM CT (8 PM ET)</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$1,000 settled; buys $240.50, $220.99 (both sold), then $626.56: sell today = GFV?</td>\n<td><strong>B Yes, $88.05 unsettled</strong></td>\n<td>$538.51 settled &lt; $626.56 (the bot's real 3rd trade Dec 8)</td>\n</tr>\n<tr>\n<td>3</td>\n<td>Webull after a 4th GFV?</td>\n<td><strong>C Liquidate only, 90 days</strong></td>\n<td>FAQ 10775: 3 → settled funds only 90 d; 4 → liquidate only 90 d</td>\n</tr>\n<tr>\n<td>4</td>\n<td>$985 margin account under 26-10: leverage?</td>\n<td><strong>C None</strong></td>\n<td>Leverage needs $2,000 equity (FINRA; Webull FAQ 10950)</td>\n</tr>\n<tr>\n<td>5</td>\n<td>Sell Thu Dec 24 2026: settled?</td>\n<td><strong>B Mon Dec 28</strong></td>\n<td>Fri Dec 25 NYSE holiday</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>Guided practice.</strong> G1: Wed Dec 23; Mon Jan 4 2027. G2: first $300 buy OK ($385 settled left → $85 after); second $300 buy uses $215 unsettled → GFV if sold that day. G3: B as above.</p>\n<p><strong>Rubric I1 (5 pts):</strong> account type with exact label (1), Day Trades Left present/absent (1), settled and unsettled numbers (1), support question sent in writing (1), reply saved (1).</p>\n<p><strong>Rubric I3 (4 pts):</strong> correct GFV definition (1) + example (1); correct free-riding definition (1) + example (1).</p>"
  },
  {
   "n": 9,
   "status": "ready",
   "title": "FINRA 26-10 Intraday Margin & Your Real Buying Power",
   "short": "FINRA 26-10 Intraday Margin & Your Real Buying Power",
   "unitCode": "C2",
   "unit": "Accounts, rules, taxes & costs",
   "duration": "14:10",
   "video": "videos/lesson09.mp4",
   "poster": "assets/img/lesson09_poster.jpg",
   "thumb": "assets/img/lesson09_thumb.jpg",
   "seconds": 849.6,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 61.8,
     "label": "PART 1",
     "title": "The one number behind a margin account"
    },
    {
     "t": 114.2,
     "label": "PART 2",
     "title": "What lowers it, and where leverage comes from"
    },
    {
     "t": 169.6,
     "label": "PART 3",
     "title": "The deficit: the deepest dip, not the sum"
    },
    {
     "t": 216.8,
     "label": "PART 4",
     "title": "The clocks: 5th and 15th business day"
    },
    {
     "t": 273.4,
     "label": "PART 5",
     "title": "How a broker enforces it"
    },
    {
     "t": 310.3,
     "label": "PART 6",
     "title": "Webull's per-stock leverage"
    },
    {
     "t": 389.4,
     "label": "PART 7",
     "title": "Real prices: the bot's Dec 8 trades in a $2,000 margin account"
    },
    {
     "t": 468.3,
     "label": "PART 8",
     "title": "What this means for our paper bot"
    },
    {
     "t": 523,
     "label": "PART 9",
     "title": "Ross: $2,000 that shows $8,000"
    },
    {
     "t": 560.1,
     "label": "PART 10",
     "title": "Read your own app: six checks"
    }
   ],
   "videoAbout": "Ross's real QXL order ticket on Dec 3 rejected at 972 shares and 1/1 leverage despite $22,566 of intraday buying power, the intraday margin level as a gauge, which trades lower it, the deficit as the deepest dip on a real day of bot trades, the 5th and 15th business-day clocks on a December calendar, real-time blocking vs end-of-day calls, Webull's price tiers, the bot's Dec 8 trades replayed in a $2,000 margin account, a six-step app check, a drill and a 5-question quiz.",
   "learn": [
    "Know your margin cushion before any buy in a margin account.",
    "Find the real maximum shares for a stock, not just your buying power.",
    "Understand what happens if a trade pushes your cushion below zero."
   ],
   "takeaways": [
    "A day's margin deficit is the deepest dip of the day, not the sum of every shortfall.",
    "Webull's price tiers: above $5 allows 4× intraday, $3–$4.99 allows 2×, and under $2.99 allows none.",
    "The order ticket's Max Shares and Leverage are your real limit. Ross's QXL ticket allowed only 972 shares at 1/1, despite $22,566 of buying power.",
    "A deficit has to be covered as promptly as possible. Missing the 5th business day repeatedly can mean a 90-day freeze on new debit.",
    "Replayed in a $2,000 margin account with tier-legal sizing, the bot's Dec 8 trades lost $415.34 (−21%), against +$6.86 on its $1,000 paper setup."
   ],
   "extras": [],
   "quiz": [
    {
     "q": "Under FINRA 26-10, what is a day's intraday margin deficit?",
     "opts": [
      "The sum of every shortfall",
      "The deepest negative IML after a trade",
      "Day trades × $25,000"
     ],
     "ans": 1,
     "why": "Rule 4210(a)(19): the largest negative IML after any IML-reducing trade that day."
    },
    {
     "q": "At Webull, a long stock at $2.50. Using the table, how much leverage?",
     "opts": [
      "4×",
      "2×",
      "None (1×)"
     ],
     "ans": 2,
     "why": "Webull FAQ 559: below $2.99 → 100% initial and maintenance → no leverage."
    },
    {
     "q": "Equity $5,641.56. The stock is set to 1/1. Limit $5.80. Max shares?",
     "opts": [
      "972",
      "1,945",
      "3,890"
     ],
     "ans": 0,
     "why": "$5,641.56 ÷ $5.80 = 972.7 → 972 (Ross's QXL ticket, Dec 3)."
    },
    {
     "q": "A $2,000 margin account, an $80 deficit. Does it count toward a 'practice'?",
     "opts": [
      "Yes, every deficit counts",
      "No: under the $100 de minimis",
      "Only if it's over $1,000"
     ],
     "ans": 1,
     "why": "De minimis = lesser of 5% of equity or $1,000 = $100 here. Still must be covered."
    },
    {
     "q": "A deficit on Fri Dec 18 2026. Which is the 5th business day after it?",
     "opts": [
      "Wed Dec 23",
      "Fri Dec 25",
      "Mon Dec 28"
     ],
     "ans": 2,
     "why": "Dec 21, 22, 23, 24 = 1–4; Dec 25 market holiday; Mon Dec 28 = 5."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L09 (Dept C2): FINRA 26-10 intraday margin in detail — and reading your real Webull buying power, stock by stock</h1>\n<p>Video: <code>Lesson09_Intraday_Margin_Real_Buying_Power.mp4</code> (+ <code>.srt</code>). Educational only, paper trading only, no profit promises, not account advice. V = verified this run from an official page or data; R = reported by a secondary source; S = Ross's self-reported material; E = example / made-up numbers; I = inferred / our calculation. \"Real prices, example sizes\" means the prices and times are real and the share counts are ours.</p>\n<h2>1. Capability</h2>\n<p>For any margin account and any stock: compute the <strong>intraday margin level (IML)</strong> before and after a buy, say whether the buy creates an <strong>intraday margin deficit</strong> and how big it is (the deepest dip, not the sum), count the <strong>5th and 15th business days</strong> with holidays, apply the <strong>de minimis</strong> test, and compute the <strong>real</strong> maximum shares from the stock's requirement (Webull price tier or a per-stock override) instead of the big \"Intraday BP\" number. Then read all of it off your own app.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>A3 (L04): equity, buying power, leverage. C1 (L08): cash vs margin, the $2,000 leverage floor, the PDT → 26-10 overview and Webull's conflicting pages (not repeated here). B1 (L02): limit vs market orders (the 115% premarket buffer below). Next: <strong>C3 (L10)</strong> — what a trade really costs: commissions, spread, regulatory fees, slippage, data.</p>\n<h2>3. Explanation</h2>\n<p><strong>The rule text (FINRA Rule 4210 as amended by Regulatory Notice 26-10; read on finra.org Dec 9 2026, V).</strong></p>\n<ul>\n<li><strong>(a)(17) IML</strong> = \"the amount of cash that the customer could withdraw while still having the maintenance margin required\" by Rule 4210 (other than (d)(2)), or, if negative, \"the amount of additional cash … that the customer would need to deposit\".</li>\n<li><strong>(a)(18) IML-reducing transaction</strong> = \"any purchase or sale … that has the effect of reducing the account's IML\", the expiration of a long option that reduces it, and \"any withdrawal of cash or securities\". Examples (RN 26-10): a short sale; a purchase other than to cover a short. Selling a long position usually <em>raises</em> the IML (its requirement is released) (I).</li>\n<li><strong>(a)(19) Intraday margin deficit</strong> = for a day with any IML-reducing transaction, an amount \"not less than the absolute value of the largest negative IML (if any) with respect to any IML-reducing transaction … during such day\". → <strong>the deepest dip, not the sum; no day-trade count.</strong></li>\n<li><strong>(d)(2)(B) computation options</strong> (RN 26-10, V): a member may treat sweep deposits as a credit; may use values more recent than execution price/previous close; may allocate \"as of\" actions; <strong>may treat all deposits/withdrawals and any closing of a position open at the start of the day as occurring at the start of the day</strong>; may treat legs of a spread as simultaneous; and <strong>if the order of activities can't be shown, the IML is computed assuming the order that gives the highest deficit</strong>.</li>\n<li><strong>(d)(2)(C) satisfaction</strong>: \"as promptly as possible\"; satisfied by net deposits or other IML increases \"from the end of such day to the end of a subsequent day\"; outstanding until satisfied or until the close of the <strong>15th business day</strong> after the deficit.</li>\n<li><strong>(d)(2)(D) 90-day freeze</strong>: a customer who <strong>makes a practice</strong> of not satisfying deficits promptly <strong>and</strong> misses the <strong>5th business day</strong> must be prevented from creating/increasing a short position or debit balance for <strong>90 calendar days</strong> after that 5th day (or until satisfied). Not counted as a practice: deficits <strong>≤ the lesser of 5 % of equity or $1,000</strong>, or extraordinary circumstances.</li>\n<li><strong>Enforcement choice</strong> (FINRA investor page, V): real-time monitoring that blocks deficit-creating trades, or a single end-of-day computation and a call, or both. Maintenance (≥ 25 % of long margin-eligible market value) now applies all day; firms may require more.</li>\n<li><strong>$2,000 floor</strong> (Rule 4210(b)(4), V): initial equity of at least $2,000, \"except that cash need not be deposited in excess of the cost of any security purchased\" → under $2,000 you trade your own cash (FINRA investor page, V).</li>\n</ul>\n<p><strong>Leverage from the requirement (I, consistent with Webull FAQ 1117, V).</strong> A buy of $X in a stock with requirement r lowers IML by r·X (at execution price). So the most you can buy with IML = E is E / r: 25 % → 4×, 50 % → 2×, 100 % → 1×. Webull: \"Required Buying Power = Trade Amount ÷ Leverage\", \"Margin Requirement = 1 ÷ Leverage\", \"Intraday Buying Power is calculated as 4X your account's Margin Excess\", \"Overnight Buying Power … 2X the lesser of your account's SMA or Margin Excess\", a 25 % maintenance stock → up to 4×, a 100 % stock → no leverage, and \"the confirmation screen will show you the maximum number of shares you can purchase based on that stock's specific requirements\" (FAQ 1117, V). Margin excess = margin equity − maintenance requirement (FAQ 10950, V; its example: an $8,000 position at 25 % needs $2,000).</p>\n<p><strong>Webull's price tiers (FAQ 559, read Dec 9 2026, V).</strong></p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Long stock price</th>\n<th>Initial</th>\n<th>Maintenance</th>\n<th>\"Day Trade Requirement\" column</th>\n<th>Intraday leverage if it follows maintenance (I)</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>above $5</td>\n<td>50 %</td>\n<td>25 %</td>\n<td>25 %</td>\n<td>4× (overnight 2×)</td>\n</tr>\n<tr>\n<td>$3 – $4.99</td>\n<td>50 %</td>\n<td>50 %</td>\n<td>25 %</td>\n<td>2×</td>\n</tr>\n<tr>\n<td>below $2.99</td>\n<td>100 %</td>\n<td>100 %</td>\n<td>25 %</td>\n<td>1× (none)</td>\n</tr>\n<tr>\n<td>2× / 3× leveraged ETFs</td>\n<td>50 / 75 %</td>\n<td>50 / 75 %</td>\n<td>50 / 75 %</td>\n<td>2× / ≈1.33×</td>\n</tr>\n</tbody>\n</table></div>\n<p>\"Initial and maintenance requirements for any security may change at any time without prior notice\"; \"Requirements for specific stocks may change without prior notice\" (V). <strong>Caveat:</strong> FAQ 559 still has a 25 % \"Day Trade Requirement\" column for every price (probably old-PDT-era day-trading buying power, I). Ross's tickets show <strong>1/1 intraday leverage on GLND at $1.68 and on QXL at $5.80</strong>, which matches the maintenance-based reading, not the 25 % column (I from S). → Trust the order ticket's Max Shares and Leverage.</p>\n<p><strong>Other Webull details (V).</strong> $2,000 margin equity (excluding pending ACH) by <strong>4:00 PM ET (3:00 PM CT)</strong>; if reached intraday by wire, debit card or internal transfer, leverage is active from the next business day's premarket (FAQ 10950). Up to 4× day / 2× overnight; \"some securities may have higher margin requirements or may not be eligible for margin at all\"; the <strong>$ icon</strong> on the quote page shows a stock's max leverage (FAQ 10950). Holding positions above ONBP through 8:00 PM ET can cause a Reg T call (FAQ 1117). Overspending Intraday BP → \"you may receive an Intraday Margin Deficit (IMD) call the following trading day\" (FAQ 1117). Premarket <strong>market</strong> orders need <strong>115 %</strong> of order value in buying power; regular hours +2 % (FAQ 1117) → e.g. $2,000 at 1× → max ≈ $1,739 premarket market order (I). webull.com/pdt-info: \"Intraday appreciation can be used and is immediately added to Intraday Buying Power\"; calls become \"Intraday Margin Deficit (IMD) Calls\". FAQ 10954 still describes the old 3-in-5 counter → which regime applies to his account remains <strong>UNVERIFIED</strong> (L08).</p>\n<h2>4. Cold open (S + V): QXL, Thu Dec 3 2026, 8:39 AM CT</h2>\n<p>Ross's screenshots (pp. 9126, 9141; S): account value (TAV) <strong>$5,641.56</strong>, Intraday BP <strong>$22,566.23</strong> (= 4 × 5,641.56 = 22,566.24, I). Ticket: BUY 3,000 QXL limit <strong>$5.80</strong>, estimated amount $17,400.01 → \"Buying power is insufficient. Please cancel open buy orders (if any) and try again.\" Ticket fields: <strong>Max Shares to Buy (Intraday/Overnight) 972/972</strong>, <strong>Intraday/Overnight Leverage 1/1</strong>. Check (I): 5,641.56 / 5.80 = 972.68 → <strong>972</strong>; 972 × 5.80 = $5,637.60. QXL at $5.80 is in the &gt;$5 tier (25 % maintenance) but was set to 1/1 → a per-stock override. Market at that second (Massive SIP, V): NBBO <strong>$6.48 × $6.51</strong> at 09:39:52 ET (8:39:52 CT); 1,737 trades $6.48–$6.68 in the next 8 s → the $5.80 limit sat below the market (a class demo ticket; no fill implied). Ross's QXL buys that morning (order list, S): 1,275 @ $3.84 = $4,896; 1,184 @ $4.12 = $4,878; 1,184 @ $4.09 = $4,843; 423 @ $5.80 = $2,453; 884 @ $5.55 = $4,906 — each ≤ the prior close account value ≈ $5,137.04 → <strong>all ≈ 1×</strong> despite \"4×\" on screen (I). GLND ticket (p. 9867, S): $2,000 account, Intraday BP $8,000, limit $1.68, Max Shares 1,190/1,190, leverage 1/1; 2,000 / 1.68 = 1,190.48 → <strong>1,190</strong> (I); ticket asked for 2,500 ($4,200.01), over the max; no fill observed.</p>\n<h2>5. Worked example (real prices, example sizes): the bot's Dec 8 trades in a $2,000 margin account</h2>\n<p>Prices/times: ross_match live paper ledger (read-only, V; fills simulated). Tier: FAQ 559 maintenance (V). Sizes: ours (E). P&amp;L before fees (Webull $0 commission; regulatory fees ignored) (I). Equity carries forward trade to trade. IML right after each buy at execution price (I).</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>CT</th>\n<th>Trade (real)</th>\n<th>Tier</th>\n<th>Naive 4× ($8,000 → shares)</th>\n<th>IML after naive buy</th>\n<th>Tier-sized shares</th>\n<th>P&amp;L tier-sized</th>\n<th>1× shares</th>\n<th>P&amp;L 1×</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>6:21</td>\n<td>CRE $3.70 → $3.5879</td>\n<td>50 % · 2×</td>\n<td>2,162 ($7,999.40)</td>\n<td><strong>−$1,999.70</strong></td>\n<td>1,081</td>\n<td>−$121.18</td>\n<td>540</td>\n<td>−$60.53</td>\n</tr>\n<tr>\n<td>6:48</td>\n<td>FRSX $5.39 → $5.0747</td>\n<td>25 % · 4×</td>\n<td>1,304</td>\n<td>+$0.50</td>\n<td>1,394</td>\n<td><strong>−$439.53</strong></td>\n<td>359</td>\n<td>−$113.19</td>\n</tr>\n<tr>\n<td>6:52</td>\n<td>CRE $3.52 → $3.6996</td>\n<td>50 % · 2×</td>\n<td>1,530</td>\n<td>−$1,346.31</td>\n<td>817</td>\n<td>+$146.73</td>\n<td>518</td>\n<td>+$93.03</td>\n</tr>\n<tr>\n<td>7:22</td>\n<td>CRE $3.65 → $3.6107</td>\n<td>50 % · 2×</td>\n<td>1,776</td>\n<td>−$1,619.92</td>\n<td>869</td>\n<td>−$34.15</td>\n<td>525</td>\n<td>−$20.63</td>\n</tr>\n<tr>\n<td>7:42</td>\n<td>CRE $3.67 → $3.7088</td>\n<td>50 % · 2×</td>\n<td>1,690</td>\n<td>−$1,549.67</td>\n<td>845</td>\n<td>+$32.79</td>\n<td>517</td>\n<td>+$20.06</td>\n</tr>\n<tr>\n<td>Day</td>\n<td></td>\n<td></td>\n<td>(blocked in real time)</td>\n<td>deficit = <strong>$1,999.70</strong> (deepest), sum of dips $6,515.60</td>\n<td></td>\n<td><strong>−$415.34 (−20.8 %)</strong></td>\n<td></td>\n<td><strong>−$81.27</strong></td>\n</tr>\n</tbody>\n</table></div>\n<p>Same trades on the bot's $1,000 paper setup: <strong>+$6.86</strong> (L04/L08). Naive 4× (if it had been allowed): −$382.95. Lesson: leverage didn't change any trade; it changed how much of the account each trade could take. De minimis at $2,000 equity = lesser of $100 / $1,000 = <strong>$100</strong> → a $1,999.70 deficit counts.</p>\n<p><strong>Clocks for a deficit on Tue Dec 8 2026 (I, NYSE calendar V):</strong> 5th business day = <strong>Tue Dec 15</strong>; 15th = <strong>Wed Dec 30</strong> (Fri Dec 25 closed; Thu Dec 24 is an early-close business day). A 90-day freeze from Dec 15 (only if a practice) → ≈ <strong>Mon Mar 15 2027</strong> or until satisfied.</p>\n<h2>6. Our paper bot (read-only audit, V; proposals only)</h2>\n<ul>\n<li><code>rossbot/engine.py</code> lines 85–88: <code>buying_power(px) = equity × (1.0 if px &lt; no_leverage_below else buying_power_multiple)</code>; equity = paper_equity unless <code>compound</code>.</li>\n<li>profiles.json account blocks: base/ross_match: paper_equity 1000, <strong>buying_power_multiple 6.0</strong> (P1 \"6x leverage at an international broker\"), <strong>no_leverage_below $5.00</strong> (price-based, from P1 \"I don't have leverage on stocks under $5.00\"). acct25k_5pct, ross_match_25k5 and v2 variants: 25,000, <strong>4.0</strong>, no_leverage_below null, compound true (config caveat already says sub-$5 sizing may be optimistic). ross_match_allmorning_20k: 20,000, 4.0 (position_usd_half/full $500/$1,000 → never leverage-bound).</li>\n<li>Webull reality (V + I): under $2,000 equity → 1× everywhere; ≥ $2,000 → 4× / 2× / 1× by price tier, less for per-stock overrides.</li>\n<li>Entry prices by Webull tier: live paper entries Dec 7–8, all profiles (n = 25): <strong>&lt;$3: 4 · $3–4.99: 19 · $5+: 2</strong> (8 unique entries: 2 / 5 / 1). 'exact' verified backtests Jun–Dec (n = 75): 8 / 10 / 57; median entry $7.52; 13 of 75 had notional above $1,000 (max $2,281.09).</li>\n<li>Fair check: ross_match_25k5 Dec 8 buys were 0.97×, 0.90×, 0.60×, 0.21×, 0.50× equity (biggest CRE 6,578 @ $3.70 = $24,338.60 vs $25,000) → the tier rule would <strong>not</strong> have changed Dec 8 (risk-based sizing kept it under 2×).</li>\n<li><strong>Proposals, not made (owner's yes needed):</strong> (1) size from Webull's price tiers (1 ÷ maintenance) instead of a flat multiple; (2) cap at a per-symbol max-shares figure (Ross's p. 9141 lesson) and log every \"insufficient buying power\" rejection; (3) 1× for any profile meant to copy a U.S. account under $2,000 (repeats L08 proposal 2).</li>\n</ul>\n<h2>7. Ross evidence (S)</h2>\n<p>Challenge account: \"Individual Margin\", NAV $2,000, Intraday BP $8,000, Overnight BP $4,000 (pp. 9727, 9911–9943). Per-symbol 1/1 on GLND (p. 9867/10258, max 1,190) and QXL (p. 9141, max 972). FINAL_SUMMARY C9: the \"small account\" is a leveraged account, not a no-leverage test. Results self-reported, unaudited.</p>\n<h2>8. Counterexample / limits</h2>\n<ul>\n<li>A buy can <em>raise</em> nothing: only sales, deposits and price gains raise IML. A price drop while holding is not an IML-reducing transaction, but it can trigger a normal maintenance call/liquidation (Webull FAQ 559) (I).</li>\n<li>Under $2,000 equity you can't borrow, so a deficit from buying is practically impossible (I); the risk there is cash-account GFVs (L08) or simply losing your own money.</li>\n<li>Whether Webull's intraday leverage follows maintenance (FAQ 1117) or the 25 % \"day trade requirement\" column (FAQ 559) for his account: the tickets say maintenance (S), but <strong>check the ticket</strong>.</li>\n</ul>\n<h2>9. Common mistakes and detection</h2>\n<ol>\n<li>Treating Intraday BP as the limit for every stock → compare the ticket's Max Shares × price with Intraday BP. 2. Summing shortfalls → the deficit is the deepest dip. 3. Forgetting &lt;$2.99 = 100 % → check price tier before sizing. 4. Holding a day-trade-sized position overnight → ONBP is 2× (Reg T call risk after 8 PM ET / 7 PM CT). 5. Assuming 26-10 applies to his account → Day Trades Left counter still there? Ask support in writing.</li>\n</ol>\n<h2>10. Guided practice (answers in key)</h2>\n<ul>\n<li><strong>G1.</strong> $3,000 margin account, flat, stock at $6.20 (25 % tier, no override). Max shares intraday? Overnight?</li>\n<li><strong>G2.</strong> Equity $4,000, flat. Buy $6,000 of a $4.00 stock, then $4,000 of a $2.50 stock, then sell the first at cost. IML after each step? The day's deficit? Does it count toward a practice?</li>\n<li><strong>G3.</strong> A deficit on Wed Dec 23 2026: 5th and 15th business days?</li>\n</ul>\n<h2>Independent practice</h2>\n<ul>\n<li><strong>I1.</strong> Run the six app checks (Webull logo → Detail: cash/margin; Day Trades Left present?; Margin Excess, Intraday BP, Overnight BP; $ icon on 3 watchlist stocks; a paper order ticket's Max Shares + Leverage; Risk Level/IMD). Write the numbers down with the time (CT).</li>\n<li><strong>I2.</strong> For 3 tickers from tomorrow's scanner, predict the tier leverage from price, then compare with the $ icon. Note any 1/1 overrides.</li>\n</ul>\n<h2>11. Assessment</h2>\n<p>Quiz (5) + drill + G1–G3. Pass: 5/5 with reasons and G2 correct. A quiz score is not proof of readiness to trade.</p>\n<h2>12. Remediation</h2>\n<p>Missed Q1/G2 → re-watch Part 3 (deficit chart) and redo the replay table by hand. Missed Q2/Q3 → Part 6, compute Max Shares for three prices. Missed Q4/Q5 → Part 4, count business days on the Dec 2026 calendar.</p>\n<h2>13. Reference sheet</h2>\n<p>IML = margin equity − maintenance requirement (Webull: margin excess) · buy $X at requirement r → IML − r·X · max buy = IML ÷ r · deficit = |deepest negative IML after an IML-reducing transaction| · cover promptly; outstanding to 15th business day; practice + miss 5th → 90-day freeze (no new debit/short) · de minimis = min(5 % equity, $1,000) · Webull: &gt;$5 → 4×, $3–4.99 → 2×, &lt;$2.99 → 1×, overrides any time · ONBP = 2× · premarket market order = 115 % · trust Max Shares + Leverage on the ticket · times: market rules in ET; CT = ET − 1 h.</p>\n<h2>Sources (accessed Dec 9 2026)</h2>\n<ul>\n<li>FINRA Regulatory Notice 26-10: https://www.finra.org/rules-guidance/notices/26-10 (V) · FINRA Rule 4210 (amended text incl. (a)(17)–(19), (b)(4)): https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210 (V; saved work/l9/r4210.txt) · FINRA \"Understanding the New Intraday Margin Requirements\": https://www.finra.org/investors/insights/intraday-margin-requirements (V)</li>\n<li>Webull FAQ 559 Margin Maintenance Requirements: https://www.webull.com/help/faq/559 (V) · FAQ 1117 Margin Buying Power: https://www.webull.com/help/faq/1117 (V) · FAQ 10950 General Margin Questions: https://www.webull.com/help/faq/10950 (V) · FAQ 10954 Day Trading Rules: https://www.webull.com/help/faq/10954 (V) · https://www.webull.com/pdt-info (V)</li>\n<li>Massive SIP QXL Dec 3 1-min bars + NBBO/trades 09:39:30–09:40:30 ET (read-only via the bot's client, script piped over ssh, nothing left on server, key never printed; work/l9/fetch9c.py → raw9c.json)</li>\n<li>Paper-bot ledger/config/engine/log (read-only; work/l9/fetch9.py, fetch9b.py → raw9.json, acct9.json → src/data_l9.py → data/l9.json)</li>\n<li>Ross study: ross_study/gallery/run17_scratch.md pp. 9052–9141, run19_scratch.md p. 9867, FINAL_SUMMARY §Margin/C9, DIGEST (S)</li>\n</ul>",
   "keyHtml": "<h1>Lesson L09 · Quiz and practice answer key (FINRA 26-10 intraday margin; Webull per-stock leverage)</h1>\n<p>Educational only. Pass mark: 5/5 with the reason for each, plus G2. A quiz score is not proof you're ready to trade.</p>\n<p><strong>Drill.</strong> Margin account $2,500, flat; Intraday BP shows $10,000; stock $4.20, Webull tier 50 %. Max shares for the day? <strong>B — 1,190.</strong> 50 % → 2×; 2 × $2,500 = $5,000; $5,000 / $4.20 = 1,190.48 → 1,190. A (2,380 = $10,000 / $4.20) uses the 4× number that assumes a 25 % stock. C (595) is 1×, allowed but not the max. Buying 2,000 sh ($8,400) → IML = $2,500 − 0.5 × $8,400 = −$1,700 → deficit $1,700 &gt; de minimis $125 (5 % of $2,500). The ticket can show less (per-stock override).</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Q</th>\n<th>Question</th>\n<th>Answer</th>\n<th>Why</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n<td>A day's intraday margin deficit under 26-10?</td>\n<td><strong>B The deepest negative IML after a trade</strong></td>\n<td>Rule 4210(a)(19): not less than the largest negative IML after any IML-reducing transaction; no counting</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Webull, long stock at $2.50, table rule: leverage?</td>\n<td><strong>C None (1×)</strong></td>\n<td>FAQ 559: below $2.99 → 100 % initial and maintenance</td>\n</tr>\n<tr>\n<td>3</td>\n<td>Equity $5,641.56, stock 1/1, limit $5.80: max shares?</td>\n<td><strong>A 972</strong></td>\n<td>5,641.56 / 5.80 = 972.68 → 972 (Ross's QXL ticket)</td>\n</tr>\n<tr>\n<td>4</td>\n<td>$2,000 account, $80 deficit: counts toward a practice?</td>\n<td><strong>B No, under the $100 de minimis</strong></td>\n<td>lesser of 5 % × $2,000 = $100 or $1,000; still must be covered</td>\n</tr>\n<tr>\n<td>5</td>\n<td>Deficit Fri Dec 18 2026: 5th business day?</td>\n<td><strong>C Mon Dec 28</strong></td>\n<td>Dec 21, 22, 23, 24 = 1–4; Dec 25 holiday; Dec 28 = 5</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>Guided practice.</strong> G1: 4 × $3,000 = $12,000 / $6.20 = 1,935 sh intraday; overnight 2× = $6,000 / $6.20 = 967 sh (if no override; check the ticket). G2: start IML $4,000; buy $6,000 @ 50 % → +$1,000; buy $4,000 @ 100 % → −$3,000; sell the first at cost (releases $3,000) → $0. Deficit = <strong>$3,000</strong> (deepest). De minimis = lesser of $200 / $1,000 = $200 → counts. Under real-time blocking the second buy would be rejected. G3: 5th = Thu Dec 31 2026; 15th = Fri Jan 15 2027 (Dec 25 and Jan 1 closed).</p>\n<p><strong>Rubric I1 (6 pts):</strong> one per app check with the value and time (CT). <strong>Rubric I2 (3 pts):</strong> tier prediction per ticker vs the $ icon, with any override noted.</p>"
  },
  {
   "n": 10,
   "status": "ready",
   "title": "What a Trade Really Costs",
   "short": "What a Trade Really Costs",
   "unitCode": "C3",
   "unit": "Accounts, rules, taxes & costs",
   "duration": "13:55",
   "video": "videos/lesson10.mp4",
   "poster": "assets/img/lesson10_poster.jpg",
   "thumb": "assets/img/lesson10_thumb.jpg",
   "seconds": 835.3,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 43.4,
     "label": "PART 1",
     "title": "Five costs, two kinds"
    },
    {
     "t": 76.1,
     "label": "PART 2",
     "title": "Webull's real fees, today"
    },
    {
     "t": 135,
     "label": "PART 3",
     "title": "One real round trip, line by line"
    },
    {
     "t": 186,
     "label": "PART 4",
     "title": "The spread is the real bill"
    },
    {
     "t": 233,
     "label": "PART 5",
     "title": "Slippage: when the price moves while you act"
    },
    {
     "t": 277.5,
     "label": "PART 6",
     "title": "Real quotes: the bot's Dec 8 trades, gross vs net"
    },
    {
     "t": 329.6,
     "label": "PART 7",
     "title": "The bot's cost model vs reality"
    },
    {
     "t": 387.3,
     "label": "PART 8",
     "title": "How costs scale: share price and trade count"
    },
    {
     "t": 440.6,
     "label": "PART 9",
     "title": "Ross's own cost records"
    },
    {
     "t": 494.4,
     "label": "PART 10",
     "title": "Your break-even move, in cents and in R"
    },
    {
     "t": 526.1,
     "label": "PART 11",
     "title": "Data: the fixed monthly cost"
    },
    {
     "t": 556,
     "label": "PART 12",
     "title": "Your gross-vs-net habit: five checks"
    }
   ],
   "videoAbout": "Ross's Mar 17 2022 statement where costs took 20.9% of gross, Webull's real fee table (commission $0, SEC fee on sells, CAT fee, FINRA TAF paused until Jan 2027), a fee ticket, the spread and slippage as costs, the paper bot's five real Dec 8 trades re-priced on real quotes, the bot's cost model vs reality on 75 backtest trades, how costs scale with share price and trade count, break-even and data subscriptions, a five-step check, a drill and a 5-question quiz.",
   "learn": [
    "List Webull's real fees and who pays them, buy or sell.",
    "See why the spread and slippage are the biggest costs on small caps.",
    "Compute gross vs net on a trade, and what costs do over a month."
   ],
   "takeaways": [
    "Webull charges $0 commission. The SEC fee ($0.0000206 × dollars sold) is on sells only; the CAT fee is on both sides.",
    "FINRA's trading fee is paused until Dec 31 2026. From Jan 1 2027 it is $0.000195 a share, capped at $9.79 a trade.",
    "The spread is the big cost. On the bot's Dec 8 trades it was about $7.35, against about 16¢ of Webull fees (an estimate from real quotes, not fills).",
    "Per-share costs hurt cheap stocks most: $1,000 at $0.0035 a share each way is $3.50 on a $2 stock, but $0.46 on a $15 stock.",
    "Costs grow with trade count: 20 round trips a day × about $3.50 × 21 days is about $1,470 a month. Only net is yours."
   ],
   "extras": [],
   "quiz": [
    {
     "q": "At Webull today, which fee is charged when you sell, but not when you buy?",
     "opts": [
      "The CAT fee",
      "The SEC fee",
      "The commission"
     ],
     "ans": 1,
     "why": "SEC fee: $0.0000206 × dollars sold, sells only. CAT: both sides. Commission: $0."
    },
    {
     "q": "You sell 1,000 shares on Jan 4 2027. FINRA's Trading Activity Fee?",
     "opts": [
      "$0.00 (still paused)",
      "≈ $0.195",
      "$9.79 (the cap)"
     ],
     "ans": 1,
     "why": "1,000 × $0.000195 = $0.195; the pause ended Dec 31 2026; the cap binds above ≈ 50,205 sh."
    },
    {
     "q": "The bot's 5 trades on Dec 8: which cost was biggest?",
     "opts": [
      "Regulatory fees",
      "The spread",
      "Market data"
     ],
     "ans": 1,
     "why": "Spread ≈ $7.35 vs Webull fees ≈ $0.16 (real quotes; an estimate, not fills)."
    },
    {
     "q": "$1,000 round trip at $0.0035/share each side: $2 stock vs $15 stock?",
     "opts": [
      "The same: ≈ $2 each",
      "$3.50 vs $0.46",
      "$0.46 vs $3.50"
     ],
     "ans": 1,
     "why": "500 sh × $0.007 = $3.50; 66 sh × $0.007 = $0.46. Per-share costs punish cheap stocks."
    },
    {
     "q": "20 round trips a day × ≈ $3.50 spread, 21 trading days. The month's bill?",
     "opts": [
      "$73.50",
      "$735",
      "$1,470"
     ],
     "ans": 2,
     "why": "20 × $3.50 × 21 = $1,470: more than a $985 account."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L10 (Dept C3): What a trade really costs — commissions, regulatory fees, spread, slippage, data</h1>\n<p>Educational only · paper trading only · no profit promises. Labels: <strong>V</strong> = verified from a primary source or our own data this run; <strong>I</strong> = our inference/arithmetic; <strong>S</strong> = self-reported (Ross's material); <strong>UNVERIFIED</strong> = not confirmed. All times Central (CT) unless marked ET.</p>\n<h2>1. Capability</h2>\n<p>After this lesson you can compute <strong>gross vs net on a round trip</strong> at prices you could really trade, name which costs are charged on dollars vs shares vs trades vs months, and say why \"$0 commission\" is not \"$0 cost\".</p>\n<h2>2. Prerequisites and connection</h2>\n<p>B1/L02 (bid, ask, spread, how orders fill) — this lesson does <strong>not</strong> re-teach the spread; it <em>measures</em> it as a cost. L03 (PFOF: Webull is paid by wholesalers), L05 (Webull's free quote = Nasdaq Basic), L09 (buying power). Next: C4/L11 taxes &amp; records; later H2 (net expectancy), D3 (slippage stress tests), J13 (post-trade review).</p>\n<h2>3. Explanation</h2>\n<p><strong>Five costs, three kinds.</strong> Explicit (printed on the confirmation): commission, regulatory fees. Implicit (inside the fill price): spread, slippage. Fixed (monthly): data/platform subscriptions. <strong>Net = gross − every cost</strong>, and gross is only honest when measured at the bid you could sell at and the ask you could buy at.</p>\n<p><strong>Webull US fee table, stocks &amp; ETFs (webull.com/pricing, read Dec 9 2026, V):</strong></p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Fee</th>\n<th>Rate</th>\n<th>Charged on</th>\n<th>Side</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Commission</td>\n<td>$0 (US-listed stocks/ETFs)</td>\n<td>—</td>\n<td>—</td>\n</tr>\n<tr>\n<td>SEC fee (Section 31)</td>\n<td>$0.0000206 × notional = <strong>$20.60 per $1M</strong> (SEC rate since Apr 4 2026; stays until 60 days after the FY2027 appropriation)</td>\n<td>dollars</td>\n<td>sells only</td>\n</tr>\n<tr>\n<td>FINRA TAF</td>\n<td><strong>$0 for trades Oct 1–Dec 31 2026</strong> (fee holiday, SR-FINRA-2026-021); <strong>from Jan 1 2027: $0.000195/share, max $9.79/trade</strong>; rate held through 2028 (SR-FINRA-2026-020)</td>\n<td>shares</td>\n<td>sells only</td>\n</tr>\n<tr>\n<td>CAT fee</td>\n<td>$0.000003 × \"total trade volume\" (shares)</td>\n<td>shares</td>\n<td>buys &amp; sells</td>\n</tr>\n<tr>\n<td>Direct routing (optional)</td>\n<td>$0.0040/share, min $0.01/order</td>\n<td>shares</td>\n<td>when you pick the venue</td>\n</tr>\n<tr>\n<td>Equity algo orders (optional)</td>\n<td>$0.0050/share</td>\n<td>shares</td>\n<td>when used</td>\n</tr>\n<tr>\n<td>OTC low-priced (&gt;100k sh under $1)</td>\n<td>$0.0002/share (max 5% of principal)</td>\n<td>shares</td>\n<td>—</td>\n</tr>\n</tbody>\n</table></div>\n<p>Webull's page lists no ECN/exchange access fee for normal (non-directed) routing; its revenue includes PFOF (L03). Exchange \"take\" fees are capped by Rule 610 at $0.0030/share (stocks ≥ $1); the cut to $0.001 was postponed by the SEC to the first business day of Nov 2027 (June 11 2026 order) — relevant to direct-access brokers and to Webull's direct routing, not to default routing (I). Whether Webull rounds each fee line up to the cent is <strong>UNVERIFIED</strong> (Webull UK states a $0.01 minimum SEC fee); our \"rounded\" figures assume round-up per line.</p>\n<p><strong>What each cost is charged on → how it scales:</strong> SEC = dollars sold (flat per $1,000 at any price). TAF, CAT, per-share commissions = shares (a $1,000 position in a $2 stock is 500 shares vs 66 at $15, so per-share costs are ~7.5× heavier on the cheap stock). Spread = cents per share, which as a % of price was 0.28–0.47% (medians) on our stocks. Every per-trade cost scales with <strong>trade count</strong>. Data scales with <strong>months</strong>, not trades.</p>\n<h2>4. Cold open (S): Ross, Thu Mar 17 2022</h2>\n<p>Broker rows: gross $12,103.01 → net $9,578.86; costs $2,524.15 = <strong>20.9% of gross</strong> on a green day (F238, p. 4543, S). He used a per-share-commission broker; costs there are explicit.</p>\n<h2>5. Worked example (real prices, the bot's paper sizes): one round trip, line by line (V data, I arithmetic)</h2>\n<p>CRE, Tue Dec 8, ross_match 178 sh. Real trigger print $3.51 at 6:52:18 CT; NBBO 0.25 s later $3.51 × $3.51 (locked); exit decision 7:02:00 CT, NBBO $3.71 × $3.73. Sale ≈ 178 × $3.71 = $660.38.</p>\n<ul>\n<li>SEC: $660.38 × 0.0000206 = $0.0136 → $0.02 rounded · CAT: 2 × 178 × 0.000003 = $0.0011 → $0.02 rounded (1¢/side) · TAF: $0 now; Jan 2027: 178 × 0.000195 = $0.0347 → $0.04.</li>\n<li><strong>Webull ≈ $0.04 today, ≈ $0.08 from Jan 2027.</strong> The bot's model charged <strong>$1.25</strong> (= 2 × 178 × $0.0035) → ≈ 30×.</li>\n<li>Spread on this trade: ½ spread in = $0 (locked market), ½ out = 1¢ → 178 × $0.01 = <strong>$1.78</strong> — 45× the fees.</li>\n</ul>\n<h2>6. Real data: the bot's 5 trades, Dec 8, three ways (V quotes, I method)</h2>\n<p>Method: buy at the NBBO ask 0.25 s after the first real print ≥ the bot's trigger; sell at the NBBO bid at the exit decision (bar close for indicator exits; the first print ≤ the stop for FRSX). A <strong>quote estimate, not fills</strong>.</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Entry CT</th>\n<th>Sym</th>\n<th>Sh</th>\n<th>Ask in</th>\n<th>Bid out</th>\n<th>Mid→mid</th>\n<th>Real quotes</th>\n<th>Bot gross</th>\n<th>Bot net</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>6:21</td>\n<td>CRE</td>\n<td>65</td>\n<td>$3.69</td>\n<td>$3.59</td>\n<td>−$5.85</td>\n<td>−$6.50</td>\n<td>−$7.28</td>\n<td>−$7.74</td>\n</tr>\n<tr>\n<td>6:48</td>\n<td>FRSX</td>\n<td>41</td>\n<td>$5.35</td>\n<td>$5.09</td>\n<td>−$9.43</td>\n<td>−$10.66</td>\n<td>−$12.92</td>\n<td>−$13.21</td>\n</tr>\n<tr>\n<td>6:52</td>\n<td>CRE</td>\n<td>178</td>\n<td>$3.51</td>\n<td>$3.71</td>\n<td>+$37.38</td>\n<td>+$35.60</td>\n<td>+$31.97</td>\n<td>+$30.72</td>\n</tr>\n<tr>\n<td>7:22</td>\n<td>CRE</td>\n<td>113</td>\n<td>$3.64</td>\n<td>$3.62</td>\n<td>−$1.13</td>\n<td>−$2.26</td>\n<td>−$4.44</td>\n<td>−$5.23</td>\n</tr>\n<tr>\n<td>7:42</td>\n<td>CRE</td>\n<td>73</td>\n<td>$3.67</td>\n<td>$3.72</td>\n<td>+$6.21</td>\n<td>+$3.65</td>\n<td>+$2.83</td>\n<td>+$2.32</td>\n</tr>\n<tr>\n<td><strong>Total</strong></td>\n<td></td>\n<td>470</td>\n<td></td>\n<td></td>\n<td><strong>+$27.18</strong></td>\n<td><strong>+$19.83</strong></td>\n<td><strong>+$10.16</strong></td>\n<td><strong>+$6.86</strong></td>\n</tr>\n</tbody>\n</table></div>\n<p>Spread took <strong>$7.35 = 27% of the mid-to-mid gross</strong>; Webull fees ≈ <strong>$0.16</strong> (exact $0.04; 2027 ≈ $0.28); estimated net ≈ <strong>+$19.67</strong>. The bot's model was harsher than the quotes that day (its 0.3% exit haircut + 1¢ entry slip). FRSX: bid $5.09 at the stop print (6:51:55 CT), $5.02 three seconds later (the L02 case). One day only; proves nothing about edge.</p>\n<p><strong>Size vs what's showing (V):</strong> 6:21:05 CT, 0.25 s after CRE's $3.69 trigger: NBBO $3.68 × $3.69, <strong>500 sh at the ask</strong>. ross_match wanted 65; ross_match_25k5 wanted <strong>6,578 (13×)</strong>. We have no depth data, so we cannot say what the other 6,078 would have paid (no estimate given). At 25k5 sizes the same half-spreads alone ≈ <strong>$352.58</strong> (a floor) vs Webull fees ≈ $1.74 now / $5.50 in 2027; at $0.0035/sh it would be $134.02.</p>\n<h2>7. Our paper bot (read-only audit, V; proposals only)</h2>\n<ul>\n<li>engine.py <code>_exit</code>: <code>fees = 2 × shares × commission_per_share + min(taf_cap, shares × taf_per_share_sold)</code>. Fill model (profiles.json base.orders): entry = trigger + max(1¢, 0.15%); exits (stop and indicator) max(1¢, 0.3%) worse; target limits need a 1¢ trade-through. <strong>No SEC fee, no CAT fee anywhere.</strong></li>\n<li>ross_match / exact: commission $0.0035/sh each side (a direct-access style rate, not Webull's). $25k profiles: commission 0, TAF $0.000166/sh cap $8.30 (the 2024–25 rate; real now $0, then $0.000195 cap $9.79).</li>\n<li>75 trades, bt_insample_verified + bt_oos_verified, profile exact (Jun 3–Dec 4 2026): gross −$223.12, model commission <strong>$64.22</strong>, net −$287.34. Webull fees on the same trades <strong>$2.91</strong> rounded (SEC $1.06 + CAT $0.06 exact; 2027 $5.09) → 22× less. Modeled slippage <strong>$223.90</strong> vs real NBBO half-spreads at the entry/exit minute (:30, 73 of 75 trades) <strong>$278.65</strong>. Totals: model <strong>$288.12</strong> vs reality ≥ <strong>$281.56</strong> → right total, wrong reasons (I). Average cost ≈ $3.84/trade ≈ 0.16R (avg planned risk $24.75).</li>\n<li><strong>Proposals (not made; owner's yes needed):</strong> (1) replace the commission with Webull's fee table by date (SEC on sells by notional, CAT both sides, TAF on/off by date, optional routing fees); (2) charge the real NBBO spread at the simulated fill time (or a price-bucket spread model) instead of a flat %; (3) cap simulated size at the shares displayed at the ask (or a % of it) and log the cap; (4) report gross, fees, spread/slippage and net as separate columns in the daily report.</li>\n</ul>\n<h2>8. Ross evidence (S, self-reported, unaudited)</h2>\n<p>2024 (Lightspeed exhibits, 252 days): commissions $44.4k, regulatory $11.6k, other fees $165.7k = 10.51% of gross; 4 days green before costs, red after (F21). Tradervue all-time: $2.04M commissions + fees on $24.32M gross (8.4%), 35,478 trades ≈ $57/trade. 2026 tag (Jan 1–Nov 22): ≈ $98K on $2.19M (4.5%), 1,198 trades. 2016 $1,000 challenge: ≈ ¼ of gross to commissions (p. 4861). Break-even (F19): 14¢ win / 18¢ loss per share → 56.25%; with 2¢ round-trip cost → 62.5%. \"Other fees = routing/ECN/clearing\" is our reading (I).</p>\n<h2>9. Counterexample / limits</h2>\n<p>Spreads were sampled at minute :30 of each trade minute, not at the exact fill instant; fast moments are wider, so real crossing cost is likely higher (lower bound). Quote estimates assume the order fills at the displayed price and size. 100 trades, mostly $2–$20 stocks; not a sample of all small caps. Webull rounding and the exact CAT definition (\"total trade volume\") are UNVERIFIED — check a real confirmation. Margin interest (overnight debit balances) is a further cost not modeled here; check Webull's margin page.</p>\n<h2>10. Common mistakes and detection</h2>\n<ol>\n<li>\"$0 commission = free\" → compare your fill with the mid at that second. 2. P&amp;L from the chart's last price → recompute at bid (long exit). 3. Ignoring per-share scaling → cost per $1,000 at your share price. 4. Trading more to make up for small trades → weekly cost total vs gross. 5. Stale fee numbers → re-read Webull's page; TAF returns Jan 1 2027.</li>\n</ol>\n<h2>11. Guided practice (answers in key)</h2>\n<p>G1. Sell 2,500 sh at $3.20 on Dec 15 2026 and on Jan 5 2027: compute SEC, TAF, CAT. G2. A $1,000 round trip at $2.50 with a 1¢ spread: spread cost in $ and %, and with $0.0035/sh commission. G3. From the Dec 8 table, explain why \"real quotes\" beat \"bot gross\" on the 6:52 CRE trade.</p>\n<h2>Independent practice</h2>\n<p>I1. Take your next 5 paper trades: log bid/ask at entry and exit, gross at quotes, fees, net; compute costs as % of mid gross. I2. Rubric: 2 pts correct fee lines, 2 pts spread measured at quotes not last price, 1 pt states which costs scale with shares vs dollars.</p>\n<h2>12. Assessment</h2>\n<p>Video drill + 5-question quiz (key: docs/L10_quiz_answer_key.md). Pass: 5/5 with reasons, plus G1.</p>\n<h2>13. Remediation</h2>\n<p>Missed Q1/Q2 → re-read the fee table and the TAF calendar. Missed Q3 → redo §6 waterfall. Missed Q4/Q5 → redo the scaling table: cost per $1,000 = shares × per-share rate; month = trades/day × cost × 21.</p>\n<h2>14. Reference sheet</h2>\n<p>SEC $20.60/M sold · TAF $0 to Dec 31 2026, then $0.000195/sh sold (max $9.79) · CAT $0.000003/sh both sides · Webull commission $0 · direct routing $0.004/sh · algo $0.005/sh · Data: L1 Nasdaq Basic free; TotalView $2.99/mo; NBBO $9.99/mo; overnight L2 $4.99/mo; Premium $3.99/mo or $40/yr (includes TotalView) · Median spreads on our stocks: 1¢ under $5, 2¢ $5–10, 7¢ $10–20 (0.28–0.47%) · Break-even move = cost per share; in R = cost ÷ stop distance.</p>\n<h2>Sources (accessed Dec 9 2026)</h2>\n<ul>\n<li>Webull pricing (fee table): https://www.webull.com/pricing (V)</li>\n<li>Webull FAQ 126 market data: https://www.webull.com/help/faq/126-What-market-data-is-available-on-Webull (V); Nasdaq TotalView/Premium: https://www.webull.com/nasdaq-totalview (V)</li>\n<li>SEC Section 31 fee rate advisory FY2026 (Feb 27 2026): https://www.sec.gov/rules-regulations/fee-rate-advisories/2026-2 (V); advisories index: https://www.sec.gov/rules-regulations/fee-rate-advisories (V)</li>\n<li>FINRA SR-FINRA-2026-021 (TAF pause Oct 1–Dec 31 2026): https://www.finra.org/rules-guidance/rule-filings/sr-finra-2026-021 ; Federal Register 2026-19392 (Rel. 34-106409) (V); Exhibit 5: https://www.sec.gov/files/rules/sro/finra/2026/34-106409-ex5.pdf (V)</li>\n<li>FINRA fee schedule postponement (SR-FINRA-2026-020), Federal Register 2026-19393: https://thefederalregister.org/documents/2026-19393/ (V)</li>\n<li>SEC Chairman statement on access fee caps (Jun 11 2026): https://www.sec.gov/newsroom/speeches-statements/atkins-statement-minimum-pricing-increments-access-fee-caps-061126 (V)</li>\n<li>Massive SIP NBBO quotes + trades (read-only via the bot's client; scripts piped over ssh; nothing left on server; key never printed): work/l10/fetch10.py → work/l10/raw10.json → data/l10.json (src/data_l10.py) (V)</li>\n<li>Bot: ~/ross-bot rossbot/engine.py, config/profiles.json orders, data/ledger.sqlite, logs/2026-12-08.log (read-only) (V)</li>\n<li>Ross: ross_study FINAL_SUMMARY.md, FULL_READ_FINDINGS F19, F21, F206, F238 (S)</li>\n</ul>",
   "keyHtml": "<h1>Lesson L10 · Quiz and practice answer key (what a trade really costs)</h1>\n<p>Educational only. Pass mark: 5/5 with the reason for each, plus G1. A quiz score is not proof you're ready to trade.</p>\n<p><strong>Drill (Jan 2027, made-up prices, real fee rates).</strong> Buy 400 @ ask $4.02 (bid $4.00); sell 400 @ bid $4.10 (ask $4.12); round each fee line up to 1¢. <strong>B — $31.86.</strong> Gross (4.10 − 4.02) × 400 = $32.00. SEC $1,640 × 0.0000206 = $0.0338 → $0.04; TAF 400 × 0.000195 = $0.078 → $0.08; CAT 400 × 0.000003 = $0.0012 → $0.01 per side = $0.02; fees $0.14 → net $31.86. A ($40.00) is mid→mid (4.11 − 4.01) × 400 and ignores the $8.00 of spread. C ($29.20) is the bot's model: $32.00 − 2 × 400 × $0.0035 = $29.20 (no SEC/CAT/TAF).</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Q</th>\n<th>Question</th>\n<th>Answer</th>\n<th>Why</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n<td>Webull today: charged on sells, not buys?</td>\n<td><strong>B SEC fee</strong></td>\n<td>$0.0000206 × dollars sold; CAT is both sides; commission $0 (TAF is also sell-side but $0 until Dec 31 2026)</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Sell 1,000 sh on Jan 4 2027: TAF?</td>\n<td><strong>B ≈ $0.195</strong></td>\n<td>pause ended Dec 31 2026; 1,000 × 0.000195; cap $9.79 binds above ≈ 50,205 sh</td>\n</tr>\n<tr>\n<td>3</td>\n<td>Bot's 5 Dec 8 trades: biggest cost?</td>\n<td><strong>B The spread</strong></td>\n<td>≈ $7.35 vs ≈ $0.16 of fees (quote estimate)</td>\n</tr>\n<tr>\n<td>4</td>\n<td>$1,000 round trip, $0.0035/sh/side, $2 vs $15</td>\n<td><strong>B $3.50 vs $0.46</strong></td>\n<td>500 × 0.007 vs 66 × 0.007</td>\n</tr>\n<tr>\n<td>5</td>\n<td>20 trips/day × $3.50 × 21 days</td>\n<td><strong>C $1,470</strong></td>\n<td>20 × 3.50 × 21</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>G1.</strong> Dec 15 2026: SEC 2,500 × 3.20 × 0.0000206 = $0.1648 → $0.17; TAF $0 (holiday); CAT 2,500 × 0.000003 = $0.0075 → $0.01. Jan 5 2027: SEC $0.17; TAF 2,500 × 0.000195 = $0.4875 → $0.49; CAT $0.01 → total ≈ $0.67 (plus $0.01 CAT on the buy).</p>\n<p><strong>G2.</strong> 400 sh; spread $4.00 = 0.40% of $1,000; commission model 2 × 400 × 0.0035 = $2.80 → $6.80 total under the model vs ≈ $4.02 at Webull (spread + ≈ 2¢ fees).</p>\n<p><strong>G3.</strong> The bot fills at trigger + max(1¢, 0.15%) = $3.52 and exits at close − 0.3% ≈ $3.70; the quote at the decision was $3.71 bid, and the ask was locked at $3.51 — the model's haircuts were larger than the real spread at those seconds (one trade; not a rule).</p>\n<p><strong>Rubric (I2):</strong> 2 pts correct fee lines; 2 pts spread at quotes, not last price; 1 pt names what scales with shares vs dollars.</p>"
  },
  {
   "n": 11,
   "status": "ready",
   "title": "Taxes, Wash Sales & Records",
   "short": "Taxes, Wash Sales & Records",
   "unitCode": "C4",
   "unit": "Accounts, rules, taxes & costs",
   "duration": "17:43",
   "video": "videos/lesson11.mp4",
   "poster": "assets/img/lesson11_poster.jpg",
   "thumb": "assets/img/lesson11_thumb.jpg",
   "seconds": 1063.3,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 46.2,
     "label": "PART 1",
     "title": "Read this first"
    },
    {
     "t": 88.9,
     "label": "PART 2",
     "title": "Cost basis and holding period"
    },
    {
     "t": 139.5,
     "label": "PART 3",
     "title": "Short-term gains = ordinary income"
    },
    {
     "t": 231.8,
     "label": "PART 4",
     "title": "The wash sale rule"
    },
    {
     "t": 281,
     "label": "PART 5",
     "title": "Dec 8: the bot's real repeat trades"
    },
    {
     "t": 356.4,
     "label": "PART 6",
     "title": "How often? 75 backtest trades"
    },
    {
     "t": 441.4,
     "label": "PART 7",
     "title": "The calendar and other accounts"
    },
    {
     "t": 478.6,
     "label": "PART 8",
     "title": "The forms: 1099-B"
    },
    {
     "t": 583,
     "label": "PART 9",
     "title": "Estimated taxes"
    },
    {
     "t": 645.5,
     "label": "PART 10",
     "title": "Trader tax status · high level"
    },
    {
     "t": 715.2,
     "label": "PART 11",
     "title": "Why a trade journal matters"
    }
   ],
   "videoAbout": "The paper bot's Dec 8 CRE loss moving into the next CRE buy, cost basis, 2026 federal brackets with a $10,000 short-term vs long-term example, the $3,000 loss limit, the wash-sale rule and its 61-day window, all five Dec 8 trades before and after wash sales, 75 backtest trades and a CLRO loss that rode 20 days, a calendar of the FRSX window, Form 1099-B boxes, Form 8949 code W, estimated tax due dates, trader tax status and mark-to-market at a high level, why a trade journal matters, a drill and a 5-question quiz.",
   "learn": [
    "How short-term trading gains are taxed at the federal level.",
    "How the wash-sale rule moves a loss into your next buy.",
    "Which forms and dates matter, and why a trade journal pays for itself."
   ],
   "takeaways": [
    "This is education, not tax advice. It covers federal rules only. Confirm anything you act on with a tax professional.",
    "Held one year or less is short-term. Net short-term gains are taxed as ordinary income, like wages.",
    "Wash sale: sell at a loss and buy the same stock within 30 days before or after, and the loss is disallowed now and added to the new shares' basis. It is postponed, not gone. A re-buy in an IRA counts too.",
    "Net capital losses offset gains, and up to $3,000 a year offsets other income. The rest carries forward.",
    "The last 2026 estimated tax payment is due Jan 15 2027. The mark-to-market election for 2027 is due Apr 15 2027, and only qualified traders can use it."
   ],
   "extras": [],
   "quiz": [
    {
     "q": "You hold a stock for 40 minutes and gain $300. How is the gain taxed (federal)?",
     "opts": [
      "Long-term rates (0 / 15 / 20%)",
      "Ordinary income rates",
      "Not taxed if you buy again"
     ],
     "ans": 1,
     "why": "≤ 1 year = short-term; net short-term gains are taxed as ordinary income (Topic 409)."
    },
    {
     "q": "You sell CRE at a $50 loss at 7:00 CT, then buy CRE again at 7:20 CT. The $50 loss…",
     "opts": [
      "is gone forever",
      "is added to the new shares' basis",
      "is doubled"
     ],
     "ans": 1,
     "why": "Wash sale: disallowed now, added to the new shares' basis (Pub 550). Postponed, not gone."
    },
    {
     "q": "Which Form 1099-B box shows the wash sale loss disallowed?",
     "opts": [
      "Box 1d",
      "Box 1e",
      "Box 1g"
     ],
     "ans": 2,
     "why": "1d = proceeds · 1e = cost basis · 1g = wash sale loss disallowed (same account, same CUSIP)."
    },
    {
     "q": "Tax year 2026: when is the last estimated tax payment due?",
     "opts": [
      "Dec 31 2026",
      "Jan 15 2027",
      "Apr 15 2027"
     ],
     "ans": 1,
     "why": "Form 1040-ES (2026): Apr 15, Jun 15, Sep 15 2026 and Jan 15 2027."
    },
    {
     "q": "To use mark-to-market for tax year 2027, the election is due by…",
     "opts": [
      "Dec 31 2027",
      "Apr 15 2027",
      "Any time, with the 2027 return"
     ],
     "ans": 1,
     "why": "Prior year's return due date, no extensions: Apr 15 2027 (Topic 429). Ask a professional."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L11 (Dept C4): Taxes &amp; records — short-term gains, wash sales, 1099-B / Form 8949, estimated tax, trader status (high level), the trade journal</h1>\n<p>Educational only. <strong>Not tax advice.</strong> Federal (U.S.) rules only, read from IRS primary sources on Wed Dec 9 2026; state income tax is not covered and varies by state. Confirm anything that matters with a tax professional (CPA or enrolled agent). Times are Central (CT). Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference/arithmetic; <strong>S</strong> = self-reported (Ross); <strong>U</strong> = unverified.</p>\n<h2>1. Capability</h2>\n<p>Keep trade records a preparer can use, recognize a wash sale on your own trades (including partial and cross-day ones), read Form 1099-B boxes 1a–1g and a Form 8949 row with code W, know the 2026/2027 estimated-tax dates, and know when trader tax status / mark-to-market is a \"talk to a professional\" topic.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>L04 (realized vs unrealized P&amp;L), L10 (gross → fees → net; the bot's Dec 8 trades). L10's gross/fees/net log becomes the base of the tax journal here. Paper trades are not taxed; we use the bot's paper trades only as realistic examples of what real-account trades would look like.</p>\n<h2>3. Explanation</h2>\n<ul>\n<li><strong>Cost basis and gain (V, Topic 409/703).</strong> Gain or loss = amount realized (proceeds) − adjusted basis. Basis is generally cost; commissions and other costs of buying/selling go into basis/proceeds (Topic 429: \"aren't deductible but must be used to figure gain or loss\").</li>\n<li><strong>Holding period (V, Topic 409).</strong> One year or less = short-term; more than one year = long-term; count from the day after acquisition through the day of sale. Every day trade is short-term.</li>\n<li><strong>Short-term = ordinary income (V, Topic 409).</strong> \"Net short-term capital gains are subject to taxation as ordinary income at graduated tax rates.\"</li>\n<li><strong>2026 brackets, single (V, Rev. Proc. 2025-32 / IR-2025-103):</strong> 10% to $12,400 · 12% to $50,400 · 22% to $105,700 · 24% to $201,775 · 32% to $256,225 · 35% to $640,600 · 37% above. MFJ: $24,800 / $100,800 / $211,400 / $403,550 / $512,450 / $768,700. Standard deduction 2026: $16,100 single, $32,200 MFJ, $24,150 HoH. Long-term 0% rate to $49,450 single ($98,900 MFJ), 15% to $545,500 single ($613,700 MFJ), 20% above.</li>\n<li><strong>Losses (V, Topic 409).</strong> Gains and losses net for the year; a net capital loss deducts up to $3,000 ($1,500 MFS) against other income; the excess carries forward (Schedule D / Pub 550 worksheet).</li>\n<li><strong>Wash sale (V, Pub 550 for 2025 returns — the current edition — and 26 U.S.C. §1091).</strong> Sell stock at a loss and within 30 days before or after the sale buy substantially identical stock (or acquire it in a fully taxable trade, acquire a contract/option to buy it, or acquire it for your IRA/Roth IRA); a spouse's or controlled corporation's purchase also counts. The loss is not deductible then; it is added to the basis of the new shares (except the IRA case), and the holding period carries over. If you buy more or fewer shares than you sold, match shares in the order bought (Pub 550 \"More or less stock bought than sold\"). A wash-sale loss can't reduce gains on identical blocks sold the same day.</li>\n<li><strong>IRA trap (V/I).</strong> Pub 550's basis add-back excludes case (4), the IRA/Roth IRA purchase; Rev. Rul. 2008-5 holds the loss is disallowed and the IRA basis is not increased → generally lost for good. Ross's journal shows a \"Roth IRA\" tag (S, FINAL_SUMMARY §12.4), which is why this matters to people who copy him across accounts.</li>\n<li><strong>Form 1099-B (V, Instructions for Form 1099-B, 2027 revision on irs.gov).</strong> Box 1a description, 1b date acquired, 1c date sold, 1d proceeds, 1e cost or other basis, 1g wash sale loss disallowed, box 2 short-term/long-term/ordinary. Brokers must report 1g when the sale and purchase are in the same account and the same CUSIP (covered securities); they may but need not report others. Brokers furnish consolidated statements by Feb 15 (I/secondary; check your Webull Documents tab).</li>\n<li><strong>Webull (V, FAQ 10955 \"Understanding Wash Sales\", read Dec 9 2026):</strong> proceeds and cost basis on its 1099 are adjusted for wash sales; its example adds a $5,000 disallowed loss to the first 1,000 replacement shares; it notes wash sales don't apply under a §475 election and tells customers to download transaction records and consult a tax advisor. Where to find documents (secondary sources, U until he checks): app → Account → Documents → Tax Document; website → My Account → E-Documents.</li>\n<li><strong>Form 8949 (V, 2025 form + instructions, latest final).</strong> Part I short-term; Box A = reported on 1099-B with basis reported to the IRS. Columns: (a) description, (b) date acquired, (c) date sold, (d) proceeds, (e) basis, (f) code, (g) adjustment, (h) gain/loss = (d) − (e) + (g). Wash sale: code <strong>W</strong> in (f), nondeductible loss as a <strong>positive</strong> number in (g). Totals → Schedule D. (2025 forms added Boxes G–I for 1099-DA digital-asset sales.)</li>\n<li><strong>Estimated tax (V, Form 1040-ES 2026; Pub 505; Topic 306).</strong> No one withholds from trading gains. Generally required if you expect to owe ≥ $1,000 after withholding and refundable credits AND withholding/credits &lt; the smaller of 90% of the 2026 tax or 100% of the 2025 tax (110% if 2025 AGI &gt; $150,000; $75,000 MFS). 2026 due dates: Apr 15, Jun 15, Sep 15 2026, Jan 15 2027 (the Jan 15 payment isn't needed if you file the 2026 return by Feb 1 2027 and pay in full). Uneven income: annualized income installment method (Form 2210 Schedule AI; Pub 505). Penalty for underpayment: Topic 306 / Form 2210.</li>\n<li><strong>Trader tax status (V, Topic 429; high level only).</strong> Investor is the default. A securities-trading business needs all three: seek profit from daily market movements (not dividends/interest/appreciation), substantial activity, continuity and regularity. Facts weighed: typical holding periods, frequency and dollar amount of trades, pursuit as a livelihood, time devoted. \"It doesn't matter whether you call yourself a trader or a day trader, you're an investor.\" Traders report expenses on Schedule C; trading gains aren't subject to self-employment tax.</li>\n<li><strong>Mark-to-market §475(f) (V, Topic 429; high level only).</strong> Only traders can elect. Gains/losses become ordinary (Form 4797 Part II); capital loss limits and wash sale rules don't apply (§475(d)(1)). Election due by the due date (no extensions) of the prior year's return → for tax year 2027, by <strong>Apr 15 2027</strong>; late elections generally not allowed; a change of method needs Form 3115 (Rev. Proc. 2025-23 §24.01); revocation needs a notification statement + Form 3115 (§24.02); new taxpayers: statement in books within 2 months 15 days. <strong>Decide only with a tax professional.</strong></li>\n<li><strong>Records (V, Topic 305).</strong> Keep records while they may be material — generally 3 years from filing (6 years if unreported income &gt; 25% of gross income shown; no limit for fraud/no return).</li>\n</ul>\n<h2>4. Cold open (V data, I tax treatment)</h2>\n<p>Tue Dec 8 2026 (note: earlier lessons L6/L10 labelled Dec 8 \"Mon\"; Dec 8 2026 is a <strong>Tuesday</strong>). The paper bot (profile ross_match) sold 65 CRE at 6:33 CT for a $7.29 loss and bought 178 CRE at 6:52 CT. In a real account that is a wash sale.</p>\n<h2>5. Worked example (real prices, the bot's paper fills &amp; sizes; before fees)</h2>\n<p>Values = shares × fill price rounded per line (the bot's simulated fills; L10 shows Webull's real fees are pennies).</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Time CT</th>\n<th>Trade</th>\n<th>Basis</th>\n<th>Proceeds</th>\n<th>Raw G/L</th>\n<th>Wash adj.</th>\n<th>Tax G/L</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>6:21→6:33</td>\n<td>65 CRE</td>\n<td>$240.50</td>\n<td>$233.21</td>\n<td>−$7.29</td>\n<td>$7.29 disallowed → 6:52 lot</td>\n<td>$0.00</td>\n</tr>\n<tr>\n<td>6:48→6:51</td>\n<td>41 FRSX</td>\n<td>$220.99</td>\n<td>$208.06</td>\n<td>−$12.93</td>\n<td>—</td>\n<td>−$12.93</td>\n</tr>\n<tr>\n<td>6:52→7:01</td>\n<td>178 CRE</td>\n<td>$626.56</td>\n<td>$658.53</td>\n<td>+$31.97</td>\n<td>+$7.29 to basis of 65 sh</td>\n<td>+$24.68</td>\n</tr>\n<tr>\n<td>7:22→7:27</td>\n<td>113 CRE</td>\n<td>$412.45</td>\n<td>$408.01</td>\n<td>−$4.44</td>\n<td>73/113 × $4.44 = $2.87 disallowed → 7:42 lot</td>\n<td>−$1.57</td>\n</tr>\n<tr>\n<td>7:42→7:47</td>\n<td>73 CRE</td>\n<td>$267.91</td>\n<td>$270.74</td>\n<td>+$2.83</td>\n<td>+$2.87 to basis</td>\n<td>−$0.04</td>\n</tr>\n<tr>\n<td><strong>Day</strong></td>\n<td></td>\n<td></td>\n<td></td>\n<td><strong>+$10.14</strong></td>\n<td></td>\n<td><strong>+$10.14</strong></td>\n</tr>\n</tbody>\n</table></div>\n<p>Same total: the losses moved into later trades. (Strict \"30 days before\" matching could disallow more of the 7:27 loss, because CRE was also bought at 6:21 and 6:52; we show the forward match, which is the clear case. How a broker matches lots is a professional/broker question.)</p>\n<h2>6. Real data: how often? (V ledger, I method)</h2>\n<p>75 backtest trades (bt_insample_verified + bt_oos_verified, profile exact, Jun 3–Dec 4 2026; real historical prices, simulated fills; the L10 set). 18 tickers traded more than once (CLRO 6, VEEE 6, FCUV 4, VEEA 4, AKAN/CRE/CUPR/QNRX/SMX 3, nine others 2). 50 losing trades, raw losses −$1,119.99. <strong>19 of 50 losing sales</strong> were followed by a re-buy of the same ticker within 30 days → <strong>$400.61 postponed at the moment of sale</strong> (losses chained: a washed loss raises the next trade's basis, which can itself be washed). Over the whole period the total is unchanged (−$223.10). Forward-only matching; including the 30-days-before side gives a higher count (32 losing sales in a naive ±30-day match).\n<strong>Cross-day chain (CLRO):</strong> Tue Oct 27 2026 — 208 sh 6:31→6:31 CT, −$28.64; re-bought 156 sh 6:34, sold 6:35, own −$27.67. $21.48 of the first loss went into the 6:34 lot; $7.16 waited. The second sale's loss (−$27.67 − $21.48 = −$49.15) was 67/156 washed ($21.11) into Mon Nov 16 (20 days later): 119 sh 6:05→6:08 CT, own −$26.86, plus $28.27 carried in → tax loss −$55.13.\n<strong>Calendar:</strong> the bot's Dec 8 FRSX loss (−$12.93) has a window Sun Nov 8 2026 → Thu Jan 7 2027; no FRSX buys Nov 8–Dec 8 in this profile; any FRSX buy by Jan 7 in a real account would move it, possibly into 2027. Example (made-up): sell at a loss Tue Dec 29 2026, re-buy Mon Jan 4 2027 → loss off the 2026 return.</p>\n<h2>7. Our paper bot (read-only, proposals only — no changes made)</h2>\n<p>The ledger already stores date, symbol, setup, entry/exit times and prices, shares, stop, risk, P&amp;L, fees and reason. Proposals for the owner's yes: (P1) add a <code>wash_flag</code> + <code>wash_adj</code> column computed by the matching above, per profile; (P2) a year-end report (from Dec 1) listing open wash-sale windows that cross Dec 31; (P3) an export in Form 8949 column order (a)–(h) for a preparer. None of this is tax filing; paper accounts are not taxed.</p>\n<h2>8. Ross evidence (S, self-reported, unaudited)</h2>\n<p>Ross journals every trade in Tradervue: all-time broad export 35,478 trades, 68.3% winners, avg win $1,808.89 / loss −$1,752.09, fees $1,623,591.86 + commissions $420,727.95; 2026 tag 1,198 trades (FINAL_SUMMARY §12.4). A separate \"Roth IRA\" tag exists — trading the same tickers across a taxable account and an IRA is exactly where the IRA wash-sale trap applies (I). We have no evidence about his tax filings, trader status or elections.</p>\n<h2>9. Counterexample / limits</h2>\n<p>Wash sales don't change a flat-every-night trader's yearly total unless (a) the window crosses Dec 31, (b) the re-buy is in an IRA/Roth IRA, or (c) the replacement is never sold. They still change the 1099 lines and box 1g, so a journal that ignores them won't match the 1099.</p>\n<h2>10. Common mistakes and detection</h2>\n<p>1) \"30 days\" only forward → check 30 days back too. 2) \"Day trader\" = trader status → Topic 429 quote. 3) Ignoring IRA/other-account re-buys → journal the account column. 4) Paying in April on big gains → 1040-ES dates. 5) Trusting the 1099 blindly → reconcile line by line in February.</p>\n<h2>11. Guided practice (answers in key)</h2>\n<p>G1. Buy 200 @ $5.00, sell @ $4.70 at 6:40 CT; re-buy 50 @ $4.80 at 6:55; sell those 50 @ $5.10. Disallowed loss? Tax gain on the 50? Allowed loss on trade 1?\nG2. Write the Form 8949 row for G1's first sale (columns a–h), dates Tue Dec 15 2026.\nG3. You sell XYZ at a loss Thu Dec 31 2026 and buy XYZ Fri Jan 8 2027. Which year's return shows the loss?</p>\n<h2>Independent practice</h2>\n<p>I1. Take the bot's next live CRE-style day; build the ledger table with raw and tax G/L. I2. List the tax-year-2026 estimated-tax dates and which you've passed. I3. Draft the questions you'd bring to a tax professional (estimated payments, accounts, BTC/CFD trading, §475).</p>\n<h2>12. Assessment</h2>\n<p>5-question quiz (video + hub). Pass: 5/5 with reasons + G1 correct.</p>\n<h2>13. Remediation</h2>\n<p>Miss Q1 → re-watch Part 2–3. Miss Q2/drill → Part 4–5 (Pub 550 Example 1 by hand). Miss Q3 → Part 8. Miss Q4 → Part 9. Miss Q5 → Part 10, and remember: professional.</p>\n<h2>14. Reference sheet</h2>\n<p>Short-term ≤ 1 yr (ordinary rates) · net loss deduction ≤ $3,000/yr · wash: ±30 days, disallowed loss → new basis, IRA = lost · 1099-B: 1d proceeds, 1e basis, 1g wash · 8949: code W, (g) positive · 1040-ES 2026: Apr 15 / Jun 15 / Sep 15 / Jan 15 2027 · safe harbor 90% current / 100% (110%) prior · §475(f) for 2027 by Apr 15 2027 · keep records ≥ 3 years.</p>\n<h2>Sources (accessed Wed Dec 9 2026)</h2>\n<ul>\n<li>IRS Topic 409, Capital gains and losses — https://www.irs.gov/taxtopics/tc409 (V)</li>\n<li>IRS Topic 429, Traders in securities — https://www.irs.gov/taxtopics/tc429 (V)</li>\n<li>IRS Publication 550 (for 2025 returns), Wash Sales — https://www.irs.gov/publications/p550 (V)</li>\n<li>26 U.S.C. §1091 — https://www.law.cornell.edu/uscode/text/26/1091 (V)</li>\n<li>IRS Instructions for Form 1099-B (2027) — https://www.irs.gov/instructions/i1099b (V)</li>\n<li>IRS Form 8949 (2025) and Instructions — https://www.irs.gov/pub/irs-pdf/f8949.pdf, https://www.irs.gov/instructions/i8949 (V)</li>\n<li>IRS Form 1040-ES (2026) — https://www.irs.gov/pub/irs-pdf/f1040es.pdf (V)</li>\n<li>IRS Publication 505 — https://www.irs.gov/publications/p505 (V)</li>\n<li>IRS Topic 306, Penalty for underpayment of estimated tax — https://www.irs.gov/taxtopics/tc306 (V)</li>\n<li>IRS Topic 305, Recordkeeping — https://www.irs.gov/taxtopics/tc305 (V)</li>\n<li>IRS Topic 703, Basis of assets — https://www.irs.gov/taxtopics/tc703 (V)</li>\n<li>Rev. Proc. 2025-32 — https://www.irs.gov/pub/irs-drop/rp-25-32.pdf; IR-2025-103 (V)</li>\n<li>Webull FAQ 10955, Understanding Wash Sales — https://www.webull.com/help/faq/10955-Understanding-Wash-Sales (V)</li>\n<li>Rev. Rul. 2008-5 (IRA wash sale) — cited from knowledge, not re-fetched (U until checked)</li>\n<li>Bot ledger (read-only), work/l11/raw11.json → data/l11.json (V)</li>\n</ul>",
   "keyHtml": "<h1>Lesson L11 · Quiz and practice answer key (taxes &amp; records)</h1>\n<p>Educational only, not tax advice. Pass mark: 5/5 with the reason for each, plus G1.</p>\n<p><strong>Drill (made-up prices, one account).</strong> 7:10 CT buy 100 @ $4.00, sell @ $3.80 (−$20); 7:25 CT buy 60 @ $3.85, later sell @ $4.05. <strong>B — $0.00.</strong> 60 of 100 shares re-bought → 60% × $20 = $12 disallowed, added to basis: 60 × $3.85 = $231 + $12 = $243; proceeds 60 × $4.05 = $243 → $0. Trade 1 keeps −$8 (the 40 shares not re-bought × $0.20). A (+$12) ignores the wash sale; C (−$8) is trade 1's allowed loss.</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Q</th>\n<th>Question</th>\n<th>Answer</th>\n<th>Why</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n<td>40-minute hold, +$300</td>\n<td><strong>B ordinary income rates</strong></td>\n<td>≤ 1 year = short-term; net short-term gains taxed as ordinary income (Topic 409)</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$50 loss 7:00 CT, re-buy 7:20 CT</td>\n<td><strong>B added to new basis</strong></td>\n<td>wash sale postpones (Pub 550)</td>\n</tr>\n<tr>\n<td>3</td>\n<td>1099-B box for wash loss</td>\n<td><strong>C 1g</strong></td>\n<td>1d proceeds, 1e basis</td>\n</tr>\n<tr>\n<td>4</td>\n<td>Last 2026 estimated payment</td>\n<td><strong>B Jan 15 2027</strong></td>\n<td>Form 1040-ES (2026)</td>\n</tr>\n<tr>\n<td>5</td>\n<td>§475(f) for 2027 due</td>\n<td><strong>B Apr 15 2027</strong></td>\n<td>prior year's return due date, no extensions (Topic 429)</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>G1.</strong> Loss on trade 1: 200 × $0.30 = $60. 50 of 200 re-bought → 25% × $60 = <strong>$15 disallowed</strong>; <strong>$45 allowed</strong>. New basis 50 × $4.80 = $240 + $15 = $255; proceeds 50 × $5.10 = $255 → <strong>tax gain $0.00</strong>.</p>\n<p><strong>G2.</strong> (a) 200 sh XYZ · (b) 12/15/2026 · (c) 12/15/2026 · (d) $940.00 · (e) $1,000.00 · (f) W · (g) $15.00 · (h) −$45.00.</p>\n<p><strong>G3.</strong> The loss is disallowed on the 2026 return and added to the Jan 8 2027 shares → it shows up when those are sold (2027 if sold in 2027).</p>\n<p><strong>Rubric (I3):</strong> 2 pts names estimated-payment question, 1 pt lists every account incl. IRA/spouse, 1 pt BTC/CFD question, 1 pt brings journal + 1099s.</p>"
  },
  {
   "n": 12,
   "status": "ready",
   "title": "Order Types and the Premarket Checklist",
   "short": "Order Types and the Premarket Checklist",
   "unitCode": "D1",
   "unit": "Orders & execution",
   "duration": "16:29",
   "video": "videos/lesson12.mp4",
   "poster": "assets/img/lesson12_poster.jpg",
   "thumb": "assets/img/lesson12_thumb.jpg",
   "seconds": 988.7,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 59.3,
     "label": "PART 1",
     "title": "The anatomy of an order"
    },
    {
     "t": 86.6,
     "label": "PART 2",
     "title": "Market orders: fill now, any price"
    },
    {
     "t": 173.4,
     "label": "PART 3",
     "title": "Limit orders: your price or better"
    },
    {
     "t": 201.5,
     "label": "PART 4",
     "title": "The marketable limit"
    },
    {
     "t": 260,
     "label": "PART 5",
     "title": "Stop orders: an alarm, then a market order"
    },
    {
     "t": 311.7,
     "label": "PART 6",
     "title": "Stop-limit: a price floor, maybe no exit"
    },
    {
     "t": 353.6,
     "label": "PART 7",
     "title": "Trailing stops"
    },
    {
     "t": 405.6,
     "label": "PART 8",
     "title": "Time in force and sessions"
    },
    {
     "t": 465.7,
     "label": "PART 9",
     "title": "Brackets and OCO"
    },
    {
     "t": 541.3,
     "label": "PART 10",
     "title": "This morning, reconstructed"
    },
    {
     "t": 597.2,
     "label": "PART 11",
     "title": "The premarket order checklist"
    },
    {
     "t": 693.8,
     "label": "PART 12",
     "title": "Our bot's orders, and three proposals"
    },
    {
     "t": 735.8,
     "label": "PART 13",
     "title": "Choose an order, name how it fails"
    }
   ],
   "videoAbout": "This morning's four duplicate GDHG buys parked by 'Include Extended Hours: False', the parts of an order, a market buy into a real 37-cent premarket spread, a limit and a marketable limit at ask plus 10 cents, a stop, a stop-limit and a trailing stop on real GDHG prices, time in force and sessions in Central time, a bracket with OCO exits, the morning rebuilt second by second, an 8-step premarket order checklist on our own generic ticket, the paper bot's order design, a drill and a 5-question quiz.",
   "learn": [
    "Pick the right order for your goal: market, limit, marketable limit, stop, stop-limit, trailing and bracket.",
    "Know how each one fails, and what Webull allows in each session (in CT).",
    "Use the premarket checklist so this morning's mistakes don't repeat."
   ],
   "takeaways": [
    "Outside 8:30 AM–3:00 PM CT, Webull takes limit orders only, and you must choose extended hours.",
    "With \"Include Extended Hours: False\", a premarket limit is treated as a regular DAY order and sent at the 8:30 AM CT open. That is why this morning's four duplicate GDHG buys sat unfilled.",
    "A marketable limit fills now but never past its cap. Ross's hotkeys (educator evidence): buy at ask + $0.10, sell at bid − $0.05.",
    "Stops and stop-limits don't work premarket at Webull. Your stop is a price you watch plus a sell limit ready to send. A stop-limit may not fill at all.",
    "Before you sell, clear the Orders tab. A leftover working order makes a new sell look like reversing into a short, which the broker rejects."
   ],
   "extras": [
    {
     "heading": "Premarket order checklist",
     "text": "",
     "steps": [
      {
       "title": "Turn One-tap trading off",
       "detail": "Every order gets a confirmation screen."
      },
      {
       "title": "Use the full order panel, not the quick Buy/Sell buttons",
       "detail": "The quick buttons don't show the session."
      },
      {
       "title": "Choose LIMIT",
       "detail": "Market orders aren't accepted outside 8:30 AM–3:00 PM CT."
      },
      {
       "title": "Price it at the quote",
       "detail": "Buy at the ask (or a few cents above); sell at the bid (or a few cents below)."
      },
      {
       "title": "Turn extended hours on",
       "detail": "TradingView: Limit tab → Extra settings → check \"Fill order outside RTH\". Webull app: Trade → Trading Hours dropdown → \"Include Ext.\" (accept the extended-hours agreement the first time)."
      },
      {
       "title": "Read the button",
       "detail": "It should say Buy … LIMIT, not MARKET."
      },
      {
       "title": "Check the Orders tab",
       "detail": "Exactly one order, extended hours yes. No fill in a few seconds: modify or cancel. Never send another."
      },
      {
       "title": "Know your exit before you buy",
       "detail": "Stops don't trigger premarket at Webull: your stop is a price you watch plus a sell limit at the bid you're ready to send."
      }
     ]
    },
    {
     "heading": "Getting out fast",
     "text": "Added after this morning's 3-minute exit, when a leftover premarket Market sell blocked every new limit sell with \"This order cannot be entered because it will reverse an existing position\". These six were added after the video was rendered.",
     "steps": [
      {
       "title": "Set your defaults once, before the session",
       "detail": "Order type Limit, Include Extended Hours on, and your usual share size, so every ticket opens ready."
      },
      {
       "title": "Price exits aggressively",
       "detail": "Sell a few cents under the bid; buy a few cents above the ask. A limit at the bid can sit while the price falls."
      },
      {
       "title": "Place the exit order right after the fill",
       "detail": "Have the sell limit prepared the moment you're in, instead of building it while the stock moves."
      },
      {
       "title": "Before you sell, clear the Orders tab",
       "detail": "Cancel any working order on that symbol first (a leftover Market order parked for 8:30 counts). Working sells plus your new sell can add up to more shares than you own, which the broker reads as reversing into a short."
      },
      {
       "title": "Turn off the TP/SL bracket toggles when exiting by hand",
       "detail": "Attached exits are extra orders on the same shares and can block a manual sell."
      },
      {
       "title": "Turn One-tap trading back on only after the defaults are right",
       "detail": "With Limit, extended hours and size preset, one tap sends a good order. With the wrong defaults, it sends a bad one, maybe four times."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "6:15 AM CT. Your limit buy shows 'Include Extended Hours: False'. What happens?",
     "opts": [
      "It fills now at your limit",
      "It waits and goes to market at 8:30 AM CT",
      "It's rejected at once"
     ],
     "ans": 1,
     "why": "Webull FAQ 10960: treated as a regular DAY order, sent at the 8:30 AM CT open."
    },
    {
     "q": "At Webull, which order type can you use at 7:00 AM CT?",
     "opts": [
      "Market",
      "Stop",
      "Limit, with extended hours on"
     ],
     "ans": 2,
     "why": "Outside 8:30 AM–3:00 PM CT, Webull accepts limit orders only (choose extended hours)."
    },
    {
     "q": "Sell stop-limit: stop $4.50, limit $4.48. The bid drops $4.50 → $4.34 in 2 seconds. The risk?",
     "opts": [
      "It fills below $4.48",
      "It may not fill, and you're still in",
      "It turns into a market order"
     ],
     "ans": 1,
     "why": "A stop-limit never sells below its limit. GDHG 6:00:51 CT: ≥ $4.48 lasted 0.3 s."
    },
    {
     "q": "Ross's buy hotkey = LIMIT at ask + $0.10. Ask $3.99: the most you'd pay?",
     "opts": [
      "$3.99",
      "$4.09",
      "No limit"
     ],
     "ans": 1,
     "why": "$3.99 + $0.10 = $4.09 ceiling. A marketable limit fills now but never above its limit."
    },
    {
     "q": "In a bracket, the take-profit fills. What happens to the stop-loss?",
     "opts": [
      "It stays open",
      "It's cancelled automatically",
      "It becomes a market order"
     ],
     "ans": 1,
     "why": "OCO = one cancels the other: when one exit fills, the other is cancelled."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L12 (Dept D1): Order types — market, limit, marketable limit, stop, stop-limit, trailing, time in force, sessions, brackets/OCO, and the premarket order checklist</h1>\n<p>Educational only, not advice. Paper first; a stop on every trade. Times are Central (CT) unless marked ET. Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference/arithmetic; <strong>S</strong> = Ross's self-reported/class material (unaudited). Real data: GDHG on <strong>Wed Dec 9 2026</strong>, Massive SIP quotes and trades pulled read-only through the paper bot's feed (nice 19, nothing written on the server) → <code>data/l12.json</code> (built by <code>src/data_l12.py</code> from <code>work/l12/raw12.json</code>, <code>raw12b.json</code>). Dec 8 2026 was a <strong>Tuesday</strong>.</p>\n<h2>1. Capability</h2>\n<p>Choose an order type for a goal and name its failure mode; set time in force and session correctly; place a premarket order that can actually fill (limit + extended hours) without duplicates; explain why a stop or a bracket's stop leg is not protection in premarket at Webull.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>L02 (bid/ask, how market/limit/stop fill on a fast small cap — only a brief callback here), L05 (the book and the tape), L06 (sessions), L07 (halts). Next: L13 / D2, the life of an order (submit → ack → trigger → fill/cancel, partials, rejections, reconciling orders to positions).</p>\n<h2>3. Explanation</h2>\n<ul>\n<li><strong>An order = side · quantity · type · price(s) · time in force · session.</strong> One wrong field (session) is enough to make a correct order useless (this morning).</li>\n<li><strong>Market (V Webull API docs: \"Execute immediately at the best available price\").</strong> Fill certainty, no price control. On a thin premarket stock the \"best available\" can be far away (§5).</li>\n<li><strong>Limit (V API: \"at the specified price or better\").</strong> Buy limit fills at the limit or lower, never higher; no fill guarantee. Traps: (1) a limit below the market sits while the stock runs; (2) a print at your price ≠ your fill (queue priority) — Ross's own recaps show both (S/V, FINAL_SUMMARY §4: PIXY \"a price printing at your limit is not a fill\"; DXR offers unfilled while price fell).</li>\n<li><strong>Marketable limit (I definition; S Ross practice).</strong> A limit priced through the market (buy above the ask / sell below the bid): fills now like a market order but with a ceiling/floor. Ross's Webull small-account hotkeys (S, class screenshots, FINAL_SUMMARY §4, p. 10252, pp. 9944–9951): <strong>Buy = LIMIT at Ask + $0.10, DAY, Extended Hours YES, Stop-Loss box unchecked</strong>; <strong>Sell Bid = LIMIT at Bid − $0.05, 100% of position, Extended Hours YES</strong>. \"Order type = marketable limits, not market orders.\" A marketable limit that misses becomes a resting limit — cancel it if the move is gone (§5 stale-fill case).</li>\n<li><strong>Stop (stop-market) (V API: \"Trigger a market order when the stop price is reached\").</strong> Sure exit, unknown price. L02 callback: FRSX Dec 8, 3 s of delay cost 7¢/share.</li>\n<li><strong>Stop-limit (V API: \"Trigger a limit order when the stop price is reached\").</strong> Known worst price, no sure exit. Good for entries (no fill = no trade); risky as protection on a fast small cap.</li>\n<li><strong>Trailing stop (V API: TRAILING_STOP_LOSS, amount or %, \"Only supports DAY time in force\").</strong> The stop follows the high and never moves down. Too tight = shaken out; too loose = give back more (§5).</li>\n<li><strong>Time in force (V).</strong> DAY: cancelled at 4:00 PM ET (3:00 PM CT), or 8:00 PM ET (7:00 PM CT) if extended hours are included (Webull Learn \"GTC vs Day Order\"). GTC: until filled or cancelled; Webull Learn says open GTC orders generally expire 90 calendar days after placement; Webull's developer docs say \"typically up to 60 days\" — check your app (gap). Webull Singapore's FAQ says GTC is available for limit, stop and stop-limit (other entity; not verified for Webull US).</li>\n<li><strong>Sessions (V, Webull FAQ 10960, ET → CT).</strong> Regular 9:30–4:00 ET = <strong>8:30 AM–3:00 PM CT</strong>; extended = pre-market 4:00–9:30 ET (<strong>3:00–8:30 AM CT</strong>) and after-hours 4:00–8:00 PM ET (<strong>3:00–7:00 PM CT</strong>); overnight 8:00 PM–4:00 AM ET (<strong>7:00 PM–3:00 AM CT</strong>, eligible stocks only). \"Only limit orders can be placed outside of regular trading hours.\" \"During extended hours, only limit orders are accepted, and you must choose Extended Hours when placing your order.\" <strong>\"If Extended Hours is not selected, your order will be treated as a regular DAY order and will be routed to the market at the start of the next regular trading session.\"</strong> First extended-hours trade: you must acknowledge the extended-hours agreement once. Extended hours: no order-protection rule (trades need not execute at the best price across exchanges). \"24 Hour Market\" in the Trading Hours dropdown = all sessions (limit orders).</li>\n<li><strong>How to turn extended hours on (V).</strong> Webull mobile: Trade → Trading Hours dropdown → <strong>Include Ext.</strong> (desktop: Trading Hours → Include Extended Hours; WebTrade: Extended Hours → Yes) — FAQ 10960. TradingView order panel (TradingView support 43000647250): <strong>\"Fill order outside RTH\"</strong> (limit orders) and <strong>\"Fill take profit outside RTH\"</strong> (only if a take-profit is enabled); check the Orders tab to see which orders can execute outside RTH. The article lists <strong>no</strong> outside-RTH option for stop-loss orders.</li>\n<li><strong>Bracket / OCO / OTOCO (V API: combo types OTO, OCO, OTOCO; TradingView order panel Take Profit / Stop Loss boxes).</strong> A bracket = entry + take-profit (limit) + stop-loss; the exits are OCO (one fills → the other is cancelled). Failure mode: each leg only works in the sessions its order type is allowed in — premarket, the take-profit can work (TradingView option above), the stop-loss leg is not working at Webull (limit-only outside RTH).</li>\n</ul>\n<h2>4. Cold open: this morning (V order times/states from the trader's screenshots as relayed by the parent conversation; V quotes)</h2>\n<p>Wed Dec 9 2026, iPad, TradingView connected to Webull, <strong>One-tap trading ON</strong>. Tapping the quick Buy button sent <strong>four</strong> GDHG buy orders at <strong>6:15:38, 6:15:57, 6:15:59, 6:16:13 CT</strong> (order of entry as relayed). All four showed <strong>\"Include Extended Hours: False\"</strong> → parked as regular DAY orders for 8:30 AM CT; none filled; he cancelled all four before 8:30. Real NBBO at each tap (V): $4.21 × $4.22 · $4.22 × $4.23 · $4.21 × $4.22 · $4.20 × $4.21. The bid broke under $4.15 at <strong>6:16:23 CT</strong> (10 s after the last tap); 6:18 low $4.03; <strong>6:35 low $3.93</strong> (−6.9% vs $4.22, I). Had all four been left, they could all have filled at the 8:30 open at 4× the intended size at an unknown price.</p>\n<h2>5. Worked examples on real GDHG prices (V data; I arithmetic)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Real data (CT)</th>\n<th>Lesson</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Market buy at a thin quote</td>\n<td>3:00:22.583 bid $3.69 × 100 / ask $4.06 × 100 (spread $0.37 ≈ 9.5% of mid); 3:00 bar volume 11,964 sh</td>\n<td>Market buy pays $4.06; sell at the bid $3.69 → −9.1% before any move</td>\n</tr>\n<tr>\n<td>Ask jump</td>\n<td>3:02:06 ask $3.99 → 3:02:07 ask $4.22 (+23¢ in 1 s); 3:02 bar low $3.76 / high $5.10 (204,975 sh)</td>\n<td>A market order could fill almost anywhere in that range</td>\n</tr>\n<tr>\n<td>Marketable limit</td>\n<td>Ask + $0.10 at 3:02:06 → limit $4.09: fills $3.99–$4.09 or waits</td>\n<td>Ceiling works; but left alone it fills at <strong>3:07:28 at $4.09</strong> on the way down (3:07 low $3.8415) → cancel stale limits</td>\n</tr>\n<tr>\n<td>Sell stop $4.50</td>\n<td>First print ≤ $4.50 at 6:00:51.392 ($4.49); prints that second $4.41–$4.49; 2.5 s later $4.27</td>\n<td>Sure exit, unknown price (that second: up to 8¢ below the stop)</td>\n</tr>\n<tr>\n<td>Sell stop-limit $4.50 / $4.48</td>\n<td>Prints ≥ $4.48 after the trigger: 2,777 sh, last at 6:00:51.693 (0.3 s); then $4.27</td>\n<td>Known price, no sure exit; queue position decides</td>\n</tr>\n<tr>\n<td>Trailing stop from a 5:55:00 buy at $4.52</td>\n<td>10¢ trail: high $4.58, fires 5:55:31 at $4.48 (before the run). 20¢ trail: follows to $4.80, fires 6:00:32 at $4.60; 6:00 bar low $4.27</td>\n<td>Too tight shakes out; too loose gives back more</td>\n</tr>\n<tr>\n<td>Drill quote</td>\n<td>6:20 CT bid $4.10 × 400 / ask $4.12 × 300</td>\n<td>Limit at ask + $0.10 = $4.22, DAY, EXT on</td>\n</tr>\n</tbody>\n</table></div>\n<p>Premarket spread context (V): median NBBO spread 6:15–6:45 CT = $0.01; 3:00–3:04 CT median $0.06 (the first minutes of the session). Stops/trailing examples are <strong>mechanics on real prices</strong>: at Webull these order types would not be working premarket.</p>\n<h2>6. The premarket order checklist (the deliverable)</h2>\n<ol>\n<li>One-tap trading <strong>OFF</strong> (every order gets a confirmation screen).</li>\n<li>Open the <strong>full order panel</strong>, not the quick buy/sell buttons (quick buttons don't show the session).</li>\n<li>Choose <strong>LIMIT</strong> (market orders aren't accepted outside regular hours).</li>\n<li>Price: buy at the ask (or a few cents above); sell at the bid (or a few cents below).</li>\n<li>Extended hours <strong>ON</strong>: TradingView → Extra settings → check <strong>\"Fill order outside RTH\"</strong>; Webull app → Trade → <strong>Trading Hours</strong> dropdown → <strong>Include Ext.</strong> (first time: accept the extended-hours agreement).</li>\n<li><strong>Read the button</strong>: \"Buy 10 GDHG LIMIT\", not MARKET.</li>\n<li><strong>Orders tab</strong>: exactly ONE order, extended hours = yes. No fill in a few seconds → modify or cancel; never send another.</li>\n<li><strong>Know your exit first</strong>: stops won't work premarket → your stop is a price you watch plus a sell limit you're ready to send (bid − a few cents).\nThe video's ticket is our own generic illustration (no Webull/TradingView UI copied).</li>\n</ol>\n<p><strong>Added after the render, from 7:20–7:30 AM CT today (V as relayed by the parent conversation; I for the explanation).</strong> Getting out took about 3 minutes. A leftover premarket Market sell was still working, and each new limit sell was refused with \"This order cannot be entered because it will reverse an existing position\". The fix was to cancel the working orders first and turn off the TP/SL bracket toggles. Why (I): working sells plus the new sell added up to more shares than the position, so the broker treated the new order as flipping the account short.</p>\n<ol start=\"9\">\n<li>Set defaults once before the session: Limit + Include Extended Hours + your usual share size.</li>\n<li>Price exits aggressively: a few cents under the bid to sell, a few cents above the ask to buy.</li>\n<li>Place the exit order right after the fill.</li>\n<li>Before selling, cancel every working order on that symbol (including a parked Market order).</li>\n<li>Turn off the TP/SL bracket toggles when exiting by hand.</li>\n<li>Turn One-tap trading back on only after the defaults are correct.\nThese six are on Hub 2 and in these notes; the video shows steps 1–8 (not re-rendered).</li>\n</ol>\n<h2>7. Our paper bot (read-only, proposals only — no changes made)</h2>\n<ul>\n<li><strong>Simulated fills (V, engine.py <code>_try_fill</code>, <code>_walk</code>; profiles.json base orders block):</strong> entry = stop-limit (trigger = last candle high + 1¢; limit = trigger − tick + max(limit_over_high, trigger × limit_over_pct) → +2¢ base, about ask + 10¢ / ~2% on ross_match); no fill if the bar opens above the limit (\"skip_chase\"); fill = min(bar high, limit, max(trigger, open) + max(1¢, 0.15%)); stop exits = max(bar low, stop − max(1¢, 0.3%)); gap below the stop → exit at the gap open minus slippage.</li>\n<li><strong>Webull design (V, webull.py docstring + <code>ross_entry_bracket</code>; the order guard is OFF, no real orders):</strong> regular hours = OTOCO: MASTER BUY STOP_LOSS_LIMIT (trigger, trigger + chase) + STOP_LOSS leg + STOP_PROFIT limit at 2R, DAY, session CORE. Pre-market = plain BUY LIMIT trigger + chase, session ALL; the bot manages its own stop and indicator exits as marketable SELL LIMIT (bid − a few cents), session ALL. The docstring itself flags that stop orders premarket must be verified in the sandbox.</li>\n<li><strong>Proposals (need the owner's yes):</strong> <strong>P1 duplicate guard</strong> — one working entry per symbol; an identical order (symbol/side/qty/price) inside 5 s is blocked (this morning's failure mode). <strong>P2 session check</strong> — before 8:30 AM CT any order must be LIMIT with session ALL, otherwise refuse (prevents \"Extended Hours: False\"). <strong>P3 realistic premarket exits in paper</strong> — model premarket stop exits as a marketable sell limit at the real bid − 5¢ placed after a 1–3 s detection delay, checked against SIP quotes (L02/L10 fill-model findings), instead of a stop fill.</li>\n</ul>\n<h2>8. Ross evidence (S, class screenshots and recaps; unaudited)</h2>\n<p>Marketable-limit hotkeys (above); stops are mental — no resting stop on any frame-exact trade, the hotkeys carry no stop, none work in extended hours; \"5 Rules for Selling Losers Faster\": exit hotkey at bid − 10¢, use auto-stops while practicing small; order-handling realities: a print at your limit is not a fill, unfilled offers while price fell, \"Cannot exceed buying power\" rejections (FINAL_SUMMARY §4).</p>\n<h2>9. Counterexample / limits</h2>\n<p>A stop-market can be the better protection when you can't watch the screen in regular hours; a market order on a liquid large cap in regular hours usually fills near the quote. A marketable limit can still fill at the top of a spike (ask $5.00 at 3:02:22 → limit $5.10 still fills; the 3:02:23 prints reached $5.10). The duplicate-order risk is a workflow problem, not an order-type problem.</p>\n<h2>10. Common mistakes and detection</h2>\n<p>One-tap trading left on (detect: several identical orders seconds apart) · extended hours off (detect: Orders tab \"Include Extended Hours: False\" / status working with no fills) · resending instead of modifying · trusting a stop in premarket (detect: stop order shows \"working\" but price is through it) · stale limits (detect: open orders after the setup is gone).</p>\n<h2>11. Guided practice (answers in key)</h2>\n<p>G1. 6:20 CT quote $4.10 × $4.12: write the full ticket for 10 shares now (type, price, TIF, session). G2. You see two identical GDHG buy orders working at 6:16. What do you do first? G3. Your bracket entry filled at 7:10 CT at $4.22 with a stop-loss at $4.15. At 7:25 the bid is $4.10. What is your stop doing, and what do you do?</p>\n<h2>Independent practice</h2>\n<p>On paper, during premarket, place one limit buy with extended hours off and one with it on; screenshot both Orders-tab rows; cancel both. Then place one marketable limit (ask + 2¢) for 1 share on paper and confirm it filled once.</p>\n<h2>12. Assessment</h2>\n<p>Video quiz Q1–Q5 (key in <code>docs/L12_quiz_answer_key.md</code>) + the drill. Pass mark 5/5 with reasons.</p>\n<h2>13. Remediation</h2>\n<p>Missed Q1/Q2 → re-read FAQ 10960 lines quoted in §3 and redo checklist step 5. Missed Q3 → replay the 6:00:51 table in §5. Missed Q4 → compute ask + $0.10 for three quotes. Missed Q5 → draw a bracket and cross out the cancelled leg.</p>\n<h2>14. Reference sheet</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Goal</th>\n<th>Order</th>\n<th>How it fails</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Fill now</td>\n<td>Market</td>\n<td>Bad price (not accepted outside regular hours at Webull)</td>\n</tr>\n<tr>\n<td>My price</td>\n<td>Limit</td>\n<td>No fill; print ≠ fill</td>\n</tr>\n<tr>\n<td>Fill now, capped</td>\n<td>Marketable limit (ask + x / bid − x)</td>\n<td>No fill if the price runs past the cap; stale fills later</td>\n</tr>\n<tr>\n<td>Get me out</td>\n<td>Stop</td>\n<td>Bad price; not working premarket at Webull</td>\n</tr>\n<tr>\n<td>Out with a floor</td>\n<td>Stop-limit</td>\n<td>No exit</td>\n</tr>\n<tr>\n<td>Protect a run</td>\n<td>Trailing stop</td>\n<td>Too tight / too loose; DAY only (API docs)</td>\n</tr>\n<tr>\n<td>Exits on autopilot</td>\n<td>Bracket / OCO / OTOCO</td>\n<td>Only as good as each leg's session</td>\n</tr>\n</tbody>\n</table></div>\n<p>Sessions CT: pre 3:00–8:30 AM · regular 8:30 AM–3:00 PM · after 3:00–7:00 PM · overnight 7:00 PM–3:00 AM. DAY = until 3 PM CT (7 PM CT with extended hours). GTC = until filled/cancelled (Webull: ~90 days; API docs: up to ~60).</p>\n<h2>Sources (accessed Wed Dec 9 2026)</h2>\n<ul>\n<li>Webull FAQ 10960 \"Regular and Extended Hours Trading Sessions\" — https://www.webull.com/help/faq/10960 (V)</li>\n<li>TradingView support 43000647250 \"How to trade during extended hours\" — https://www.tradingview.com/support/solutions/43000647250-how-to-trade-during-extended-hours/ (V)</li>\n<li>Webull Learn \"GTC vs Day Order\" — https://www.webullapp.com/learn/kwyIcZ/RnEsWd/GTC-vs-Day-Order (V)</li>\n<li>Webull developer docs \"Stock Trading\" (order types, TIF, sessions, combos) — https://developer.webull.com/apis/docs/trade-api/stock (V)</li>\n<li>Webull Singapore FAQ 1288 (DAY/GTC; GTC order types) — https://www.webull.com.sg/help/faq/1288-What-does-a-Day-Order-or-Good-Til-Canceled-Order-mean (V, other entity)</li>\n<li>Massive SIP quotes/trades and 1-minute bars for GDHG, Dec 9 2026, via the paper bot feed (V)</li>\n<li>/workspace/ross_study/FINAL_SUMMARY.md §4 (S)</li>\n<li>~/ross-bot/rossbot/engine.py, webull.py, config/profiles.json (read-only) (V)</li>\n</ul>",
   "keyHtml": "<h1>Lesson L12 · Quiz and practice answer key (order types)</h1>\n<p><strong>Drill (6:20 CT, GDHG $4.10 × $4.12, 10 shares now, premarket, capped):</strong> B — LIMIT $4.22 (ask + $0.10), DAY, extended hours ON: fills now near $4.12, never above $4.22. A: market orders aren't accepted outside regular hours at Webull. C: a stop won't work until 8:30 AM CT (and GTC doesn't change that).</p>\n<ul>\n<li>Q1 <strong>B</strong> — \"Include Extended Hours: False\" → treated as a regular DAY order, routed at the next regular session = 8:30 AM CT (Webull FAQ 10960).</li>\n<li>Q2 <strong>C</strong> — Limit with extended hours on; outside 8:30 AM–3:00 PM CT Webull accepts limit orders only.</li>\n<li>Q3 <strong>B</strong> — It may not fill at all; a stop-limit never sells below its limit (real GDHG 6:00:51 CT: prints ≥ $4.48 lasted 0.3 s, then $4.27).</li>\n<li>Q4 <strong>B</strong> — $4.09 ($3.99 + $0.10); a limit is a ceiling; if the ask runs past it, the order waits — cancel it if the move is gone (a forgotten $4.09 limit filled at 3:07:28 on the way down).</li>\n<li>Q5 <strong>B</strong> — Cancelled automatically (OCO, one cancels the other).</li>\n</ul>\n<p><strong>Guided practice.</strong> G1: BUY 10 GDHG · LIMIT $4.14–$4.22 (ask to ask + $0.10) · DAY · extended hours ON (TradingView \"Fill order outside RTH\" / Webull \"Include Ext.\"); read the button; check the Orders tab. G2: Cancel the duplicates first (keep at most one, or cancel both and re-enter deliberately); never tap again to \"make it go\". G3: At Webull the stop-loss leg is not working premarket, so the $4.15 stop has not fired with the bid at $4.10; you exit by hand with a sell limit at the bid or a few cents below (e.g. $4.05–$4.10) and accept the slippage — then journal why the stop failed. Rubric: correct type + session + a reason naming the failure mode.</p>"
  },
  {
   "n": 13,
   "status": "ready",
   "title": "The Life of an Order",
   "short": "The Life of an Order",
   "unitCode": "D2",
   "unit": "Orders & execution",
   "duration": "13:23",
   "video": "videos/lesson13.mp4",
   "poster": "assets/img/lesson13_poster.jpg",
   "thumb": "assets/img/lesson13_thumb.jpg",
   "seconds": 803.1,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 54.8,
     "label": "PART 1",
     "title": "Every order has a life"
    },
    {
     "t": 102.4,
     "label": "PART 2",
     "title": "Submit, and the broker's checks"
    },
    {
     "t": 150.4,
     "label": "PART 3",
     "title": "Working is not filled"
    },
    {
     "t": 189.4,
     "label": "PART 4",
     "title": "Triggers, and orders that wait for a parent"
    },
    {
     "t": 237,
     "label": "PART 5",
     "title": "Partial fills"
    },
    {
     "t": 304.3,
     "label": "PART 6",
     "title": "A cancel is a request"
    },
    {
     "t": 343.7,
     "label": "PART 7",
     "title": "Rejections, and this morning's"
    },
    {
     "t": 402.2,
     "label": "PART 8",
     "title": "What three minutes can cost"
    },
    {
     "t": 449.4,
     "label": "PART 9",
     "title": "The clean exit sequence"
    },
    {
     "t": 485.3,
     "label": "PART 10",
     "title": "Reconcile orders to your position"
    },
    {
     "t": 534,
     "label": "PART 11",
     "title": "Our bot's orders, and three proposals"
    }
   ],
   "videoAbout": "Submitted, working, triggered, partial fills, cancelled, rejected, and reconciling orders to your position, built on this morning's GDHG orders.",
   "learn": [
    "Where an order is in its life: working, filled, cancelled or rejected.",
    "Why your sell was refused this morning, and the clean way out.",
    "How to match your order history to your position, to the share."
   ],
   "takeaways": [
    "Only fills change your position; a working order owns nothing.",
    "A cancel is a request, so check it says Cancelled before you send anything new.",
    "Working sells can never add up to more than the shares you own, or the new one is rejected.",
    "To exit: cancel every working order on the stock, confirm, turn TP/SL off, then send one limit sell a few cents under the bid with extended hours on."
   ],
   "extras": [
    {
     "heading": "The clean exit, step by step",
     "text": "",
     "steps": [
      {
       "title": "Open the Orders tab",
       "detail": "See every order on the stock, not just the chart."
      },
      {
       "title": "Cancel every working order on that stock",
       "detail": "Buys and sells, including an old market order."
      },
      {
       "title": "Wait until each one says Cancelled",
       "detail": "A cancel is a request until it shows."
      },
      {
       "title": "Turn the TP/SL switches off",
       "detail": "They add extra orders to the ticket."
      },
      {
       "title": "Send one limit sell for the whole position",
       "detail": "A few cents under the bid, extended hours on in premarket."
      },
      {
       "title": "Confirm Filled and position 0",
       "detail": "Practice on paper until it takes about 15 seconds."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "You own 9 shares. A sell for 9 is still working. You send another sell for 9. What happens?",
     "opts": [
      "Both fill, and you're flat",
      "It's rejected: it would reverse your position",
      "The first one is replaced"
     ],
     "ans": 1,
     "why": "9 working + 9 new = 18 to sell, but you own 9. If both filled you'd be short 9, so the broker refuses it. This is this morning's message."
    },
    {
     "q": "A buy limit for 300 shows 'partially filled 120'. You cancel it. What's your position?",
     "opts": [
      "0 shares",
      "120 shares",
      "300 shares"
     ],
     "ans": 1,
     "why": "A cancel removes only the 180 unfilled shares. The 120 that filled stay yours (Webull FAQ 418)."
    },
    {
     "q": "At 6:16 AM CT your buy order shows Working. Do you own the shares?",
     "opts": [
      "Yes",
      "No, not until it fills",
      "Half of them"
     ],
     "ans": 1,
     "why": "Working means accepted and waiting. Only a fill changes your position."
    },
    {
     "q": "You tap Cancel, and the stock jumps before the app confirms. What do you do before entering again?",
     "opts": [
      "Tap Buy again",
      "Check the Orders tab: cancelled or filled?",
      "Nothing, a cancel is instant"
     ],
     "ans": 1,
     "why": "A cancel is a request. The order may have filled before the cancel arrived."
    },
    {
     "q": "Filled: buy 100, buy 50, sell 60. Working: a sell limit for 90. What's your position?",
     "opts": [
      "90 shares",
      "150 shares",
      "0 shares"
     ],
     "ans": 0,
     "why": "150 bought − 60 sold = 90. The working sell doesn't count until it fills."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L13 (Dept D2): The life of an order: submit → ack → working → trigger → partial/filled → cancelled/expired/rejected; reconciling orders to a position</h1>\n<p>Educational only, not advice. Paper first, and a stop on every trade. Times are Central (CT) unless marked ET. Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited). Real data: GDHG on <strong>Wed Dec 9 2026</strong>, Massive SIP 1-minute bars, quotes and trades pulled read-only through the paper bot's feed (nice 19, script piped over ssh stdin, nothing written on the server, keys never printed) → <code>data/l13.json</code> (built by <code>src/data_l13.py</code> from <code>work/l13/raw13.json</code>). The trader's own order events come from his screenshots as relayed by the parent conversation (subagent did not open the private screenshots). <strong>Real prices, example sizes</strong> wherever a share count is not his or the bot's.</p>\n<h2>1. Capability</h2>\n<p>Name the state of any order (submitted/working, triggered, partially filled, filled, cancelled, expired, rejected), say what each state means for your position, exit cleanly when other orders are working, and reconcile an order history to a position to the share.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>L12 / D1 (order types, TIF, sessions, brackets/OCO, premarket checklist), L05 (queue, tape). Next: L14 / D3, slippage, latency and when protective orders fail. Later: J9 (order handling: acks, partials, rejections, duplicates), L1 (journal reconciliation), O2 (bot supervision).</p>\n<h2>3. Explanation</h2>\n<ul>\n<li><strong>The map (I, standard broker behavior).</strong> Submit → the broker checks it → accepted (working) or rejected. A working order ends in one of three ways: filled (at once or in pieces), cancelled by you, or expired (its time in force ran out, and the broker cancels it).</li>\n<li><strong>Webull's own status words (V, developer.webull.com).</strong> Open-orders list <code>status</code>: PENDING, SUBMITTED, CANCELLED, FILLED, FAILED (\"a failed order, such as REJECTED\"), PARTIAL_FILLED. Trading API FAQ #14: \"SUBMITTED means the order has been accepted and is working on Webull's servers. This includes standalone stop orders that have not triggered yet.\" \"There is no EXPIRED status. Expired orders … are reported with the canceled status.\" The app's wording may differ (Working / Partially Filled / Filled / Cancelled / Failed); read your Orders tab.</li>\n<li><strong>Submit and the ack (V).</strong> Webull API FAQ #10: an HTTP 200 only means the request passed gateway checks; risk and clearing checks run afterwards, and an order that fails them ends FAILED. FAQ #11: if you get no response, \"Do not resubmit blindly, because the first request may have created the order\"; query the order by client_order_id, then check open orders and order history. (I) The app version of this rule: never tap again; look at the Orders tab.</li>\n<li><strong>Working is not filled (V/I).</strong> A working order is a live promise. Only fills change your position. This morning's 4 one-tap buys (6:15:38, 6:15:57, 6:15:59, 6:16:13 CT) were all accepted and working with \"Include Extended Hours: False\", so they were parked for 8:30 AM CT (Webull FAQ 10960); 0 shares were bought; he cancelled them. Left alone, all four could have filled at the open: 4× the intended size. GDHG's low was $3.93 at 6:35 CT.</li>\n<li><strong>Triggers (V API docs, L12).</strong> A stop is working but dormant until its trigger, then becomes a market order (a limit order for a stop-limit). Real example: the paper bot's stop $3.92 on its 6:37 CT GDHG entry; the 6:54 CT bar's low was $3.91, and the v2_noclock profiles logged a stop exit at $3.91 at 6:55:05 CT.</li>\n<li><strong>Parent and child orders (V API combo types OTO/OCO/OTOCO; I).</strong> In a bracket the entry is the parent; the take-profit and stop-loss are children that only become active after the parent fills; they are OCO (one fills → the other is cancelled). (I) On a sell ticket that is meant to close a position, TP/SL switches attach exits as if the sell opened a new trade. Close by hand with the switches off.</li>\n<li><strong>Partial fills (V Webull FAQ 418).</strong> \"Partial fills occur when there isn't enough available offer to completely execute your order at a specific time or price … the unfilled portion remains active … If you decide to cancel the order, only the unfilled shares will be affected.\" Same-price orders fill by price-time priority (\"orders received before yours will be filled first\").</li>\n<li><strong>A cancel is a request (I; V API events CANCEL_SUCCESS / CANCEL_FAILED).</strong> Between the tap and the answer the order can still fill. Three outcomes: cancelled (nothing filled), partly filled then cancelled (you own the filled part), too late (filled). Modify/replace: think \"cancel + new order glued together\"; it fails if the old order filled first (API event MODIFY_FAILED). DAY orders not filled by the close are cancelled (L12: 3:00 PM CT, or 7:00 PM CT with extended hours).</li>\n<li><strong>Rejections (V Webull FAQ 418; I).</strong> The broker says no before anything trades: buying power; a market order outside regular hours (L12); an aggressive or invalid limit far from the NBBO (FAQ 418); an order that doesn't fit your position.</li>\n</ul>\n<h2>4. This morning's exit, rebuilt (order events as relayed; I for the explanation)</h2>\n<p>About 7:20–7:30 CT he held <strong>9 GDHG</strong> (avg about $4.10, app showed about −$1.37 at one point). A <strong>premarket MARKET sell for 9</strong> was still working (parked: market orders can't fill outside regular hours at Webull). Each new <strong>limit sell for 9</strong> was refused: \"This order cannot be entered because it will reverse an existing position.\" (I) Working sells (9) + the new sell (9) = 18 &gt; 9 held; if both filled he'd be short 9, so the broker refused the new one. TP/SL toggles on the sell ticket can add more legs. He got out after cancelling the working order(s) and turning off the TP/SL toggles, with a <strong>limit sell for 9 at $3.90, extended hours on</strong>; about 3 minutes in all. The exact exit fill price is in his Webull order history (not available to us).</p>\n<h2>5. Worked examples on real data (V data; I arithmetic)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Real data (CT)</th>\n<th>Lesson</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Delay cost, this time</td>\n<td>Bid 7:27–7:30:59 between <strong>$3.88 and $3.93</strong> (SIP NBBO)</td>\n<td>Sideways: the 3 minutes cost pennies on 9 shares</td>\n</tr>\n<tr>\n<td>Delay cost, another minute</td>\n<td>Bid <strong>$4.04 at 7:20:00 → $3.96 at 7:21:00</strong> (8¢); $3.92 at 7:22:00</td>\n<td>8¢ × 9 sh = $0.72; × 1,000 sh (example size) = $80</td>\n</tr>\n<tr>\n<td>Partial-fill risk</td>\n<td>Bot ENTRY 6:37:04 CT @ $4.02; 25k5 profile simulated <strong>3,155 sh</strong> filled instantly. Real prints at ≤ $4.02 in the next 10 s: <strong>2,621 sh</strong> (≤ $4.03: 3,459) for all buyers combined; whole 6:37 bar 10,986 sh</td>\n<td>A real order that size would likely fill in part; 3,155 ≈ 29% of the whole minute's volume</td>\n</tr>\n<tr>\n<td>Partial then cancel (example size)</td>\n<td>1,200 of 3,155 fill → own 1,200; cancel removes 1,955</td>\n<td>Only unfilled shares are cancelled</td>\n</tr>\n<tr>\n<td>Average price (example size)</td>\n<td>1,200 × $4.02 + 800 × $4.03 = $8,048 / 2,000 = <strong>$4.024</strong>; stop $3.92 → $0.104/sh × 2,000 = $208 risk</td>\n<td>Risk is measured from the average</td>\n</tr>\n<tr>\n<td>Stop trigger</td>\n<td>Bot stop $3.92; 6:54 bar low $3.91; logged exit $3.91 at 6:55:05</td>\n<td>Dormant until touched, then a market order (in paper)</td>\n</tr>\n</tbody>\n</table></div>\n<h2>6. The clean exit sequence (the deliverable)</h2>\n<ol>\n<li>Open the Orders tab. 2. Cancel every working order on the symbol, buys and sells (including a parked market order and bracket legs). 3. Wait until each says CANCELLED. 4. TP/SL switches off. 5. One limit sell for the whole position, a few cents under the bid, extended hours on in premarket. 6. Confirm FILLED and position = 0. Practice it on paper until it takes about 15 seconds.</li>\n</ol>\n<h2>7. Reconciling (I)</h2>\n<p>Position = sum of filled buys − sum of filled sells. Working, cancelled and rejected orders don't count. Second check: open sell orders must never add up to more than your position; if they do, something is left over (a bracket leg, an old market order, a duplicate). This morning: 4 buys cancelled (0) · 1 buy filled (+9) · market sell working → cancelled (0) · limit sells rejected (0) · last limit sell filled (−9) → position 0.</p>\n<h2>8. Our paper bot (read-only; proposals only, no changes made)</h2>\n<ul>\n<li><strong>Webull adapter (V, rossbot/webull.py docstring and <code>stock_order</code>):</strong> every order gets a unique <code>client_order_id</code> (≤ 32 chars); cancel is <code>POST /trading/orders/cancel {account_id, client_order_id}</code>; open orders and history endpoints listed; <code>ENABLED = False</code> hard-coded (\"Do not change without the owner's explicit written approval\"). Regular hours = OTOCO (MASTER stop-limit buy + STOP_LOSS + STOP_PROFIT); premarket = plain BUY LIMIT, bot-managed exits as marketable SELL LIMIT.</li>\n<li><strong>Simulator (V, engine.py; L12 §7):</strong> fills are full and immediate once triggered; no queue, no partials.</li>\n<li><strong>Today's paper GDHG trades (V, logs/2026-12-09.log, ET → CT):</strong> 6:37:04 ENTRY all 4 profiles @ $4.02, stop $3.92, target $4.48 (125 / 124 / 3,155 sh); 6:48:06 allmorning + allmorning_20k EXIT @ $4.00 decreasing volume (−$3.44 / −$3.41); 6:55:05 v2_noclock + v2_noclock_25k5 EXIT @ $3.91 stop (−$14.62 / −$347.57); 7:16:05 allmorning + allmorning_20k ENTRY @ $4.16 stop $4.04 (103 / 120 sh); 7:17:05 EXIT @ $4.03 stop (−$14.38 / −$16.75).</li>\n<li><strong>Proposals (need the owner's yes):</strong> <strong>P4 partial fills in paper</strong>: cap each simulated fill at a share (e.g. 20–25%) of real SIP volume at or better than our limit in the next N seconds; leave the rest working or cancel it per the entry rule. <strong>P5 exit sequence</strong>: before any exit, cancel and confirm every working order on the symbol, then send one marketable sell limit; refuse a sell whose quantity + working sells &gt; position. <strong>P6 no blind resend</strong>: on a timeout, query the order by client_order_id and the open-orders list before any retry. (Adds to L12's P1 duplicate guard, P2 session check, P3 realistic premarket exits.)</li>\n</ul>\n<h2>9. Ross evidence (S, unaudited)</h2>\n<p>Order-handling realities from his recaps (L12 §8, FINAL_SUMMARY §4): \"a price printing at your limit is not a fill\"; offers left unfilled while price fell; \"Cannot exceed buying power\" rejections; exit hotkeys sell 100% of the position at bid − a few cents. Nothing in our sources shows his exact order-status workflow.</p>\n<h2>10. Counterexample / limits</h2>\n<p>A rejection can be the broker protecting you (the 7:27 refusal stopped an accidental short). On liquid large caps in regular hours partial fills of small orders are rare. A cancel usually wins in calm markets; the race matters most on fast movers. Our \"reverse an existing position\" explanation (I) matches the message and the fix that worked; Webull's exact rule text for it was not found.</p>\n<h2>11. Common mistakes and detection</h2>\n<p>Treating working as filled (detect: Positions shows 0 while an order shows Working) · tapping again on silence (detect: identical orders seconds apart) · new sell before the old one is cancelled (detect: \"reverse an existing position\") · bracket switches adding orders (detect: extra legs in Orders) · never reconciling (detect: open sells &gt; position).</p>\n<h2>12. Guided practice (answers in key)</h2>\n<p>G1. Orders: BUY LMT 500 @ $4.02 partially filled 300, then cancelled; SELL LMT 300 @ $4.20 working; SELL STP 300 @ $3.92 working (OCO with the limit). Position? Open sells vs position? G2. You own 50. A SELL STP 50 is working and you want out now in premarket at the bid $3.95. Write the steps. G3. You tapped Buy at 6:20 and nothing happened for 10 seconds. What do you check, in what order?</p>\n<h2>Independent practice</h2>\n<p>On paper: place a limit buy below the market, partially fill it if your paper platform allows, cancel, and screenshot the order history and position. Then run the 6-step clean exit with a deliberately left-over working sell; time it.</p>\n<h2>13. Assessment</h2>\n<p>Video quiz Q1–Q5 + drill (key in <code>docs/L13_quiz_answer_key.md</code>). Pass mark 5/5 with reasons.</p>\n<h2>14. Remediation</h2>\n<p>Missed Q1 → redo §4 with bar blocks (owned vs working + new sells). Missed Q2 → re-read FAQ 418's partial-fill paragraph. Missed Q3 → §3 \"Working is not filled\". Missed Q4 → §3 \"A cancel is a request\". Missed Q5 → §7 reconcile formula on three made-up histories.</p>\n<h2>Reference sheet</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>State</th>\n<th>Meaning</th>\n<th>Position effect</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Submitted / working</td>\n<td>accepted, waiting (incl. untriggered stops)</td>\n<td>none</td>\n</tr>\n<tr>\n<td>Triggered</td>\n<td>a stop woke up and became a market/limit order</td>\n<td>none until it fills</td>\n</tr>\n<tr>\n<td>Partially filled</td>\n<td>some shares filled, rest working</td>\n<td>filled shares only</td>\n</tr>\n<tr>\n<td>Filled</td>\n<td>all shares filled</td>\n<td>full quantity</td>\n</tr>\n<tr>\n<td>Cancelled</td>\n<td>pulled by you; or expired (shown as cancelled)</td>\n<td>none for unfilled shares</td>\n</tr>\n<tr>\n<td>Rejected / failed</td>\n<td>broker said no</td>\n<td>none</td>\n</tr>\n</tbody>\n</table></div>\n<p>Rules: only fills count · a cancel is a request · open sells ≤ shares held · cancel, confirm, then sell.</p>\n<h2>Sources (accessed Wed Dec 9 2026)</h2>\n<ul>\n<li>Webull API \"List Open Orders\" (status values) — https://developer.webull.com/apis/docs/reference/broker-fd-api/order-open/ (V)</li>\n<li>Webull Trading API FAQ (#10, #11, #14) — https://developer.webull.com/apis/docs/trade-api/faq (V)</li>\n<li>Webull API Trade Events (FILLED, FINAL_FILLED, PLACE_FAILED, MODIFY_<em>, CANCEL_</em>) — https://developer.webull.com/apis/docs/reference/fd-events/trading-events (V)</li>\n<li>Webull FAQ 418 \"Why didn't my order execute immediately?\" (rejections, partial fills, price-time priority) — https://www.webull.com/help/faq/418-Why-didn-t-my-order-execute-immediately (V)</li>\n<li>Webull FAQ 10960 (sessions, extended hours) — https://www.webull.com/help/faq/10960 (V)</li>\n<li>Massive SIP bars, quotes and trades for GDHG, Dec 9 2026, via the paper bot feed (V)</li>\n<li>~/ross-bot/rossbot/webull.py, logs/2026-12-09.log (read-only) (V)</li>\n</ul>",
   "keyHtml": "<h1>Lesson L13 · Quiz and practice answer key (the life of an order)</h1>\n<p><strong>Drill (real prices, example sizes):</strong> BUY LMT 300 @ $4.03 → filled 200, rest cancelled · SELL LMT 100 @ $4.10 → filled · SELL STP 100 @ $3.92 → working · BUY LMT 300 @ $4.00 → cancelled. <strong>A — 100 shares</strong>: filled buys 200 − filled sells 100. The working stop and the cancelled buy don't count; the 100-share stop matches the 100 held. B forgets the sell; C counts unfilled orders.</p>\n<ul>\n<li>Q1 <strong>B</strong> — Rejected: 9 working + 9 new = 18 to sell vs 9 owned; it would reverse the position (this morning's message).</li>\n<li>Q2 <strong>B</strong> — 120 shares; the cancel removes only the unfilled 180 (Webull FAQ 418).</li>\n<li>Q3 <strong>B</strong> — No. Working = accepted and waiting; only a fill changes the position.</li>\n<li>Q4 <strong>B</strong> — Check the Orders tab: cancelled or filled? A cancel is a request; the order may have filled first.</li>\n<li>Q5 <strong>A</strong> — 90 shares: 150 bought − 60 sold; the working sell doesn't count until it fills.</li>\n</ul>\n<p><strong>Guided practice.</strong> G1: position 300 (filled buys 300, no filled sells). Open sells: the OCO pair counts as one 300-share exit (one cancels the other), so exits = position: clean. G2: Orders tab → cancel the SELL STP 50 → confirm CANCELLED → TP/SL off → SELL LMT 50 at about $3.90–$3.93 (bid − a few cents), extended hours ON → confirm FILLED, position 0. G3: Orders tab first (is there a working or filled order?), then Positions, then the order's details (Extended Hours? type?); never tap again until you know. Rubric: correct state + its effect on the position + the next safe action.</p>"
  },
  {
   "n": 14,
   "status": "ready",
   "title": "Slippage, Latency, and When Protective Orders Fail",
   "short": "Slippage, Latency, and When Protective Orders Fail",
   "unitCode": "D3",
   "unit": "Orders & execution",
   "duration": "14:12",
   "video": "videos/lesson14.mp4",
   "poster": "assets/img/lesson14_poster.jpg",
   "thumb": "assets/img/lesson14_thumb.jpg",
   "seconds": 852.4,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 57.3,
     "label": "PART 1",
     "title": "Planned price vs filled price"
    },
    {
     "t": 97.4,
     "label": "PART 2",
     "title": "The spread at entry"
    },
    {
     "t": 147.7,
     "label": "PART 3",
     "title": "Latency: the price moves while you react"
    },
    {
     "t": 212.5,
     "label": "PART 4",
     "title": "A stop is a trigger, not a price"
    },
    {
     "t": 274.5,
     "label": "PART 5",
     "title": "Size: your order eats the book"
    },
    {
     "t": 318.6,
     "label": "PART 6",
     "title": "Premarket: when the stop doesn't exist"
    },
    {
     "t": 375.3,
     "label": "PART 7",
     "title": "Stop-limits can be skipped"
    },
    {
     "t": 441.2,
     "label": "PART 8",
     "title": "Halts: no price in between"
    },
    {
     "t": 498.7,
     "label": "PART 9",
     "title": "Stress-test the plan"
    },
    {
     "t": 556.9,
     "label": "PART 10",
     "title": "Your first green trade, measured"
    },
    {
     "t": 597.9,
     "label": "PART 11",
     "title": "Our paper bot, honestly"
    }
   ],
   "videoAbout": "The spread at entry, reaction delay, stops that gap, Webull's premarket stop rule, stop-limits that get skipped, halts, and stress-testing a trade's size.",
   "learn": [
    "Where slippage comes from: the spread, speed, size, and gaps.",
    "Why a Webull stop does nothing before 8:30 AM CT, and what to do instead.",
    "How to stress-test a trade and size it from the real risk, not the planned one."
   ],
   "takeaways": [
    "A stop is a trigger, not a price: once touched it sells at whatever the bid is.",
    "On Webull, stops don't trigger premarket, so before 8:30 AM CT your stop is you, with a limit sell under the bid.",
    "A stop-limit protects your price but can be skipped; a halt skips every stop.",
    "So size from planned risk plus slippage in and out, and cut size or pass if a premarket exit, a wide spread or a halt could break your account."
   ],
   "extras": [
    {
     "heading": "Stress-test every trade before you take it",
     "text": "",
     "steps": [
      {
       "title": "Planned risk per share = entry − stop",
       "detail": "Example: GDHG entry $4.02, stop $3.92 = 10¢."
      },
      {
       "title": "Add slippage going in",
       "detail": "About half to a full spread; much more on a spike (XHG's spread hit 59¢)."
      },
      {
       "title": "Add slippage coming out",
       "detail": "A few cents through the stop; more on a fast stock. 10¢ + 1¢ + 2¢ = 13¢."
      },
      {
       "title": "Size = max loss ÷ the stressed number",
       "detail": "$25 ÷ 13¢ = 192 shares, not 250. Real prices, example sizes."
      },
      {
       "title": "Ask: is it premarket?",
       "detail": "No Webull stop until 8:30 AM CT. Can you watch it and exit by hand?"
      },
      {
       "title": "Ask: what if it halts?",
       "detail": "If a 50% gap would break your account, cut size or pass."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "Bid $4.02, ask $4.03. Your buy limit at $4.05 fills at once. What's the likely fill?",
     "opts": [
      "$4.02",
      "$4.03",
      "$4.05"
     ],
     "ans": 1,
     "why": "A marketable limit buys at the best ask available, up to your limit. That was GDHG's quote at 6:37:04 CT this morning."
    },
    {
     "q": "7:00 AM CT. Your Webull stop is $3.92 and the stock prints $3.91. What happens?",
     "opts": [
      "You're sold at $3.92",
      "You're sold at $3.91",
      "Nothing: Webull stops don't trigger premarket"
     ],
     "ans": 2,
     "why": "Webull stops don't trigger from 3:00 to 8:30 AM CT. You have to sell by hand with a limit a few cents under the bid, extended hours on."
    },
    {
     "q": "Stop-limit: stop $4.80, limit $4.75. The bid drops from $4.90 to $4.70 and keeps falling. What can happen?",
     "opts": [
      "It may never fill, and you still own the shares",
      "It fills at $4.80",
      "It fills at $4.70"
     ],
     "ans": 0,
     "why": "A stop-limit protects your price, not your exit. XHG never traded at $4.75 again after 7:03:40 CT and hit $3.06 by 7:06."
    },
    {
     "q": "A stock is halted at $2.74. Your stop is $2.60. It reopens at $0.69. Where does your stop market fill?",
     "opts": [
      "$2.60",
      "Near $0.69",
      "It's cancelled"
     ],
     "ans": 1,
     "why": "A stop can't fill during a halt. It fills at the reopen. That's SXTC on Dec 7."
    },
    {
     "q": "Planned risk is 10¢ a share. The spread is 1¢ and stops slip about 2¢. What's your real risk per share?",
     "opts": [
      "10¢",
      "11¢",
      "13¢"
     ],
     "ans": 2,
     "why": "10¢ planned + 1¢ in + 2¢ out = 13¢. Size from that number, not the 10¢."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L14 (Dept D3): Slippage, latency, and when protective orders fail; stress-testing a plan for adverse fills</h1>\n<p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET. Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited). Real data: GDHG and XHG on <strong>Wed Dec 9 2026</strong> and SXTC on <strong>Mon Dec 7 2026</strong>, Massive SIP 1-minute bars, quotes and trades pulled read-only through the paper bot's feed (nice 19, script piped over ssh stdin, nothing written on the server, keys never printed) → <code>data/l14.json</code> (built by <code>src/data_l14.py</code> from <code>work/l13/raw13.json</code>, <code>work/l14/raw14.json</code>, <code>data/l7.json</code>). <strong>Real prices, example sizes</strong> wherever a share count is not his or the bot's.</p>\n<h2>1. Capability</h2>\n<p>Say where slippage comes from (spread, speed, size, gaps/halts), measure it as planned price vs filled price, name the cases where a protective order fails (Webull premarket, stop-limit skipped, halt gap), and <strong>stress-test a plan</strong>: size from planned risk + realistic slippage in and out, then check the premarket/halt/wide-spread cases.</p>\n<h2>2. Prerequisites and connection</h2>\n<p>L13 / D2 (order lifecycle), L12 / D1 (order types, sessions), L10 / C3 (costs, the spread as a cost), L07 (halts, LULD), L05 (book, queue, tape). Next: L15 / E1 (candles and timeframes, reading a candle without hindsight). Later: H2 (net expectancy), J9 (order handling drills), J13 (post-trade review), O2 (bot supervision).</p>\n<h2>3. Explanation</h2>\n<ul>\n<li><strong>Slippage (I).</strong> Buy: fill − planned price. Sell: planned price − fill. It sits inside the fill price and never prints as a fee. Four sources: <strong>spread</strong> (you cross it), <strong>speed/latency</strong> (the price moves while you or the bot react), <strong>size</strong> (your order takes more than the best price offers), <strong>gaps</strong> (no trades between two prices: fast prints, halts, overnight).</li>\n<li><strong>A stop is a trigger, not a price (V Webull/IBKR docs, L12).</strong> Touched → it becomes a market order (stop) or a limit order (stop-limit). A market sell takes the bid at that moment, whatever it is.</li>\n<li><strong>Webull premarket (V, Webull FAQ 10960, L12).</strong> Webull stops don't trigger in premarket (3:00–8:30 AM CT); only limit orders work in extended hours. Your premarket \"stop\" is you: watch the level and send a limit sell a few cents under the bid with extended hours on.</li>\n<li><strong>Premarket stop alternatives (V).</strong> Interactive Brokers: for a stop-limit (or trailing stop-limit) choose \"Allow this order to be triggered or filled outside of regular trading hours\"; the other choice (\"filled during pre-open\") does not trigger it outside RTH (IBKR FAQ 38460526). DAS Trader Pro (Guardian Trading post; also offered via brokers such as Cobra): the <strong>LimitP</strong> stop type \"is intended for extended hours trading\"; it is \"a limit order type by design … and comes with all its disadvantages\"; \"not every broker supports it\"; Guardian's hotkey example sets the limit 0.5% below the trigger and notes fast stocks and sub-$1 stocks need a different offset. Not an endorsement; costs and account requirements differ from Webull.</li>\n<li><strong>Stop-limit vs stop-market (I).</strong> A stop-limit protects your price, not your exit (it can be skipped). A stop-market protects your exit, not your price (it can fill far below).</li>\n<li><strong>Halts (V L7 data).</strong> No trades during a halt, so a stop can't fill until the reopen; it then fills near the reopen price. Premarket has no LULD bands (L7), so premarket drops don't pause.</li>\n</ul>\n<h2>4. Worked examples on real data (V data; I arithmetic)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Real data (CT)</th>\n<th>Lesson</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Spread at entry</td>\n<td>Paper bot ENTRY 6:37:04 @ <strong>$4.02</strong>; NBBO then <strong>$4.02 × $4.03</strong> (sizes 200 × 700)</td>\n<td>A real buyer pays the ask: 1¢ more. × 9 sh = $0.09; × 3,155 sh (25k5 paper size) = <strong>$31.55</strong></td>\n</tr>\n<tr>\n<td>Spread on a spike</td>\n<td>XHG high <strong>$5.47</strong> at 7:03:30.182; NBBO then <strong>$4.88 × $5.47</strong> (59¢ ≈ 11.4% of the mid). Widest: $4.00 × $5.11 at 7:03:32.664. Median spread 7:01–7:03 26¢ (7.1%), 7:03 minute 20¢ (4.8%), 7:05–7:10 <strong>6¢ (1.6%)</strong></td>\n<td>Measure the spread in %; wait for it to tighten</td>\n</tr>\n<tr>\n<td>Feed latency</td>\n<td>XHG quotes: SIP timestamp − exchange timestamp median <strong>0.19 ms</strong>, p99 0.36 ms; trades median 0.35 ms, p99 273 ms (off-exchange reports)</td>\n<td>The feed is fast; the human (≈1 s+, typical, not measured) is the slow part</td>\n</tr>\n<tr>\n<td>Price motion vs reaction time</td>\n<td>XHG mid-quote, sampled every 0.25 s. 1 s: calm 7:00:15–7:02 median 0¢ / p90 0¢ / max 49¢ (thin, wide quotes); spike 7:03–7:06 median <strong>2.5¢ / p90 13.5¢ / max $1.11</strong>. 3 s spike: median 5.5¢ / p90 <strong>18¢</strong> / max $1.48. 10 s spike: p90 37.5¢ / max $1.60</td>\n<td>A slow exit on a fast tape is expensive; L13's 3-minute exit was cheap only because GDHG went sideways</td>\n</tr>\n<tr>\n<td>Bot latency</td>\n<td>GDHG first print ≤ $3.92 at <strong>6:54:50.390</strong> (exactly $3.92); bot logged the stop exit at 6:55:05 → <strong>14.6 s</strong> (bar-based: 6:54 bar closes 6:55:00). Next stop: touch 7:16:49.852 → log 7:17:05 → 15.1 s</td>\n<td>Bots lag too</td>\n</tr>\n<tr>\n<td>Stop, kind case</td>\n<td>GDHG stop $3.92: bid <strong>$3.92</strong> × $3.93 (200 × 200) at the touch; bid $3.92 at 6:55:05; min print next 90 s $3.91</td>\n<td>Slippage ≈ 0; paper charged itself $3.91 (1¢ harsher than the bid)</td>\n</tr>\n<tr>\n<td>Stop, unkind case</td>\n<td>GDHG stop $4.04 (entry $4.16 at 7:16:05): first $4.04 print 7:16:49.852, NBBO <strong>$4.02 × $4.04</strong>; prints to $4.01 before 7:17:06; paper logged $4.03</td>\n<td>Bid already 2¢ under the stop; paper 1¢ too kind</td>\n</tr>\n<tr>\n<td>Stop on a spike</td>\n<td>XHG stop $5.00 (example): first print ≤ $5.00 after the high = <strong>$4.89</strong> at 7:03:30.226 (44 ms after $5.47), NBBO $4.88 × $5.47 → ≈12¢ through. Largest print-to-print jump: <strong>$5.46 → $4.7604 in 157 ms</strong> at 7:03:31.585. Min print within 1 s of the high $4.89, 5 s $4.28, 30 s <strong>$3.76</strong></td>\n<td>A stop is a trigger, not a price</td>\n</tr>\n<tr>\n<td>Size</td>\n<td>At the $3.92 touch only <strong>200</strong> shares were at the bid. All sellers together printed <strong>6,793</strong> shares at ≤ $3.92 in the next 90 s; a 3,155-share stop ≈ 46% of that. (Depth below the NBBO is not in our quote data)</td>\n<td>Size slippage grows with share count</td>\n</tr>\n<tr>\n<td>Stop-limit skipped</td>\n<td>XHG stop $4.80 / limit $4.75 (example): triggered 7:03:31.301 (print $4.7362, NBBO $4.70 × $5.47). Prints ≥ $4.75 continued until <strong>7:03:40.146</strong> (10,030 sh, all buyers/sellers); after that XHG never traded ≥ $4.75 again through 8:09 CT (7:04 bar high $4.48; later high $4.3499 at 8:05). 7:06 bar low <strong>$3.06</strong></td>\n<td>Maybe filled (queue), maybe not; unfilled = you still own it</td>\n</tr>\n<tr>\n<td>Halt gap</td>\n<td>SXTC Mon Dec 7: halted <strong>12:10:15 CT at $2.74</strong>, reopened <strong>13:15:15 CT at $0.69</strong> (−74.8%, 65 min); close $0.2183, low $0.1701 (L7). Example: 100 sh from $2.74, stop $2.60 → plan −$14; fill near the reopen ≈ $0.69 → <strong>≈ −$205 (≈ 14.6× the plan)</strong>. Stop-limit $2.55 → never fills</td>\n<td>Size is the only protection that works in every case</td>\n</tr>\n<tr>\n<td>His first green trade</td>\n<td>≈ 8:05 CT, <strong>+$5 as he reported</strong> (we did not see his fills). XHG NBBO 8:05:00 <strong>$4.15 × $4.19</strong>; 8:00–8:10 median spread <strong>3¢ (0.74%)</strong>, max 13¢. Example: 20 sh (the size on his XHG ticket earlier) → one full spread (buy at ask + sell at bid) ≈ <strong>$0.60</strong></td>\n<td>Journal planned vs got on every trade</td>\n</tr>\n</tbody>\n</table></div>\n<h2>5. The stress test (the deliverable)</h2>\n<ol>\n<li>Planned risk/share = entry − stop. 2. Add realistic slippage in (half to full spread, more on a spike) and out (a few cents through the stop; more on fast tape). 3. Size = max loss ÷ stressed risk/share. 4. Ask the ugly questions: a 10% spread? Premarket at Webull (stop can't trigger: can you exit by hand)? A halt (could the gap break the account)? If any answer breaks the account, cut size or pass.\nWorked (real prices, example sizes): GDHG 6:37 entry $4.02, stop $3.92 → 10¢; + 1¢ spread in + 2¢ through the stop out = <strong>13¢ (+30%)</strong>. Max loss $25: 10¢ → 250 sh; 13¢ → <strong>192 sh</strong>.</li>\n</ol>\n<h2>6. Our paper bot (read-only; proposals only, no changes made)</h2>\n<ul>\n<li><strong>Model (V, rossbot/engine.py <code>slip</code>, <code>_try_fill</code>, <code>_walk</code>; L12 §7):</strong> entry fill = min(bar high, limit, base + max(1¢, slippage_pct)); stop exit = max(bar low, stop − max(1¢, stop_slippage_pct (0.3%))); gap below the stop → max(bar low, gap open − slippage) (\"stop_gap\"). Works on 1-minute bars (decision ≈ bar close + ~5 s).</li>\n<li><strong>vs today's real quotes (V/I):</strong> 6:37 entry $4.02 vs ask $4.03 → 1¢ too kind · 6:54 stop $3.91 vs bid $3.92 → 1¢ too harsh · 7:16 stop $4.03 vs bid at the touch $4.02 → 1¢ too kind. Not modeled: Webull premarket stops that can't trigger; the ~15 s bar delay.</li>\n<li><strong>Proposals (need the owner's yes):</strong> <strong>P7</strong> fill paper stops at the real SIP bid at the first touch (walk the size against displayed size / prints). <strong>P8</strong> add a reaction delay (decision → fill) using tick data. <strong>P9</strong> premarket: treat a stop as a manual limit sell after a delay (Webull doesn't trigger stops before 8:30 CT). <strong>P10</strong> re-report every paper trade with 2× slippage alongside the normal result. (Adds to L12 P1–P3, L13 P4–P6, L10 cost proposals.) Real Webull orders stay off (ENABLED = False).</li>\n</ul>\n<h2>7. Ross evidence (S, unaudited)</h2>\n<p>His recaps (L12 §8, L13 §9) describe exits by hotkey at bid − a few cents and losses that run past the planned stop on fast names and halts. Nothing in our sources gives his measured slippage; treat any \"it always fills at my stop\" claim as unverified.</p>\n<h2>8. Counterexample / limits</h2>\n<p>On liquid large caps in regular hours a small stop usually fills within a cent. One morning on three tickers is a sample, not a law. Human reaction time is a typical figure, not measured on him. Our quote data is NBBO only (no depth), so size slippage below the bid is estimated from prints. The \"never ≥ $4.75 again\" check runs through 8:09 CT (data pulled at 8:10 CT).</p>\n<h2>9. Common mistakes and detection</h2>\n<p>Sizing from the planned stop only (detect: losses regularly &gt; 1R) · trusting a Webull stop premarket (detect: a stop line on the chart before 8:30 CT) · stop-limit with no room on a fast stock (detect: limit within a few cents of the trigger on a 5%+ spread) · trading when the spread is a big slice of the risk (detect: spread ≥ 20% of entry − stop) · big size into a halt (detect: size where a 50% gap is more than your daily max loss).</p>\n<h2>10. Guided practice (answers in key)</h2>\n<p>G1. Entry $3.96, stop $3.85, spread 2¢, expect 3¢ through the stop. Max loss $30. Stressed risk and shares? G2. 7:10 AM CT on Webull, long 50 sh, your level is $4.00, bid $4.01 × ask $4.03 and falling. Write your exit steps. G3. A stock you hold is halted at $6.00; your plan risk is $0.20 × 100 sh. It could reopen 30% lower. What is the loss, and how many times the plan?</p>\n<h2>Independent practice</h2>\n<p>For your next 5 paper trades, journal planned entry, actual entry, planned stop, actual exit, and the spread at entry (bid × ask screenshot). Compute your average slippage in and out; then redo one sizing with that number.</p>\n<h2>11. Assessment</h2>\n<p>Video quiz Q1–Q5 + drill (key in <code>docs/L14_quiz_answer_key.md</code>). Pass mark 5/5 with reasons.</p>\n<h2>12. Remediation</h2>\n<p>Missed Q1 → §3 slippage + L02 marketable limits. Missed Q2 → §3 Webull premarket. Missed Q3 → §4 \"Stop-limit skipped\". Missed Q4 → §4 \"Halt gap\". Missed Q5/drill → §5 stress test on three made-up plans.</p>\n<h2>Reference sheet</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Failure</th>\n<th>What happens</th>\n<th>Defense</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Wide spread</td>\n<td>you pay the ask / sell the bid</td>\n<td>measure in %; wait for it to tighten; marketable limits</td>\n</tr>\n<tr>\n<td>Fast tape</td>\n<td>price moves while you react</td>\n<td>smaller size; pre-set orders; exits planned at entry</td>\n</tr>\n<tr>\n<td>Stop-market gap</td>\n<td>fills far through the stop</td>\n<td>size from stressed risk</td>\n</tr>\n<tr>\n<td>Stop-limit skipped</td>\n<td>no fill, still holding</td>\n<td>give the limit room; watch it; manual exit</td>\n</tr>\n<tr>\n<td>Webull premarket</td>\n<td>stops don't trigger</td>\n<td>you are the stop: limit sell under the bid, ext hours on</td>\n</tr>\n<tr>\n<td>Halt</td>\n<td>no fills until the reopen</td>\n<td>size so a big gap can't break the account</td>\n</tr>\n</tbody>\n</table></div>\n<p>Rule: <strong>size = max loss ÷ (planned risk + slippage in + slippage out)</strong>.</p>\n<h2>Sources (accessed Wed Dec 9 2026)</h2>\n<ul>\n<li>Interactive Brokers FAQ \"When will my Stop Limit order work if I select Allow Pre-Open?\" — https://www.interactivebrokers.com/support/faq/content/will-stop-limit-order-work-38460526 (V)</li>\n<li>Guardian Trading \"DAS Trader Pro Stop loss orders\" (LimitP) — https://www.guardiantrading.com/das-trader-pro-stop-loss-orders/ (V)</li>\n<li>Webull FAQ 10960 (sessions, extended hours; stops in premarket per L12) — https://www.webull.com/help/faq/10960 (V)</li>\n<li>Massive SIP bars, quotes and trades for GDHG and XHG (Dec 9 2026) and SXTC (Dec 7 2026, via L7) through the paper bot feed (V)</li>\n<li>~/ross-bot/rossbot/engine.py (slippage lines), logs/2026-12-09.log (read-only) (V)</li>\n</ul>",
   "keyHtml": "<h1>Lesson L14 · Quiz and practice answer key (slippage, latency, when protective orders fail)</h1>\n<p><strong>Drill (real prices, example sizes):</strong> XHG entry $5.00, stop $4.80, max loss $20, expected total slippage 5¢. <strong>B — 80 shares</strong>: 20¢ + 5¢ = 25¢; $20 ÷ $0.25 = 80. A (100) forgets the slippage; C (133) subtracts it ($20 ÷ 15¢).</p>\n<ul>\n<li>Q1 <strong>B</strong> — $4.03. A marketable buy limit fills at the best ask available, up to the limit (GDHG 6:37:04 NBBO $4.02 × $4.03).</li>\n<li>Q2 <strong>C</strong> — Nothing: Webull stops don't trigger premarket (3:00–8:30 AM CT). Sell by hand with a limit under the bid, extended hours on.</li>\n<li>Q3 <strong>A</strong> — It may never fill and you still own the shares (XHG 7:03: after 7:03:40 no prints ≥ $4.75; low $3.06 at 7:06).</li>\n<li>Q4 <strong>B</strong> — Near $0.69: a stop can't fill during a halt; it fills at the reopen (SXTC Dec 7).</li>\n<li>Q5 <strong>C</strong> — 13¢: 10¢ planned + 1¢ in + 2¢ out.</li>\n</ul>\n<p><strong>Guided practice.</strong> G1: 11¢ + 2¢ + 3¢ = 16¢; $30 ÷ $0.16 = 187 sh (round down). G2: it's premarket, so no stop will trigger: Orders tab → cancel any working sells on the symbol → TP/SL off → SELL LMT 50 at about $3.97–$3.99 (a few cents under the bid), extended hours ON → confirm FILLED, position 0. G3: 30% of $6.00 = $1.80 × 100 = $180 vs a $20 plan = 9× the plan. Rubric: correct number + the failure mode named + the defense (size, limit room, manual exit).</p>"
  },
  {
   "n": 15,
   "status": "soon",
   "title": "Candles and Timeframes",
   "short": "Candles and Timeframes",
   "unitCode": "E1",
   "unit": "Charts & data",
   "duration": "",
   "video": "",
   "poster": "",
   "thumb": "",
   "seconds": 0,
   "chapters": [],
   "videoAbout": "",
   "learn": [],
   "takeaways": [],
   "extras": [],
   "quiz": [],
   "notesHtml": "",
   "keyHtml": ""
  },
  {
   "n": 16,
   "status": "ready",
   "title": "The Strategy, Part 1: Philosophy, Daily Routine & the Setups",
   "short": "The Strategy 1: Philosophy, Routine & Setups",
   "unitCode": "J1",
   "unit": "The Strategy",
   "duration": "10:31",
   "video": "videos/lesson16.mp4",
   "poster": "assets/img/lesson16_poster.jpg",
   "thumb": "assets/img/lesson16_thumb.jpg",
   "seconds": 630.8,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 69.4,
     "label": "PART 1",
     "title": "The philosophy"
    },
    {
     "t": 200.1,
     "label": "PART 2",
     "title": "The daily routine, Central time"
    },
    {
     "t": 258.3,
     "label": "PART 3",
     "title": "The setups"
    },
    {
     "t": 334.1,
     "label": "CHART",
     "title": "VWAP Reclaim + First Pullback · XHG 8:30–9:15 CT"
    },
    {
     "t": 380.8,
     "label": "CHART",
     "title": "Micro Pullbacks & Whole-Dollar Breaks · XHG 11:28–11:52 CT"
    },
    {
     "t": 414.1,
     "label": "CHART",
     "title": "Flat Top / ABCD · XHG 11:06–11:20 CT"
    },
    {
     "t": 448.1,
     "label": "CHART",
     "title": "Halt Resumption · XHG 11:46–12:22 CT"
    },
    {
     "t": 485.4,
     "label": "RECAP",
     "title": "Recap"
    },
    {
     "t": 514.7,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "The whole small-cap momentum strategy from the top: the philosophy, supply vs demand, a trading day in Central time, and all eight setups as one idea, with real XHG charts from Dec 9 2026.",
   "learn": [
    "Why low-float stocks on news can move 100%+ in an hour: supply vs demand.",
    "A full trading day in Central time, from the night before to the journal.",
    "The eight setups (micro pullback, bull flag, flat top, first pullback, ABCD, VWAP reclaim, round-number breaks, halt resumption) as one idea."
   ],
   "takeaways": [
    "Hunt volatility, manage risk: every trade starts with a planned loss accepted before the buy.",
    "Trade the leader, and only A-quality setups; some days that means no trade.",
    "Every setup is a surge on volume, a pause that holds, then the first sign of resumption.",
    "First pullback: ≤ 50% retrace on lighter volume, above VWAP and the 9 EMA; buy the first new-high candle, stop at the pullback low.",
    "Ross's clock is Eastern: subtract one hour. Sit down ~6:00 AM CT; the bell is 8:30; he's often done by ~9:00.",
    "Never buy a spike or a halt reopen print; wait for the first pullback that holds."
   ],
   "extras": [
    {
     "heading": "First-pullback checklist",
     "text": "Run it before every entry.",
     "steps": [
      {
       "title": "Is there a real surge?",
       "detail": "1–3 big green candles on heavy volume, from a stock that passes the pillars (L19)."
      },
      {
       "title": "Is the pullback shallow?",
       "detail": "Gives back no more than about half of the surge."
      },
      {
       "title": "Is the pullback quiet?",
       "detail": "Red candles on lighter volume than the green ones. Heavy red = real sellers."
      },
      {
       "title": "Is it above VWAP and the 9 EMA?",
       "detail": "Below VWAP: not interested."
      },
      {
       "title": "No big topping tail at the high?",
       "detail": "A long upper wick means sellers already won there."
      },
      {
       "title": "Write the three numbers",
       "detail": "Trigger (1¢ over the prior candle's high), stop (pullback low), target (high of day). Need ≥ 2 : 1."
      }
     ]
    },
    {
     "heading": "Your trading day in Central time",
     "text": "",
     "steps": [
      {
       "title": "Night before",
       "detail": "Review the journal; note continuation names."
      },
      {
       "title": "~6:00 AM",
       "detail": "Gap scanner: up 10%+, big relative volume, fresh news. Short list."
      },
      {
       "title": "6:00–8:30 AM",
       "detail": "Premarket: the leader only, limit orders, extended hours on. Stops don't trigger premarket on Webull."
      },
      {
       "title": "8:30 AM",
       "detail": "The bell: fastest, riskiest minutes; most halts."
      },
      {
       "title": "~9:00 AM",
       "detail": "Window closing: stop unless an A setup is in front of you."
      },
      {
       "title": "After the close",
       "detail": "Journal every trade, paper or real."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "Ross says 9:30 AM Eastern. What time is that in Central?",
     "opts": [
      "9:30 AM CT",
      "8:30 AM CT",
      "10:30 AM CT"
     ],
     "ans": 1,
     "why": "Subtract one hour: the opening bell is 8:30 AM CT."
    },
    {
     "q": "Which criterion describes SUPPLY, not demand?",
     "opts": [
      "Relative volume",
      "Fresh news",
      "The float"
     ],
     "ans": 2,
     "why": "The float is the shares available to trade. News, % gain, relative volume and price describe demand."
    },
    {
     "q": "Surge $4.00 → $5.00, pullback to $4.20. Valid first pullback?",
     "opts": [
      "Yes, any pullback works",
      "Yes, if volume is light",
      "No, it gave back 80%"
     ],
     "ans": 2,
     "why": "The limit is about half the surge ($4.50 here)."
    },
    {
     "q": "What is the entry trigger on a first pullback?",
     "opts": [
      "The first candle to make a new high",
      "The first red candle",
      "The pullback's close"
     ],
     "ans": 0,
     "why": "Buy a cent over the prior candle's high; stop at the pullback low."
    },
    {
     "q": "The pullback's red candles have twice the volume of the surge. That tells you…",
     "opts": [
      "Buyers are loading up",
      "Real sellers are in control: a warning",
      "Nothing"
     ],
     "ans": 1,
     "why": "You want light volume on the pullback."
    },
    {
     "q": "XHG 9:06 CT: entry $3.98, stop $3.87, high of day $4.38. Reward : risk?",
     "opts": [
      "About 1 : 1",
      "About 2 : 1",
      "About 3.6 : 1"
     ],
     "ans": 2,
     "why": "40¢ of room ÷ 11¢ of risk ≈ 3.6."
    },
    {
     "q": "What do all eight setups have in common?",
     "opts": [
      "They only work after 10 AM",
      "Surge → a pause that holds → first sign of resumption",
      "They need a halt"
     ],
     "ans": 1,
     "why": "One idea, many shapes."
    },
    {
     "q": "A stock just reopened from a halt and spiked 50¢. The setup is…",
     "opts": [
      "Buy the reopen print",
      "Short it right away",
      "Wait for the first pullback that holds"
     ],
     "ans": 2,
     "why": "On Dec 9, most XHG reopens were sold within minutes."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L16 (Unit J1): The Strategy, Part 1 — philosophy, the daily routine, every setup</h1>\n<p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET. Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Real data: XHG, CODX, GDHG and TROO on <strong>Wed Dec 9 2026</strong>, Massive SIP 1-minute bars and reference data pulled read-only (nothing written on the server, keys never printed). Halts are <strong>inferred from gaps in the 1-minute bars</strong> (I), not from an official halt feed. <strong>Real prices, example sizes</strong>: no one is claimed to have taken these trades. Not affiliated with or endorsed by Ross Cameron.</p>\n<h2>1. Capability</h2>\n<p>After this lesson you can explain, in your own words, <strong>why</strong> this small-cap momentum strategy works when it works (supply vs demand), lay out a trading day in <strong>Central time</strong>, and recognize the eight setups as <strong>one idea</strong>: a strong move up on volume → a pause that holds → the first sign the move is resuming.</p>\n<h2>2. Where this fits</h2>\n<p>This is the first of three strategy lessons (L16 philosophy/routine/setups → L17 entries, exits, sizing, stop rules → L18 real-chart casebook, mistakes, cheat sheet, teach-it-back), followed by two stock-selection lessons (L19–L20). It leans on L01 (the three numbers of every trade), L05 (book, queue, tape), L07 (halts and LULD), L08–L09 (account rules) and L12–L14 (orders, slippage). L15 (candles and timeframes) is still being produced; if a chart term is new, look it up in the glossary.</p>\n<h2>3. The philosophy (S, restated)</h2>\n<ul>\n<li><strong>A hunter of volatility and a manager of risk.</strong> No movement, no profit, so he goes where the movement is: small-cap stocks that are up big <em>today</em>, on news, on unusually high volume. Movement cuts both ways, so every trade starts with a planned loss accepted <strong>before</strong> the buy. (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">5-step class</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oKlhUSSHe2Q\">2026 training</a>)</li>\n<li><strong>Trade the leader.</strong> The biggest gainer gets the most attention, and attention is what moves these stocks. (S)</li>\n<li><strong>Quality over quantity.</strong> One or two good setups a day; some days none. \"No trade\" is a position. (S)</li>\n<li><strong>One pattern first.</strong> Learn a single setup (the first pullback) until it's boring before adding more. (S)</li>\n<li><strong>Prove it in a simulator.</strong> He tells beginners to trade a simulator until they are consistently profitable there. (S; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s\">full training, ch. 1–10</a>)</li>\n</ul>\n<h3>Why small caps explode: supply vs demand (S + I)</h3>\n<p>Four of his five stock-selection criteria describe <strong>demand</strong> (news, % gain, relative volume, an attractive price) and one describes <strong>supply</strong> (the float, i.e. shares available to trade) (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=Zdr4n8RSOmQ\">Picking Stocks was HARD Until I Learned This 5 Step Trick</a>). Our arithmetic (I): if the same wave of buyers hits a stock with 10× the float, expect very roughly a tenth of the move. A low float plus a wave of buyers means sellers run out; short sellers forced to buy back add fuel (a <strong>short squeeze</strong>).</p>\n<h3>The two feedback loops (S, restated)</h3>\n<ul>\n<li><strong>Good loop:</strong> accuracy (only A-quality stocks and patterns) → fewer big losers → better profit-to-loss ratio → consistency (green days and weeks) → confidence → only then size up, slowly.</li>\n<li><strong>Bad loop:</strong> loss → frustration → stubbornness → holding losers → sizing up to \"win it back\" → bigger losses.</li>\n</ul>\n<h2>4. The daily routine (Central time)</h2>\n<p>Ross speaks Eastern time. <strong>Subtract one hour.</strong></p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>CT</th>\n<th>What happens</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Night before</td>\n<td>Review the journal; note possible continuation names.</td>\n</tr>\n<tr>\n<td>3:00 AM</td>\n<td>Premarket opens. You don't need to be up.</td>\n</tr>\n<tr>\n<td>~6:00 AM</td>\n<td>Sit down. Open the gap scanner: who is up 10%+ on big volume with fresh news? Build a short watchlist.</td>\n</tr>\n<tr>\n<td>6:00–8:30</td>\n<td>Premarket trading on the leader only. Limit orders, extended hours on. Webull stops don't trigger premarket (L14).</td>\n</tr>\n<tr>\n<td>8:30</td>\n<td>The bell: the fastest, riskiest minutes; halts are most likely here.</td>\n</tr>\n<tr>\n<td>~9:00</td>\n<td>His results are worse after about 10 AM ET (9 AM CT), so that's often his hard stop (S; his window has drifted over the years, see L20).</td>\n</tr>\n<tr>\n<td>After the close</td>\n<td>Journal every trade: setup, entry, stop, exit, mistakes.</td>\n</tr>\n</tbody>\n</table></div>\n<h2>5. The setups — one idea behind all of them</h2>\n<p><strong>Surge on volume → a pause that holds → the first sign of resumption. Buy there; stop just under the pause.</strong></p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Setup</th>\n<th>What it looks like</th>\n<th>Entry trigger</th>\n<th>Stop</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>First pullback</strong> (his core setup)</td>\n<td>1–3 big green candles on heavy volume, then 1–3 red candles on <strong>lighter</strong> volume giving back ≤ ~50%</td>\n<td>First candle to make a new high (1¢ over the prior candle's high)</td>\n<td>Pullback low</td>\n</tr>\n<tr>\n<td><strong>Bull flag</strong></td>\n<td>Same shape: pole (surge) + flag (orderly pullback)</td>\n<td>Break of the flag's high</td>\n<td>Flag low</td>\n</tr>\n<tr>\n<td><strong>Micro pullback</strong></td>\n<td>Same idea, faster: a dip of a few seconds, read on a 10-second chart (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=6P25hNn_H00\">The Micro Pullback Trading Strategy (Small Account Challenge)</a>)</td>\n<td>First uptick after the dip</td>\n<td>Dip low</td>\n</tr>\n<tr>\n<td><strong>Flat-top breakout</strong></td>\n<td>The same high tested again and again (a seller sits there)</td>\n<td>Through the flat high</td>\n<td>Under the flat range</td>\n</tr>\n<tr>\n<td><strong>ABCD</strong></td>\n<td>A = high, B = pullback, C = lower high, D = higher low</td>\n<td>Break of C</td>\n<td>Under D</td>\n</tr>\n<tr>\n<td><strong>VWAP reclaim</strong></td>\n<td>Lost VWAP, then reclaims it; first pullback holds VWAP</td>\n<td>New high after the pullback holds VWAP</td>\n<td>Just under VWAP</td>\n</tr>\n<tr>\n<td><strong>Whole / half-dollar break</strong></td>\n<td>Orders pile up at $X.00 and $X.50; break and hold</td>\n<td>The break that holds</td>\n<td>~10¢ back under the level</td>\n</tr>\n<tr>\n<td><strong>Halt resumption</strong></td>\n<td>A halt up (LULD pause), then a reopen</td>\n<td>The first pullback that <strong>holds</strong> after the reopen, never the reopen print itself</td>\n<td>That pullback's low</td>\n</tr>\n</tbody>\n</table></div>\n<p>First-pullback quality checks (S, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">5-step class</a>): retrace ≤ 50%; more volume on the green surge than on the red pullback; price above VWAP and the 9 EMA; no big topping tail at the high. Target: a retest of the high of day.</p>\n<h2>6. Worked examples on real data (V data; I arithmetic)</h2>\n<p><strong>XHG, Wed Dec 9 2026</strong> (prev close $3.21):</p>\n<ol>\n<li><strong>VWAP reclaim + first pullback, 8:30–9:15.</strong> At the bell it popped to $4.38, then lost VWAP and slid to $3.26. At 9:01 it reclaimed VWAP; a three-candle pullback held $3.87, right on VWAP. At 9:06 the first candle to make a new high crossed $3.98. Entry $3.98, stop $3.87 = 11¢ risk vs ~40¢ to the $4.38 high (≈ 3.6 : 1). It hit $4.42, paused (inferred halt), reopened $4.57. Note: 9:06 CT is just past his usual ~9:00 CT cutoff.</li>\n<li><strong>Flat top / ABCD, 11:06–11:20.</strong> Repeated tests of $6.00–6.13 for ~8 minutes (A 11:08 $6.13 · B 11:11 $5.62 · C 11:12 $6.00 · D 11:13 $5.70). Break at 11:16, high $6.55 at 11:17.</li>\n<li><strong>Whole-dollar breaks, 11:28–11:52.</strong> Based near $6, broke $7 and paused (11:36), dipped, pushed through $8 by 11:44.</li>\n<li><strong>Halt resumption, 11:46–12:22.</strong> Halted up at $8.54 (11:51, ~10 minutes), reopened $9.05, spiked $9.75, and was $8.23 by 12:06. The reopen print was a coin toss.</li>\n</ol>\n<p>Day stats (V): open $4.05, high $10.59 at 14:35 CT (+230%), close $7.92 (+147%), volume ~43.5M (~29× its normal), 9 inferred halts/pauses (9:09, 11:03, 11:36, 11:52, 12:22 down, 12:39, 12:59, 14:26, 14:36). Most of the big move came 11:00–13:00 CT, <strong>outside</strong> his usual window.</p>\n<h2>7. Limits and honesty</h2>\n<ul>\n<li>Everything labeled S is Ross's own teaching or self-report: unaudited. We restate it in our own words; nothing here is copied from his materials.</li>\n<li>Most day traders lose money. A strategy description is not an edge until <strong>your</strong> journal shows one on paper.</li>\n<li>The best-looking chart of the day (XHG) had no float data and no news in our feed, and it's a foreign ADS with two past reverse splits: see L20.</li>\n</ul>\n<h2>8. Common mistakes</h2>\n<p>Buying the first spike (no pullback = no logical stop) · calling an 80% retrace a \"pullback\" · ignoring heavy red volume · buying the halt reopen print · trading names below VWAP · treating eight setups as eight different strategies instead of one idea.</p>\n<h2>9. Practice (answers in the key)</h2>\n<ol>\n<li>Ross says \"7:45 Eastern.\" Write it in CT.</li>\n<li>Surge $3.00 → $3.60, pullback to $3.35. Valid first pullback? Where's the 50% line?</li>\n<li>On XHG 9:01–9:06, name the trigger, the stop, and the first target, and compute reward : risk.</li>\n<li>Draw an ABCD and label where you buy and where you're wrong.</li>\n<li>In one sentence, explain to a friend why a 5M-float stock can move more than a 50M-float stock on the same news.</li>\n</ol>\n<h2>Sources</h2>\n<ul>\n<li>Ross Cameron (YouTube, accessed Dec 9 2026): <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">Growing a $2k Account to $65,662.04 in 30 Days (My Day Trading Strategy)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=6P25hNn_H00\">The Micro Pullback Trading Strategy (Small Account Challenge)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=Zdr4n8RSOmQ\">Picking Stocks was HARD Until I Learned This 5 Step Trick</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oKlhUSSHe2Q\">How To Start Day Trading in 2026 (full training)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s\">The Ultimate Day Trading Guide (Full Training Chapters 1 - 10)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=spaw93SAySQ\">How I Turned $2,000 into $105,951.28 in 46 Days (Day Trading Strategy)</a>.</li>\n<li>Market data: Massive SIP 1-minute bars and reference data (read-only).</li>\n</ul>",
   "keyHtml": "<h1>Lesson L16 · Quiz and practice answer key (The Strategy, Part 1)</h1>\n<ul>\n<li>Practice 1: 6:45 AM CT.</li>\n<li>Practice 2: Surge = 60¢; 50% line = $3.30. $3.35 gave back 25¢ (~42%): valid on depth, if the red candles are on lighter volume and it holds VWAP/9 EMA.</li>\n<li>Practice 3: Trigger $3.98 (first new-high candle at 9:06), stop $3.87 (pullback low), first target $4.38 (HOD). 40¢ ÷ 11¢ ≈ 3.6 : 1.</li>\n<li>Practice 4: Buy the break of C; stop under D.</li>\n<li>Practice 5: The same buyers chase 10× fewer available shares, so sellers run out sooner and price has to rise further to find them.</li>\n</ul>\n<p><strong>Video quiz:</strong> Q1 B (8:30 CT) · Q2 C (80% retrace) · Q3 A (first new-high candle) · Q4 B (real sellers: warning) · Q5 C (first pullback that holds).</p>\n<p><strong>Lesson quiz:</strong> see the explanations shown after each answer.</p>"
  },
  {
   "n": 17,
   "status": "ready",
   "title": "The Strategy, Part 2: Entries, Exits, Sizing & the Rules to Stop",
   "short": "The Strategy 2: Entries, Exits & Rules",
   "unitCode": "J2",
   "unit": "The Strategy",
   "duration": "9:31",
   "video": "videos/lesson17.mp4",
   "poster": "assets/img/lesson17_poster.jpg",
   "thumb": "assets/img/lesson17_thumb.jpg",
   "seconds": 570.6,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 43.6,
     "label": "PART 1",
     "title": "Exact entry triggers"
    },
    {
     "t": 126.7,
     "label": "PART 2",
     "title": "Stops"
    },
    {
     "t": 163.8,
     "label": "PART 3",
     "title": "Taking profit and exit signals"
    },
    {
     "t": 232.9,
     "label": "PART 4",
     "title": "When to stop for the day"
    },
    {
     "t": 299.1,
     "label": "PART 5",
     "title": "Position sizing"
    },
    {
     "t": 345.4,
     "label": "PART 6",
     "title": "Growing a small account"
    },
    {
     "t": 396.1,
     "label": "PART 7",
     "title": "Tape and Level 2"
    },
    {
     "t": 436,
     "label": "RECAP",
     "title": "Recap"
    },
    {
     "t": 460.8,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "Exact entry triggers and stops for every setup, why 2 : 1 matters, scaling out and the six exit signals, adding on strength, the stop-for-the-day rules, the ¼-size icebreaker, small accounts (cash, margin, the PDT change) and tape & Level 2 basics.",
   "learn": [
    "The trigger, stop and first target for each of the eight setups, and why you need 2 : 1 room.",
    "How to take profit (scale out) and the six exit signals; why you add on strength and never average down.",
    "The stop-for-the-day rules, the ¼-size icebreaker, and how to grow a small account in cash or margin."
   ],
   "takeaways": [
    "Write trigger, stop and target before you buy; skip anything under 2 : 1.",
    "The stop goes where the setup is wrong; shares = risk ÷ (entry − stop), rounded down.",
    "Sell about half into strength, stop to break-even on the rest, exit on a signal; no new entries once the MACD turns negative.",
    "Add only on strength, with the stop raised; never average down or lower a stop.",
    "Stop for the day at max loss, after giving back half, or after 3 strikes, and don't come back.",
    "Start each day at about ¼ size; size up only from a cushion of profit."
   ],
   "extras": [
    {
     "heading": "The stop-for-the-day card",
     "text": "Write your numbers before 6:00 AM CT.",
     "steps": [
      {
       "title": "Max loss: $____",
       "detail": "A dollar amount you can lose without it changing how you trade."
      },
      {
       "title": "Icebreaker risk: $____ (≈ ¼ of max loss)",
       "detail": "First trade of the day, every day."
      },
      {
       "title": "Give back half",
       "detail": "Up $X, now up less than $X ÷ 2 → done."
      },
      {
       "title": "3 strikes",
       "detail": "Three losers in a row → done."
      },
      {
       "title": "Window: ends ____ CT",
       "detail": "His is about 9:00 AM CT. Yours comes from your journal."
      },
      {
       "title": "Don't come back",
       "detail": "Close the platform once a rule hits."
      }
     ]
    },
    {
     "heading": "Entry ticket (fill in before every paper trade)",
     "text": "",
     "steps": [
      {
       "title": "Setup",
       "detail": "Which of the eight? Is the stock the leader?"
      },
      {
       "title": "Trigger",
       "detail": "Exact price, e.g. 1¢ over the prior candle's high."
      },
      {
       "title": "Stop",
       "detail": "Where the setup is wrong."
      },
      {
       "title": "Target",
       "detail": "High of day / next round number. Room ≥ 2 × risk?"
      },
      {
       "title": "Shares",
       "detail": "Risk budget ÷ (trigger − stop), rounded down."
      },
      {
       "title": "Exit plan",
       "detail": "Half at target, stop to break-even, out on a signal."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "Entry $4.00, stop $3.90, risk budget $15. How many shares?",
     "opts": [
      "15",
      "150",
      "375"
     ],
     "ans": 1,
     "why": "$15 ÷ $0.10 = 150 shares. Round down."
    },
    {
     "q": "Risk $1 to make $2. What win rate breaks even (before costs)?",
     "opts": [
      "33%",
      "50%",
      "67%"
     ],
     "ans": 0,
     "why": "Risk ÷ (risk + reward) = 1 ÷ 3."
    },
    {
     "q": "Your stop is 10¢ away and the high of day is 8¢ above your trigger. You…",
     "opts": [
      "Buy, it's close",
      "Pass: under 2 : 1",
      "Buy double size"
     ],
     "ans": 1,
     "why": "You need at least 20¢ of room."
    },
    {
     "q": "Down 15¢ on a trade, still above your stop. The rule says…",
     "opts": [
      "Buy more, it's cheaper",
      "Move the stop lower",
      "Hold the plan or exit; never add"
     ],
     "ans": 2,
     "why": "Add on strength, never average down."
    },
    {
     "q": "You were up $80 today; now you're up $40. You…",
     "opts": [
      "Stop for the day",
      "Size up to win it back",
      "Take one more trade"
     ],
     "ans": 0,
     "why": "Give back half = done."
    },
    {
     "q": "Daily max loss $40. About how much should the first trade risk?",
     "opts": [
      "$40",
      "About $10",
      "Nothing"
     ],
     "ans": 1,
     "why": "The icebreaker is about a quarter of the max loss."
    },
    {
     "q": "Lots of green prints, price stuck at $5.00, the $5.00 ask keeps refilling. That's…",
     "opts": [
      "A buy signal",
      "A halt",
      "A hidden seller"
     ],
     "ans": 2,
     "why": "Buying without progress means someone large is selling."
    },
    {
     "q": "On Webull at 7:15 AM CT, your stop order…",
     "opts": [
      "Triggers normally",
      "Doesn't trigger premarket; watch it and sell with a limit",
      "Becomes a market order at the open"
     ],
     "ans": 1,
     "why": "Webull stops don't trigger in premarket (L14)."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L17 (Unit J2): The Strategy, Part 2 — entries, stops, exits, sizing, and the rules to stop</h1>\n<p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET. Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Real data: XHG, CODX, GDHG and TROO on <strong>Wed Dec 9 2026</strong>, Massive SIP 1-minute bars and reference data pulled read-only (nothing written on the server, keys never printed). Halts are <strong>inferred from gaps in the 1-minute bars</strong> (I), not from an official halt feed. <strong>Real prices, example sizes</strong>: no one is claimed to have taken these trades. Not affiliated with or endorsed by Ross Cameron.</p>\n<h2>1. Capability</h2>\n<p>For any setup from L16 you can write the <strong>three numbers</strong> (trigger, stop, target) before you buy, check for at least 2 : 1 room, size the trade from the stop, manage it (scale out, add only on strength), and apply the <strong>stop-for-the-day rules</strong> without debate.</p>\n<h2>2. Where this fits</h2>\n<p>Builds on L16 (setups), L01 (three numbers, sizing from risk), L08–L09 (cash vs margin, settlement, PDT), L12–L14 (order types, Webull premarket stops, slippage) and L05/L07 (Level 2, tape, halts). Next: L18 puts it all on real charts.</p>\n<h2>3. Entry triggers, stops and first targets</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Setup</th>\n<th>Trigger (buy)</th>\n<th>Stop</th>\n<th>First target</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>First pullback / bull flag</td>\n<td>1¢ over the prior candle's high</td>\n<td>Pullback low</td>\n<td>High of day</td>\n</tr>\n<tr>\n<td>Micro pullback</td>\n<td>First uptick after a 10–30 s dip</td>\n<td>Dip low</td>\n<td>Next 50¢ / $1</td>\n</tr>\n<tr>\n<td>Flat-top breakout</td>\n<td>Through the flat high (he often buys a few cents early when buyers stack up — S)</td>\n<td>Under the flat range</td>\n<td>Next round number</td>\n</tr>\n<tr>\n<td>ABCD</td>\n<td>Break of point C</td>\n<td>Under point D</td>\n<td>Point A / the high</td>\n</tr>\n<tr>\n<td>VWAP reclaim</td>\n<td>First pullback that holds VWAP, then a new high</td>\n<td>Just under VWAP</td>\n<td>High of day</td>\n</tr>\n<tr>\n<td>Whole/half-dollar break</td>\n<td>Break of $X.00 / $X.50 that holds</td>\n<td>~10¢ back under the level</td>\n<td>Next 50¢</td>\n</tr>\n<tr>\n<td>Halt resumption</td>\n<td>First pullback that holds after the reopen</td>\n<td>That pullback's low</td>\n<td>Reopen high</td>\n</tr>\n</tbody>\n</table></div>\n<h3>Why 2 : 1 (I, arithmetic)</h3>\n<p>Break-even win rate = risk ÷ (risk + reward), before costs and slippage (L10, L14).</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Risk</th>\n<th>Reward</th>\n<th>Ratio</th>\n<th>Break-even win rate</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>$1</td>\n<td>$2</td>\n<td>2 : 1</td>\n<td>33%</td>\n</tr>\n<tr>\n<td>$1</td>\n<td>$1</td>\n<td>1 : 1</td>\n<td>50%</td>\n</tr>\n<tr>\n<td>$2</td>\n<td>$1</td>\n<td>1 : 2</td>\n<td>67%</td>\n</tr>\n</tbody>\n</table></div>\n<p>He wants at least 2 : 1 before buying (S, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">5-step class</a>). Stop 10¢ away → need ≥ 20¢ of room to the target. High of day only 8¢ away → no trade.</p>\n<h2>4. Stops</h2>\n<ul>\n<li>The stop goes where the setup is <strong>proven wrong</strong> (the pullback low, or back under the level), not where the loss \"feels OK\".</li>\n<li>Then size <strong>from</strong> the stop: shares = risk budget ÷ (entry − stop), rounded down. If the logical stop is 50¢ away, you're late: wait for the next setup.</li>\n<li>Webull stop orders don't trigger premarket (L14): before 8:30 AM CT your stop is you, with a limit sell. A halt can jump over any stop (L07).</li>\n</ul>\n<h2>5. Taking profit and the six exit signals (S, restated)</h2>\n<p>Scale out: sell about <strong>half into strength</strong> (at the target, or just under a round number), move the stop on the rest to break-even, and hold that until an exit signal. His six exit indicators (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">5-step class</a>): (1) a big seller sitting on Level 2; (2) a hidden seller — lots of buying but price won't rise; (3) a burst of red on the tape; (4) a jackknife — a pop that reverses hard into a topping tail; (5) buying slowing on the time &amp; sales; (6) a topping tail or the first red candle after a run. Separately, once the MACD turns negative on the 1-minute chart he stops taking new entries on that stock (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=P5Sn_mWJdy0\">Day Trading the Break of VWAP Setup</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=Zdr4n8RSOmQ\">Picking Stocks was HARD Until I Learned This 5 Step Trick</a>).</p>\n<h2>6. Add on strength, never average down</h2>\n<p>Add only when the trade is working — e.g., on the break of the next half dollar — and raise the stop so the <strong>whole</strong> position still fits your max loss. Buying more of a loser because it's \"cheaper\" turns a small planned loss into a large unplanned one.</p>\n<h2>7. When to stop for the day</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Rule</th>\n<th>What it means</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>Max loss</strong></td>\n<td>Hit it → done. His is about his average daily gain, so one good day wins it back (S, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">5-step class</a>). Beginners: a small dollar amount set <strong>before</strong> the session.</td>\n</tr>\n<tr>\n<td><strong>Give back half</strong></td>\n<td>Gave back half of today's profit → done.</td>\n</tr>\n<tr>\n<td><strong>3 strikes</strong></td>\n<td>Three losers in a row (usually at icebreaker size) → done (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=6P25hNn_H00\">The Micro Pullback Trading Strategy (Small Account Challenge)</a>).</td>\n</tr>\n<tr>\n<td><strong>Window closed</strong></td>\n<td>Past your best hours (his ≈ 9:00 AM CT).</td>\n</tr>\n<tr>\n<td><strong>No A-quality</strong></td>\n<td>Nothing meets the pillars → no trade is a trade.</td>\n</tr>\n<tr>\n<td><strong>Bearish theme</strong></td>\n<td>Every pop reverses hard today → walk away.</td>\n</tr>\n<tr>\n<td><strong>Cold market</strong></td>\n<td>Smaller size and a smaller goal — about ¼ to ⅕ of the hot-market goal; size back up only after hitting it 3–4 days a week (S, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=UYmZJ48O4h0\">Don't Make It Worse!</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=NPItBH3HPFo\">Day Trading Watch List for Monday!</a>).</td>\n</tr>\n<tr>\n<td><strong>Don't come back</strong></td>\n<td>Once you've left, stop watching. Coming back is how FOMO trades happen.</td>\n</tr>\n</tbody>\n</table></div>\n<h2>8. Sizing through the day: the icebreaker (S + I example)</h2>\n<p>He starts each day at about <strong>¼ size</strong> (the \"icebreaker\"), moves to ½ and then full size only once he has a cushion of profit (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=6P25hNn_H00\">The Micro Pullback Trading Strategy (Small Account Challenge)</a>). Example (I, example numbers): ~$1,000 paper account, daily max loss $30.</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Step</th>\n<th>Risk</th>\n<th>If it loses</th>\n<th>If it wins</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Trade 1 · icebreaker</td>\n<td>¼ = $7.50</td>\n<td>Down $7.50 · try ¼ again</td>\n<td>Cushion → ½ size</td>\n</tr>\n<tr>\n<td>Trade 2</td>\n<td>¼ or ½</td>\n<td>Down $15 · last ¼ try</td>\n<td>Full size</td>\n</tr>\n<tr>\n<td>Trade 3</td>\n<td>¼ to full</td>\n<td>3 strikes → done (−$22.50)</td>\n<td>Keep sizing with the cushion</td>\n</tr>\n<tr>\n<td>Any time</td>\n<td>—</td>\n<td>Max loss $30 → done</td>\n<td>Gave back half → done</td>\n</tr>\n</tbody>\n</table></div>\n<p>With a 10¢ stop, $7.50 ÷ $0.10 = <strong>75 shares</strong>. Red days stay small; green days are allowed to grow.</p>\n<h2>9. Growing a small account</h2>\n<ul>\n<li><strong>Same strategy, fewer and better trades.</strong> Don't invent a \"small-account style\".</li>\n<li><strong>Cash account:</strong> trade settled cash only; selling a position bought with unsettled funds = a good-faith violation (L08).</li>\n<li><strong>Margin and the PDT rule:</strong> the old pattern-day-trader rule (4+ day trades in 5 business days needed $25k equity) is being replaced under FINRA Regulatory Notice 26-10 (effective June 4 2026, phased in through Oct 20 2027). Brokers move at different speeds, so check your own app's current rules (V FINRA; L08–L09; Ross discusses it in <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=cnoJ9DkWPVM\">Big PDT Rule Change and What it Means for You</a>).</li>\n<li><strong>Webull:</strong> under $2,000 equity there's no leverage and no shorting (L08–L09).</li>\n<li><strong>Cushion first:</strong> size up only from profits, after weeks of green.</li>\n<li><strong>No percentage promises:</strong> his challenge accounts aimed for roughly 10% a day. That was <strong>his goal, not a forecast</strong> for anyone (S).</li>\n</ul>\n<h2>10. Tape and Level 2 basics</h2>\n<ul>\n<li><strong>Level 2</strong> = the bids and asks waiting at each price. A big bid underneath acts as support; a big ask above is a wall.</li>\n<li><strong>Time &amp; sales (the tape)</strong> = every trade. Green = at the ask (buyers paying up); red = at the bid.</li>\n<li><strong>Bullish:</strong> fast green prints, asks getting eaten, a wall taken out, bids stepping up. <strong>Bearish:</strong> a wall that keeps refilling (hidden seller), a red burst, bids pulled.</li>\n<li>Orders can be fake (spoofing is illegal but happens). Trust what actually <strong>trades</strong>, not what flashes.</li>\n</ul>\n<h2>11. Common mistakes</h2>\n<p>Entering without a written stop · stops placed by dollar comfort instead of structure · trades with &lt; 2 : 1 room · full size on trade 1 · averaging down · moving a stop lower · \"one more trade\" after a stop rule · coming back after walking away.</p>\n<h2>12. Practice (answers in the key)</h2>\n<ol>\n<li>Entry $5.12, stop $4.98, risk budget $21. Shares?</li>\n<li>Stop 12¢ away; high of day 20¢ above your trigger. Take it?</li>\n<li>Max loss $40: what's the icebreaker risk? With a 10¢ stop, how many shares?</li>\n<li>You were up $60, now up $28. What do you do?</li>\n<li>The $6.00 ask shows 30,000 shares and refills every time it's hit while green prints fly. Read it.</li>\n</ol>\n<h2>Sources</h2>\n<ul>\n<li>Ross Cameron (YouTube, accessed Dec 9 2026): <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">Growing a $2k Account to $65,662.04 in 30 Days (My Day Trading Strategy)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=6P25hNn_H00\">The Micro Pullback Trading Strategy (Small Account Challenge)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=P5Sn_mWJdy0\">Day Trading the Break of VWAP Setup</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=Zdr4n8RSOmQ\">Picking Stocks was HARD Until I Learned This 5 Step Trick</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=UYmZJ48O4h0\">Don't Make It Worse!</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=NPItBH3HPFo\">Day Trading Watch List for Monday!</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=cnoJ9DkWPVM\">Big PDT Rule Change and What it Means for You</a>.</li>\n<li><a target=\"_blank\" rel=\"noopener\" href=\"https://www.finra.org/rules-guidance/notices/26-10\">FINRA Regulatory Notice 26-10</a> (Apr 20 2026).</li>\n</ul>",
   "keyHtml": "<h1>Lesson L17 · Quiz and practice answer key (The Strategy, Part 2)</h1>\n<ul>\n<li>Practice 1: 14¢ risk; $21 ÷ $0.14 = <strong>150 shares</strong>.</li>\n<li>Practice 2: 20¢ ÷ 12¢ ≈ 1.7 : 1 — under 2 : 1. <strong>Pass.</strong></li>\n<li>Practice 3: ¼ × $40 = <strong>$10</strong>; $10 ÷ $0.10 = <strong>100 shares</strong>.</li>\n<li>Practice 4: You gave back more than half ($32 of $60). <strong>Stop for the day.</strong></li>\n<li>Practice 5: A hidden seller / refilling wall at $6.00: an exit signal, not a buy signal.</li>\n</ul>\n<p><strong>Video quiz:</strong> Q1 B (150 shares) · Q2 C (hold the plan or exit; never add) · Q3 A (stop for the day) · Q4 B (~$10) · Q5 C (hidden seller).</p>"
  },
  {
   "n": 18,
   "status": "ready",
   "title": "The Strategy, Part 3: Real Charts, Mistakes, Cheat Sheet & Teach It Back",
   "short": "The Strategy 3: Casebook & Teach It Back",
   "unitCode": "J3",
   "unit": "The Strategy",
   "duration": "8:01",
   "video": "videos/lesson18.mp4",
   "poster": "assets/img/lesson18_poster.jpg",
   "thumb": "assets/img/lesson18_thumb.jpg",
   "seconds": 481.3,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 42.2,
     "label": "CASE 1",
     "title": "XHG premarket: the candle you can't chase"
    },
    {
     "t": 69.1,
     "label": "CASE 2",
     "title": "XHG: the setups that worked"
    },
    {
     "t": 120.3,
     "label": "CASE 3",
     "title": "XHG: chasing reopens"
    },
    {
     "t": 155.8,
     "label": "CASE 4",
     "title": "CODX: the premarket pop-and-drop"
    },
    {
     "t": 205.9,
     "label": "CASE 5",
     "title": "GDHG: the stale runner"
    },
    {
     "t": 234.5,
     "label": "PART 2",
     "title": "The costliest mistakes"
    },
    {
     "t": 267.1,
     "label": "PART 3",
     "title": "The one-page cheat sheet"
    },
    {
     "t": 319.8,
     "label": "PART 4",
     "title": "Teach it back"
    },
    {
     "t": 359.6,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "A real-chart casebook from Dec 9 2026 — XHG's jackknife, its working $5 break and flat top, its reopen fades, CODX's pop-and-drop and GDHG's stale run — then the costliest mistakes, the one-page cheat sheet and a 30-minute teach-it-back plan.",
   "learn": [
    "How the rules sort real charts into good trades and bad ones (XHG, CODX, GDHG on Dec 9 2026).",
    "The mistakes that cost beginners the most, and which rule each one breaks.",
    "A one-page cheat sheet and a 30-minute plan to teach the strategy to someone else."
   ],
   "takeaways": [
    "The same stock can give a clean setup at 11:16 and a losing chase at 12:43; the setup is the pause that holds, never the spike or the reopen.",
    "A red-flag stock (recent reverse split, sub-$2, no news, stale move) can still pop, but most chasers lose.",
    "Big losses usually break two or three rules at once.",
    "The whole strategy fits on one page: stock, time, setup, trigger, stop, target, exit, day rules.",
    "Teach it with today's charts, and assign 20 journaled paper trades before any real money."
   ],
   "extras": [
    {
     "heading": "One-page cheat sheet",
     "text": "Print it and keep it next to your screen.",
     "steps": [
      {
       "title": "1 · The stock",
       "detail": "$2–$20 · up 10%+ · relative volume 5×+ · float < 20M (dated after any split) · fresh news · the leader."
      },
      {
       "title": "2 · The time",
       "detail": "Sit down ~6:00 AM CT · bell 8:30 · best ≈ 6:00–9:00 AM CT."
      },
      {
       "title": "3 · The setup",
       "detail": "Surge on volume → pullback on lighter volume, ≤ 50% → holds VWAP and the 9 EMA."
      },
      {
       "title": "4 · The trigger",
       "detail": "First candle to make a new high, or the break-and-hold of a level."
      },
      {
       "title": "5 · The stop",
       "detail": "Pullback low / under the level. Shares = risk ÷ (entry − stop)."
      },
      {
       "title": "6 · The target",
       "detail": "≥ 2 : 1 room · half into strength · stop to break-even."
      },
      {
       "title": "7 · The exit",
       "detail": "Big/hidden seller · red burst · jackknife · topping tail · buying slows · MACD negative = no new buys."
      },
      {
       "title": "8 · The day",
       "detail": "¼-size icebreaker · max loss · give back half · 3 strikes · window · don't come back · journal."
      }
     ]
    },
    {
     "heading": "Teach it back in 30 minutes",
     "text": "Use charts from that morning's scanner.",
     "steps": [
      {
       "title": "0–3 min · Promise and warning",
       "detail": "What the strategy is, and that most day traders lose money."
      },
      {
       "title": "3–8 · Supply and demand",
       "detail": "Same news, 5M vs 50M float: which moves more?"
      },
      {
       "title": "8–13 · The five pillars",
       "detail": "Grade three real names from today's scanner."
      },
      {
       "title": "13–20 · The first pullback",
       "detail": "Draw it, then find a real one, and a failed one."
      },
      {
       "title": "20–25 · Stop, size, target",
       "detail": "One worked example with the 2 : 1 check."
      },
      {
       "title": "25–28 · Day rules",
       "detail": "Icebreaker, max loss, give back half, 3 strikes."
      },
      {
       "title": "28–30 · Homework",
       "detail": "20 paper trades, each journaled."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "XHG's 7:03 candle went $3.81 → $5.47 and closed $3.82. Where's the logical stop if you bought the spike?",
     "opts": [
      "$5.40",
      "$3.81",
      "There isn't one"
     ],
     "ans": 2,
     "why": "No pullback, no logical stop. That's why you don't chase."
    },
    {
     "q": "What was CODX's biggest red flag on Dec 9?",
     "opts": [
      "Down ~70% in two weeks since a 1-for-25 reverse split, back under $2",
      "It was up 216%",
      "Its volume was high"
     ],
     "ans": 0,
     "why": "Post-split decay, sub-$2, and no fresh news."
    },
    {
     "q": "GDHG is up ~55% at 7:00 AM but peaked at 3:02 AM with lower highs since. It's…",
     "opts": [
      "The leader",
      "A stale runner",
      "A halt resumption"
     ],
     "ans": 1,
     "why": "The move already happened; it closed below the prior close."
    },
    {
     "q": "On XHG's 11:07 reopen, what was the actual setup?",
     "opts": [
      "Buy the reopen print",
      "The hold above $5.62, then the break of the $6.13 flat top",
      "Short the reopen"
     ],
     "ans": 1,
     "why": "The pause after the halt was the setup."
    },
    {
     "q": "XHG reopened at $8.18 at 12:43. Three minutes later it was…",
     "opts": [
      "$9.05",
      "$8.18",
      "$7.06"
     ],
     "ans": 2,
     "why": "−$1.12/share for anyone who bought the reopen print."
    },
    {
     "q": "Why does the casebook flag XHG's 11:16 trade as outside the usual window?",
     "opts": [
      "It was after 11:00 AM CT; his edge is in the morning",
      "It was premarket",
      "It was a Friday"
     ],
     "ans": 0,
     "why": "His usual window ends around 9:00 AM CT."
    },
    {
     "q": "Your student asks why not buy the spike. Best answer?",
     "opts": [
      "Spikes always reverse",
      "No pullback means no logical stop, so you can't size the trade",
      "It's illegal"
     ],
     "ans": 1,
     "why": "Without a stop you can't define risk."
    },
    {
     "q": "What's the homework at the end of the teach-it-back lesson?",
     "opts": [
      "20 paper trades, journaled",
      "Open a margin account",
      "Trade the next halt"
     ],
     "ans": 0,
     "why": "Prove it on paper, with records, first."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L18 (Unit J3): The Strategy, Part 3 — real-chart casebook, costly mistakes, the cheat sheet, teach it back</h1>\n<p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET. Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Real data: XHG, CODX, GDHG and TROO on <strong>Wed Dec 9 2026</strong>, Massive SIP 1-minute bars and reference data pulled read-only (nothing written on the server, keys never printed). Halts are <strong>inferred from gaps in the 1-minute bars</strong> (I), not from an official halt feed. <strong>Real prices, example sizes</strong>: no one is claimed to have taken these trades. Not affiliated with or endorsed by Ross Cameron.</p>\n<h2>1. Capability</h2>\n<p>Grade real charts from one day — good setups and bad ones — using L16–L17's rules; name the mistake behind each bad trade; carry a one-page cheat sheet; and teach the whole strategy to someone else in 30 minutes.</p>\n<h2>2. The casebook: Wed Dec 9 2026 (V data; I reading)</h2>\n<h3>Case 1 · XHG 7:03 — the jackknife you can't chase (bad entry)</h3>\n<p>XHG (prev close $3.21) had its first real premarket surge at 7:03: the 1-minute candle opened $3.81, printed <strong>$5.47</strong>, and <strong>closed $3.82</strong>. By 7:06 it traded $3.06. Anyone who bought the spike had no pullback and therefore no logical stop. <strong>Rule:</strong> never buy the first spike; let it pull back and prove it can hold.</p>\n<h3>Case 2 · XHG 10:58–11:20 — the setups that worked (good)</h3>\n<p>At 11:01 it broke <strong>$5.00</strong> on ~150K shares and paused (inferred halt 11:03–11:06). It reopened at $5.40, spiked to <strong>$6.13</strong> (11:08), then pulled back and <strong>held above $5.62</strong> for about seven minutes, making a flat top under $6.13 and a higher low at $5.70 (an ABCD). At 11:16 it broke through; high $6.55 at 11:17. Example plan (I): entry ≈ $6.14, stop under the $5.70 higher low (≈ 45¢ risk), first target the next half dollar ($6.50) and then $7. The setup wasn't the halt; it was <strong>the pause after it.</strong>\n<em>Caveat:</em> this happened after 11:00 AM CT, well past his usual ~9:00 AM CT window. Afternoon runners exist; his own reviews put his edge in the morning (S, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=spaw93SAySQ\">How I Turned $2,000 into $105,951.28 in 46 Days (Day Trading Strategy)</a>).</p>\n<h3>Case 3 · XHG 12:34–12:50 — chasing the reopen (bad)</h3>\n<p>Halted up at $7.92 (12:38). Reopened <strong>$8.18</strong> at 12:43; <strong>$7.06</strong> by 12:46. Buying the reopen print = −$1.12/share in three minutes, with no logical stop. In our data most of XHG's nine reopens that day spiked and were sold within about five minutes. <strong>Rule:</strong> the reopen is a coin toss; wait for the first pullback that holds.</p>\n<h3>Case 4 · CODX — the premarket pop-and-drop (bad stock)</h3>\n<p>CODX is <strong>Co-Diagnostics</strong> (Utah), not Codexis (CDXS). It did a <strong>1-for-25 reverse split on Nov 24 2026</strong> (closed $3.94 that day; also 1-for-30 in Jan 2026) and was <strong>$1.15</strong> by Dec 8 — down ~70% in two weeks, sub-$2 again. Our news feed had no fresh headline. Float data in our reference feed was dated <strong>Oct 20 2026 (7.7M), before the split</strong> — wrong by about 25×.\nDec 9: $1.38 at 8:06 → <strong>$3.63 at 8:14</strong> (+216% vs the prior close) on ~1–2M shares a minute. The first pullback at 8:09–8:11 ($2.36–2.75, above VWAP) actually worked (8:12 high $3.34). After 8:14 it topped, lost VWAP before the bell, opened $2.68, paused near $2.03 (inferred halt down 8:33–8:37) and was <strong>$1.62 by 8:50</strong>. Close $1.36. <strong>Lesson:</strong> red flags + a late entry + no pullback that held = skip.</p>\n<h3>Case 5 · GDHG — the stale runner (bad stock)</h3>\n<p>GDHG (Golden Heaven, China-based) did a <strong>1-for-80 reverse split on Nov 30 2026</strong> (also 1-for-15 in Aug 2025). Float in our feed: 303K <strong>dated May 2026</strong> — stale. No fresh news. It peaked at <strong>$5.10 at 3:02 AM CT</strong> (prev close $2.55), made a lower high (~$4.80) near 6:00, opened $3.78, and closed <strong>$2.05</strong>, below the prior close, on ~99× its normal volume. \"Up big\" on the scanner's % column, a loser almost all day for anyone who sat down at 6:00 and bought.</p>\n<h3>Also on the scanner: TROO</h3>\n<p>Sub-$2, float 48.9M, relative volume ~3.5×: fails three pillars. Not a candidate.</p>\n<h2>3. The costliest mistakes</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Mistake</th>\n<th>Which rule it breaks</th>\n<th>Seen on Dec 9</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Chasing the spike or the reopen</td>\n<td>No pullback = no logical stop</td>\n<td>XHG 7:03, XHG 12:43</td>\n</tr>\n<tr>\n<td>Trading the wrong stock</td>\n<td>Pillars + red flags (L19–L20)</td>\n<td>CODX, GDHG</td>\n</tr>\n<tr>\n<td>Averaging down / lowering the stop</td>\n<td>Add on strength only (L17)</td>\n<td>—</td>\n</tr>\n<tr>\n<td>Full size on trade 1; sizing up to win it back</td>\n<td>Icebreaker (L17)</td>\n<td>—</td>\n</tr>\n<tr>\n<td>Ignoring max loss, give-back-half, 3 strikes</td>\n<td>Stop-for-the-day (L17)</td>\n<td>—</td>\n</tr>\n<tr>\n<td>Coming back after walking away</td>\n<td>Don't come back (L17)</td>\n<td>—</td>\n</tr>\n<tr>\n<td>Trading past your window, or a cold market at hot size</td>\n<td>Window, cold market (L17, L20)</td>\n<td>XHG after 11:00</td>\n</tr>\n<tr>\n<td>Not journaling</td>\n<td>Feedback loop (L16)</td>\n<td>—</td>\n</tr>\n</tbody>\n</table></div>\n<p>In his own reviews, his worst days usually break two or three of these at once (S; e.g. <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=UYmZJ48O4h0\">Don't Make It Worse!</a>, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=4o8nOYohwyU\">I Went Red Again...</a>).</p>\n<h2>4. The one-page cheat sheet</h2>\n<ol>\n<li><strong>The stock:</strong> $2–$20 · up 10%+ · relative volume 5×+ · float &lt; 20M (ideally &lt; 10M, dated after any split) · fresh news · it's the leader.</li>\n<li><strong>The time:</strong> sit down ~6:00 AM CT · bell 8:30 · best ≈ 6:00–9:00 AM CT.</li>\n<li><strong>The setup:</strong> surge on volume → pullback on lighter volume, ≤ 50% → holds VWAP and the 9 EMA.</li>\n<li><strong>The trigger:</strong> the first candle to make a new high, or the break-and-hold of a level.</li>\n<li><strong>The stop:</strong> the pullback low / under the level. Shares = risk ÷ (entry − stop), rounded down.</li>\n<li><strong>The target:</strong> ≥ 2 : 1 room · sell half into strength · stop to break-even.</li>\n<li><strong>The exit:</strong> big or hidden seller · red burst · jackknife · topping tail · buying slows · MACD negative = no new buys.</li>\n<li><strong>The day:</strong> ¼-size icebreaker · max loss · give back half · 3 strikes · window · don't come back · journal.</li>\n</ol>\n<h2>5. Teach it back: a 30-minute lesson plan</h2>\n<p>If you can teach it, you know it. Use real charts from <strong>that morning's</strong> scanner.</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Minutes</th>\n<th>Segment</th>\n<th>What you say / do</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>0–3</td>\n<td>The promise and the warning</td>\n<td>\"This is a short-term momentum strategy on small, fast stocks. Most people who day trade lose money. We'll learn the rules and practice on paper.\"</td>\n</tr>\n<tr>\n<td>3–8</td>\n<td>Supply and demand</td>\n<td>Draw two stocks with the same news: 5M float vs 50M float. Ask which moves more and why.</td>\n</tr>\n<tr>\n<td>8–13</td>\n<td>The five pillars</td>\n<td>Open today's gap scanner. Grade three names A / B / skip, out loud, including red flags.</td>\n</tr>\n<tr>\n<td>13–20</td>\n<td>The first pullback</td>\n<td>Draw it on paper (surge, light pullback ≤ 50%, VWAP/9 EMA, first new-high candle). Then find one on a real chart. Show one that failed.</td>\n</tr>\n<tr>\n<td>20–25</td>\n<td>Stop, size, target</td>\n<td>Work one example: entry, stop, shares = risk ÷ distance, target and the 2 : 1 check.</td>\n</tr>\n<tr>\n<td>25–28</td>\n<td>The day rules</td>\n<td>Icebreaker at ¼ size, max loss, give back half, 3 strikes, the window, don't come back.</td>\n</tr>\n<tr>\n<td>28–30</td>\n<td>Homework</td>\n<td>20 paper trades, each with an entry ticket and a journal line, before any real money.</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>Check questions to ask your student:</strong> Why not buy the spike? What makes a pullback \"quiet\"? Where's the stop on an ABCD? What do you do after three losers? Why does a recent reverse split matter?</p>\n<h2>6. Practice (answers in the key)</h2>\n<ol>\n<li>XHG 11:16: entry $6.14, stop $5.69. Max loss $30 for the day; icebreaker risk? Shares?</li>\n<li>Which two mistakes from the table would a buyer of CODX at 8:14 have made?</li>\n<li>GDHG at 6:00 AM CT: up ~60–80% on huge volume. Name two reasons to skip.</li>\n<li>Write your own 3-sentence summary of the strategy for a friend.</li>\n</ol>\n<h2>Sources</h2>\n<ul>\n<li>Ross Cameron (YouTube, accessed Dec 9 2026): <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">Growing a $2k Account to $65,662.04 in 30 Days (My Day Trading Strategy)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=spaw93SAySQ\">How I Turned $2,000 into $105,951.28 in 46 Days (Day Trading Strategy)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=UYmZJ48O4h0\">Don't Make It Worse!</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=4o8nOYohwyU\">I Went Red Again...</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=HjpYFzuu5b4\">The Most Obvious Stock Today...</a>.</li>\n<li>Market and reference data: Massive SIP 1-minute bars, splits, float and news endpoints (read-only).</li>\n</ul>",
   "keyHtml": "<h1>Lesson L18 · Quiz and practice answer key (The Strategy, Part 3)</h1>\n<ul>\n<li>Practice 1: Risk/share = 45¢. Icebreaker = ¼ × $30 = $7.50 → $7.50 ÷ $0.45 = <strong>16 shares</strong> (round down).</li>\n<li>Practice 2: Chasing a spike with no pullback (no logical stop), and trading the wrong stock (post-split decay, sub-$2 the day before, no news).</li>\n<li>Practice 3: Stale runner (peaked at 3:02 AM, lower highs since); recent 1-for-80 reverse split with stale float data; no fresh news; China-based small cap.</li>\n<li>Practice 4: Example: \"Find the strongest small-cap stock of the morning, on news and huge volume. Wait for a quiet pullback that holds and buy the first sign it's turning back up, with a stop at the pullback low. Take small losses, sell into strength, and stop for the day when your rules say so.\"</li>\n</ul>\n<p><strong>Video quiz:</strong> Q1 C (no logical stop) · Q2 A (−70% since the reverse split, back under $2) · Q3 B (stale runner) · Q4 B (hold &gt; $5.62, then break $6.13) · Q5 A (20 paper trades, journaled).</p>"
  },
  {
   "n": 19,
   "status": "ready",
   "title": "Stock Selection, Part 1: The Five Pillars, Scanners & the Leader",
   "short": "Stock Selection 1: Pillars, Scanners & the Leader",
   "unitCode": "S1",
   "unit": "Stock Selection",
   "duration": "7:42",
   "video": "videos/lesson19.mp4",
   "poster": "assets/img/lesson19_poster.jpg",
   "thumb": "assets/img/lesson19_thumb.jpg",
   "seconds": 462.1,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 39.5,
     "label": "PART 1",
     "title": "The five pillars and why"
    },
    {
     "t": 148.8,
     "label": "PART 2",
     "title": "The four scanners"
    },
    {
     "t": 195.5,
     "label": "PART 3",
     "title": "Build it: TradingView"
    },
    {
     "t": 231.4,
     "label": "PART 4",
     "title": "Build it: Webull"
    },
    {
     "t": 263.4,
     "label": "PART 5",
     "title": "The leader and sympathy plays"
    },
    {
     "t": 294.8,
     "label": "PART 6",
     "title": "News quality: A-grade vs fluff"
    },
    {
     "t": 341.8,
     "label": "RECAP",
     "title": "Recap"
    },
    {
     "t": 354.9,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "The five pillars and why each one matters, grading real Dec 9 2026 scanner names, the four scanners, step-by-step gapper scans on TradingView and Webull, picking the leader over sympathy plays, and telling A-grade news from fluff.",
   "learn": [
    "The five pillars ($2–$20, up 10%+, 5× relative volume, float under 20M, fresh news) and why each one matters.",
    "What gappers, top-gainers, high-of-day and halt scanners show, and how to build and save them on TradingView and Webull.",
    "How to rank the leader, handle sympathy plays, and grade news as A-quality or fluff."
   ],
   "takeaways": [
    "Four pillars measure demand (price, % up, relative volume, news); the float measures supply.",
    "Relative volume compares today with the stock's own normal; 5× is the floor, 20× is special.",
    "Always check the float's date: a recent reverse split makes it wrong.",
    "Gappers build the watchlist from ~6:00 AM CT; after the bell, let alerts do the scanning.",
    "Trade the leader; sympathy plays move less and fade first.",
    "A-grade news changes what the company is worth and is fresh; fluff fades."
   ],
   "extras": [
    {
     "heading": "Build a gapper scan on TradingView",
     "text": "Menu names change: search a field by name if it moved.",
     "steps": [
      {
       "title": "Open the Stock Screener",
       "detail": "Screener icon or Ctrl/Cmd + E; new screen with Shift + N."
      },
      {
       "title": "Add filters (+ or Shift + F)",
       "detail": "Price 2–20 · Pre-market change % > 10 · Relative volume > 5 · Float shares < 20M."
      },
      {
       "title": "Columns",
       "detail": "Pre-market change %, gap %, pre-market volume, relative volume, float."
      },
      {
       "title": "Sort",
       "detail": "Pre-market change %, high to low."
      },
      {
       "title": "Save",
       "detail": "Ctrl/Cmd + S, or turn on Autosave. Duplicate with Change % for after the bell."
      }
     ]
    },
    {
     "heading": "Build a gapper scan on Webull",
     "text": "",
     "steps": [
      {
       "title": "Open the Screener → new screener",
       "detail": ""
      },
      {
       "title": "Price",
       "detail": "2 to 20."
      },
      {
       "title": "% change > 10",
       "detail": "Pick ONE: pre-market change or market-hours change."
      },
      {
       "title": "Relative volume (10D) > 5",
       "detail": "Today's volume ÷ the 10-day average."
      },
      {
       "title": "Free float < 20M",
       "detail": "Save it."
      },
      {
       "title": "Top Gainers",
       "detail": "Watch the pre-market, 3/5-minute and 1-day lists."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "Which pillar measures SUPPLY?",
     "opts": [
      "Relative volume",
      "Float",
      "News"
     ],
     "ans": 1,
     "why": "Float = shares available to trade. The other four describe demand."
    },
    {
     "q": "Relative volume of 5 compares today's volume with…",
     "opts": [
      "The stock's own normal (e.g. 10-day average)",
      "The whole market",
      "Yesterday's leader"
     ],
     "ans": 0,
     "why": "It's about this stock's unusual attention today."
    },
    {
     "q": "A 1-for-80 reverse split last week; your app shows a 300K float dated May. You…",
     "opts": [
      "Trust it",
      "Multiply by 80",
      "Treat the float as unknown"
     ],
     "ans": 2,
     "why": "The number predates the split, and the split itself is a red flag."
    },
    {
     "q": "In a hot market, which pillar has he called the most negotiable?",
     "opts": [
      "Price",
      "News",
      "Float"
     ],
     "ans": 1,
     "why": "4 of 5 can be OK in a hot market, news being the flexible one (in a cold market, demand all five)."
    },
    {
     "q": "Which headline is A-grade?",
     "opts": [
      "'Presents at an investor conference'",
      "FDA approval, released at 6:45 AM CT today",
      "Non-binding MOU with an unnamed partner"
     ],
     "ans": 1,
     "why": "Changes what the company is worth, and it's fresh."
    },
    {
     "q": "The leader is +80%; a sympathy stock is +20%. Focus on…",
     "opts": [
      "The leader",
      "The sympathy stock",
      "Neither"
     ],
     "ans": 0,
     "why": "Followers move less and fade first."
    },
    {
     "q": "On Webull, which % change setting should a premarket gapper scan use?",
     "opts": [
      "Both pre-market and market-hours",
      "Pre-market change only",
      "Neither"
     ],
     "ans": 1,
     "why": "Pick one; before the bell that's pre-market change."
    },
    {
     "q": "TROO on Dec 9: sub-$2, RVol ~3.5×, float 48.9M. Verdict?",
     "opts": [
      "A-grade",
      "Not a candidate",
      "The leader"
     ],
     "ans": 1,
     "why": "Fails three pillars."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L19 (Unit S1): Stock Selection, Part 1 — the five pillars, scanners, the leader, news quality</h1>\n<p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET. Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Real data: XHG, CODX, GDHG and TROO on <strong>Wed Dec 9 2026</strong>, Massive SIP 1-minute bars and reference data pulled read-only (nothing written on the server, keys never printed). Halts are <strong>inferred from gaps in the 1-minute bars</strong> (I), not from an official halt feed. <strong>Real prices, example sizes</strong>: no one is claimed to have taken these trades. Not affiliated with or endorsed by Ross Cameron.</p>\n<h2>1. Capability</h2>\n<p>Grade any scanner hit against the five pillars and say <strong>why</strong> each pillar matters; build and save a gapper scan on TradingView and on Webull; rank the leader and spot sympathy plays; and grade a headline as A-quality or fluff.</p>\n<h2>2. Where this fits</h2>\n<p>After the strategy chapter (L16–L18). Uses L06/L07 (halts, LULD), L05 (volume, tape) and the supply/demand idea from L16. Next: L20 (red flags, timing, buy/don't buy/sell, the checklist).</p>\n<h2>3. The funnel (S + I)</h2>\n<p>In one class he explains that a relative-volume filter of 5× cuts the whole US market to roughly a hundred names, and 20× to roughly twenty (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">5-step class</a>). Add the other pillars and you're down to a handful; the one you actually trade is usually the leader. Selection does most of the work before you click buy.</p>\n<h2>4. The five pillars and why each matters</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Pillar</th>\n<th>Rule</th>\n<th>Why it matters</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>Price</strong></td>\n<td>$2–$20</td>\n<td>Cheap enough that lots of retail buyers can pile in. Under $2, moves get sloppier and the companies are usually weaker (and closer to delisting).</td>\n</tr>\n<tr>\n<td><strong>% up</strong></td>\n<td>10%+ on the day</td>\n<td>Proof that demand already showed up. You react; you don't predict.</td>\n</tr>\n<tr>\n<td><strong>Relative volume</strong></td>\n<td>5× normal or more</td>\n<td>Unusual attention <strong>today</strong>. Compare with the stock's own normal (e.g. a 10-day average). 20×+ is special.</td>\n</tr>\n<tr>\n<td><strong>Float</strong></td>\n<td>&lt; 20M, ideally &lt; 10M</td>\n<td>The supply. Small supply + big demand = fast moves. Check the <strong>as-of date</strong>: a recent reverse split makes old float data wrong.</td>\n</tr>\n<tr>\n<td><strong>News</strong></td>\n<td>A fresh catalyst</td>\n<td>A reason to buy. Moves without news tend to fade faster.</td>\n</tr>\n</tbody>\n</table></div>\n<p>He describes four of these as <strong>demand</strong> and one (float) as <strong>supply</strong> (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=Zdr4n8RSOmQ\">Picking Stocks was HARD Until I Learned This 5 Step Trick</a>). How strict? In a hot market he's said 4 of 5 can be acceptable, with news the most negotiable; in a cold market demand all five, trade smaller and quit sooner (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=zZPvL7Qrlkc\">Stock Selection in a Hot Market vs Cold Market</a>). In one monthly review he also noted that floats under 5M — and especially under 2M — had been extra strong for him (S, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=LZEBsgHn-OA\">Top 3 Catalysts That Produced +$339k in November (GAME PLAN for December)</a>).</p>\n<h2>5. Grade them: four real scanner names, Dec 9 2026 (V data)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Stock</th>\n<th>Price</th>\n<th>% up</th>\n<th>Rel. volume</th>\n<th>Float</th>\n<th>News</th>\n<th>Verdict</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>XHG</td>\n<td>✓ $3–10</td>\n<td>✓ +147% close (+230% high)</td>\n<td>✓ ~29×</td>\n<td>? none in our feed (foreign ADS)</td>\n<td>✗ none in our feed</td>\n<td>The day's leader, with unknowns</td>\n</tr>\n<tr>\n<td>CODX</td>\n<td>~ $1.15 → $3.63</td>\n<td>✓ +216% premarket</td>\n<td>✓ huge (70M shares)</td>\n<td>? 7.7M dated <strong>before</strong> a 1:25 split</td>\n<td>✗ none</td>\n<td>Pop and drop</td>\n</tr>\n<tr>\n<td>GDHG</td>\n<td>✓ $2–5</td>\n<td>✓ premarket only</td>\n<td>✓ ~99×</td>\n<td>? 303K dated May, <strong>before</strong> a 1:80 split</td>\n<td>✗ none</td>\n<td>Stale runner</td>\n</tr>\n<tr>\n<td>TROO</td>\n<td>✗ under $2</td>\n<td>✓</td>\n<td>✗ ~3.5×</td>\n<td>✗ 48.9M</td>\n<td>✗ none</td>\n<td>Not a candidate</td>\n</tr>\n</tbody>\n</table></div>\n<p>No A+ stock that day. Recognizing a B/C day — and sizing down or sitting out — is part of the skill.</p>\n<h2>6. The four scanners</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Scanner</th>\n<th>What it shows</th>\n<th>When / how often</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>Premarket gappers</strong></td>\n<td>Up the most since yesterday's close, before the bell</td>\n<td>From ~6:00 AM CT; glance every few minutes; keep the list to 3–5 names</td>\n</tr>\n<tr>\n<td><strong>Top gainers</strong></td>\n<td>Biggest % gainers during the session</td>\n<td>Re-check every few minutes; leaders change</td>\n</tr>\n<tr>\n<td><strong>High-of-day momentum</strong></td>\n<td>Stocks making new highs on volume, minute by minute</td>\n<td>Leave it running with sound alerts after the bell</td>\n</tr>\n<tr>\n<td><strong>Halts</strong></td>\n<td>LULD pauses and news halts; an up-halt flags momentum</td>\n<td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.nasdaqtrader.com/trader.aspx?id=tradehalts\">Nasdaq Trader trade halts</a> is free</td>\n</tr>\n</tbody>\n</table></div>\n<p>After the bell you're mostly watching one chart, so let alerts and sound do the scanning. Ross runs these four on his own company's proprietary real-time scanners; we don't cover or review paid tools here — the free versions below get you most of the way for practice.</p>\n<h2>7. Build it on TradingView (V help pages)</h2>\n<ol>\n<li>Open the <strong>Stock Screener</strong> (screener icon, or Ctrl/Cmd + E). Create a new screen (Shift + N).</li>\n<li>Add filters (the <strong>+</strong> button or Shift + F): price 2–20; <strong>pre-market change %</strong> above 10; relative volume above 5; float shares below 20M.</li>\n<li>Show columns: pre-market change %, pre-market gap %, pre-market volume, relative volume, float. Extended-hours columns are only filled during an extended session (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.tradingview.com/support/solutions/43000502613-how-to-see-the-pre-market-post-market-data-in-the-screener/\">TradingView help</a>).</li>\n<li>Sort by pre-market change %, high to low.</li>\n<li><strong>Save</strong> (Ctrl/Cmd + S, or toggle Autosave) — a saved screen keeps filters, columns, sorting and view (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.tradingview.com/support/solutions/43000718804-how-to-create-save-and-update-a-custom-screen/\">TradingView help</a>).</li>\n<li>Duplicate it with regular <strong>Change %</strong> for after the bell.</li>\n</ol>\n<p>Plan limits change; a free plan may limit the number of active filters or custom thresholds. Menu names also move — search a field by name if you can't find it.</p>\n<h2>8. Build it on Webull</h2>\n<ol>\n<li>Open the <strong>Screener</strong> and create a new one.</li>\n<li>Price 2–20. <strong>% change</strong> above 10 — pick <strong>one</strong>: pre-market change <em>or</em> market-hours change, not both.</li>\n<li><strong>Relative volume (10D)</strong> above 5. Webull defines RVol (10D) = today's volume ÷ the 10-day average, so 5 means 5× normal (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.webull.hk/en/help/faq/1529-US-Market-Movers\">Webull: Market Movers</a>).</li>\n<li><strong>Free float</strong> below 20M. Save it.</li>\n<li>Also watch <strong>Top Gainers</strong>: pre-market, short-window (3- and 5-minute) and 1-day lists. The short-window lists act like a simple momentum scanner.</li>\n</ol>\n<h2>9. The leader and sympathy plays</h2>\n<ul>\n<li><strong>The #1 gainer</strong> gets the most attention, the most volume and usually the cleanest moves. If you trade one stock today, make it this one. Rank by % up, relative volume, news quality and float; re-check every few minutes (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=IwDORxvXAAs\">How to BUY THE DIP the RIGHT WAY</a>: being at the top of the gainers list is \"like the top of a search result\" — S, paraphrased).</li>\n<li><strong>Sympathy plays</strong> are stocks in the same theme moving because the leader moved. They usually move less and fade first. Lead with the leader; take a follower only if it's an A setup on its own pillars.</li>\n</ul>\n<h2>10. News quality: A-grade vs fluff (I, with his examples)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>A-grade (changes what the company is worth)</th>\n<th>Fluff (sounds exciting, changes little)</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>FDA approval, strong trial data</td>\n<td>\"Presents at a conference\"</td>\n</tr>\n<tr>\n<td>Big earnings beat + raised guidance</td>\n<td>Letter to shareholders, \"corporate update\"</td>\n</tr>\n<tr>\n<td>Buyout / acquisition at a premium</td>\n<td>Non-binding MOU, LOI, \"exploring options\"</td>\n</tr>\n<tr>\n<td>Large contract with a <strong>named</strong> partner</td>\n<td>\"Partnership\" with an unnamed party</td>\n</tr>\n<tr>\n<td>Fresh: this morning or last night</td>\n<td>Recycled old news; no news at all</td>\n</tr>\n</tbody>\n</table></div>\n<p>Habits: read the <strong>actual headline</strong> and its <strong>time stamp</strong>. If a stock is running and you can't find any news, assume it can reverse at any moment. He has called \"confirm the catalyst\" one of his own monthly lessons (S, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=LZEBsgHn-OA\">Top 3 Catalysts That Produced +$339k in November (GAME PLAN for December)</a>).</p>\n<h2>11. Common mistakes</h2>\n<p>Trusting the float number without its date · confusing relative volume with total volume · trading the #6 gainer because it \"looks cheaper\" · treating a conference presentation as news · scanning all day instead of trading your window.</p>\n<h2>12. Practice (answers in the key)</h2>\n<ol>\n<li>A stock: $7.40, +38%, RVol 12×, float 3.1M (dated last month, no splits), FDA approval at 6:45 AM CT. Grade it.</li>\n<li>Same, but the float is dated before last week's 1-for-50 reverse split. What changes?</li>\n<li>The leader is +120% on buyout news; a peer is +22% with no news. Which do you watch, and why?</li>\n<li>Rewrite your TradingView scan for after the bell.</li>\n<li>Grade: \"Company to present at investor conference next week.\"</li>\n</ol>\n<h2>Sources</h2>\n<ul>\n<li>Ross Cameron (YouTube, accessed Dec 9 2026): <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">Growing a $2k Account to $65,662.04 in 30 Days (My Day Trading Strategy)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=Zdr4n8RSOmQ\">Picking Stocks was HARD Until I Learned This 5 Step Trick</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=zZPvL7Qrlkc\">Stock Selection in a Hot Market vs Cold Market</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=LZEBsgHn-OA\">Top 3 Catalysts That Produced +$339k in November (GAME PLAN for December)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=IwDORxvXAAs\">How to BUY THE DIP the RIGHT WAY</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oKlhUSSHe2Q\">How To Start Day Trading in 2026 (full training)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=HjpYFzuu5b4\">The Most Obvious Stock Today...</a>.</li>\n<li>TradingView help: create, save and update a custom screen; pre-market data in the Screener. Webull: Market Movers definitions. Nasdaq Trader: trade halts.</li>\n</ul>",
   "keyHtml": "<h1>Lesson L19 · Quiz and practice answer key (Stock Selection, Part 1)</h1>\n<ul>\n<li>Practice 1: Passes all five pillars with A-grade, fresh news: <strong>A</strong> (still needs the red-flag check in L20 and a setup).</li>\n<li>Practice 2: Float becomes <strong>unknown</strong> (the dated number is pre-split; the real float is much smaller but you can't verify it). Recent reverse split is itself a red flag (L20): grade down.</li>\n<li>Practice 3: The leader: more attention and volume. The no-news follower usually moves less and fades first.</li>\n<li>Practice 4: Replace pre-market change % with regular Change %, keep price/RVol/float; sort by Change %.</li>\n<li>Practice 5: <strong>Fluff.</strong></li>\n</ul>\n<p><strong>Video quiz:</strong> Q1 B (small supply) · Q2 A (the stock's own normal) · Q3 C (treat float as unknown) · Q4 B (FDA approval, this morning) · Q5 A (the leader).</p>"
  },
  {
   "n": 20,
   "status": "ready",
   "title": "Stock Selection, Part 2: Red Flags, Timing & the Checklist",
   "short": "Stock Selection 2: Red Flags, Timing & Checklist",
   "unitCode": "S2",
   "unit": "Stock Selection",
   "duration": "7:07",
   "video": "videos/lesson20.mp4",
   "poster": "assets/img/lesson20_poster.jpg",
   "thumb": "assets/img/lesson20_thumb.jpg",
   "seconds": 427.1,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 52,
     "label": "PART 1",
     "title": "Red flags: dilution & reverse splits"
    },
    {
     "t": 110.9,
     "label": "PART 2",
     "title": "Red flags: foreign small caps, bad data, sub-$2, stale"
    },
    {
     "t": 174.8,
     "label": "PART 3",
     "title": "Day of week & time of day"
    },
    {
     "t": 222.1,
     "label": "PART 4",
     "title": "Buy, don't buy, sell"
    },
    {
     "t": 260.5,
     "label": "PART 5",
     "title": "The printable checklist"
    },
    {
     "t": 304.2,
     "label": "RECAP",
     "title": "Recap"
    },
    {
     "t": 323.9,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "The red flags that sink stocks that look perfect on a scanner (dilution, shelf/ATM filings, reverse splits, tiny foreign IPOs, phantom data, sub-$2, stale runners), the best hours in Central time, when to buy, not buy and sell, a printable checklist and daily drills.",
   "learn": [
    "How to spot dilution, offerings, shelf/ATM filings, recent reverse splits, risky foreign micro-IPOs, phantom gainers, sub-$2 stocks and stale runners.",
    "Which hours give the best odds in Central time, and how to judge day-of-week effects from your own journal.",
    "Clear rules for when to buy, when not to buy, and when to sell, plus a printable checklist and daily drills."
   ],
   "takeaways": [
    "The % column doesn't show red flags; check filings, splits, float dates and news every time.",
    "Offerings, shelves, ATMs and warrants add supply; a recent reverse split often precedes one.",
    "Nasdaq tied tiny China-based listings to 70% of its manipulation referrals (2022–2025).",
    "If the chart and volume don't show the move, it's a phantom gainer.",
    "Best odds: about 6:00–9:00 AM CT; no magic weekday, so track your own.",
    "Buy the leader's clean pullback with known stop and size; don't buy spikes, reopens or < 2 : 1; sell half at target and all at the stop."
   ],
   "extras": [
    {
     "heading": "Stock selection checklist (print this)",
     "text": "Every box, every time. An empty box = smaller size or skip.",
     "steps": [
      {
       "title": "Price $2–$20 right now",
       "detail": ""
      },
      {
       "title": "Up 10%+ on the day",
       "detail": ""
      },
      {
       "title": "Relative volume 5×+",
       "detail": "20× = special."
      },
      {
       "title": "Float < 20M (ideally < 10M)",
       "detail": "Dated after any reverse split?"
      },
      {
       "title": "Fresh, A-grade news",
       "detail": "Read the headline; check its time stamp."
      },
      {
       "title": "It's the leader",
       "detail": "#1 or #2 on the gainers list."
      },
      {
       "title": "No red flags",
       "detail": "Offering · shelf/ATM · warrants · recent reverse split · tiny foreign IPO · phantom data · sub-$2 · stale runner."
      },
      {
       "title": "In my window",
       "detail": "About 6:00–9:00 AM CT. Market hot or cold?"
      },
      {
       "title": "Setup, stop, size, target written",
       "detail": "Room ≥ 2 × risk."
      }
     ]
    },
    {
     "heading": "Daily drills (15 minutes, no money)",
     "text": "",
     "steps": [
      {
       "title": "7:30 AM CT",
       "detail": "Write your top 3 gappers; grade A / B / skip."
      },
      {
       "title": "News",
       "detail": "Find each headline and its time stamp: A-grade or fluff?"
      },
      {
       "title": "Red flags",
       "detail": "Float date, recent splits, EDGAR filings."
      },
      {
       "title": "9:30 AM CT",
       "detail": "Did your #1 lead? Write why or why not."
      },
      {
       "title": "Weekly",
       "detail": "Compare grades with results. Which pillar predicted best?"
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "What does an at-the-market (ATM) program let a company do?",
     "opts": [
      "Buy back shares",
      "Sell new shares gradually into a rally",
      "Halt its stock"
     ],
     "ans": 1,
     "why": "New supply, sold quietly, often into strength."
    },
    {
     "q": "+4,000% on the scanner, a flat chart and tiny volume. It's…",
     "opts": [
      "The leader",
      "A short squeeze",
      "A phantom gainer"
     ],
     "ans": 2,
     "why": "Bad data: an unadjusted split, bad print or wrong prior close."
    },
    {
     "q": "Why is a recent reverse split a red flag?",
     "opts": [
      "Offerings often follow, and old float data is wrong",
      "It makes the stock cheap",
      "It always halts"
     ],
     "ans": 0,
     "why": "CODX fell ~70% in two weeks after its 1-for-25 split."
    },
    {
     "q": "Which filing most directly says shares are being sold now?",
     "opts": [
      "424B prospectus supplement",
      "10-K annual report",
      "Form 4 insider buy"
     ],
     "ans": 0,
     "why": "A 424B accompanies an offering's sale of shares."
    },
    {
     "q": "Per Nasdaq's filing, what share of its 2022–2025 manipulation referrals involved Chinese emerging-market companies?",
     "opts": [
      "About 10%",
      "About 70%",
      "About 30%"
     ],
     "ans": 1,
     "why": "70%, while they were under 10% of listings."
    },
    {
     "q": "His cleanest action, in Central time?",
     "opts": [
      "3:00–6:00 AM",
      "About 6:00–8:30 AM",
      "Noon–2:00 PM"
     ],
     "ans": 1,
     "why": "He's said 7:00–9:30 ET, i.e. 6:00–8:30 CT."
    },
    {
     "q": "Room to the high 15¢, stop 10¢ away. Buy?",
     "opts": [
      "No: 1.5 : 1 is under 2 : 1",
      "Yes, it's positive",
      "Yes, with double size"
     ],
     "ans": 0,
     "why": "Skip trades without at least 2 : 1 room."
    },
    {
     "q": "Best way to decide whether Mondays are good for you?",
     "opts": [
      "Ask a forum",
      "Review your own journal by day of week",
      "Never trade Mondays"
     ],
     "ans": 1,
     "why": "He tells students to review their own results by weekday and time."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L20 (Unit S2): Stock Selection, Part 2 — red flags, day and time, buy / don't buy / sell, the checklist</h1>\n<p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET. Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Real data: XHG, CODX, GDHG and TROO on <strong>Wed Dec 9 2026</strong>, Massive SIP 1-minute bars and reference data pulled read-only (nothing written on the server, keys never printed). Halts are <strong>inferred from gaps in the 1-minute bars</strong> (I), not from an official halt feed. <strong>Real prices, example sizes</strong>: no one is claimed to have taken these trades. Not affiliated with or endorsed by Ross Cameron.</p>\n<h2>1. Capability</h2>\n<p>Run a red-flag check on any scanner hit in under two minutes (dilution, reverse splits, foreign micro-IPOs, phantom data, sub-$2, stale runners, no news); know which hours give the best odds in Central time; state when to buy, when not to, and when to sell; and use a printable checklist plus daily drills.</p>\n<h2>2. The opening case (V data)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Stock</th>\n<th>Scanner said</th>\n<th>Underneath</th>\n<th>Close</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>GDHG</td>\n<td>+100% at 3:02 AM CT, ~99× volume</td>\n<td>China-based · 1-for-80 reverse split Nov 30 · float data dated May</td>\n<td>$2.05 (−20%)</td>\n</tr>\n<tr>\n<td>CODX</td>\n<td>+216% premarket</td>\n<td>1-for-25 reverse split Nov 24, then −70% in two weeks · sub-$2 · no news</td>\n<td>$1.36 (−63% from its high)</td>\n</tr>\n<tr>\n<td>XHG</td>\n<td>+230% at the high</td>\n<td>Foreign ADS · 1-for-20 splits in Nov 2024 and May 2025 · no float or news data</td>\n<td>$7.92 (−25% from its high)</td>\n</tr>\n</tbody>\n</table></div>\n<p>The % column doesn't show red flags. You have to look.</p>\n<h2>3. Red flags</h2>\n<p><strong>1 · Dilution.</strong> An <strong>offering</strong> means the company sells new shares, often at a discount and often right after a pop — supply jumps and the move dies. A <strong>shelf registration (S-3)</strong> lets it sell later; an <strong>at-the-market (ATM) program</strong> lets it sell gradually <strong>into</strong> a rally. <strong>Warrants</strong> are rights to buy shares at a set price; holders tend to sell once the stock trades above it. How to check: search the company on <a target=\"_blank\" rel=\"noopener\" href=\"https://www.sec.gov/edgar/search/\">SEC EDGAR</a> and look for recent <strong>S-1, S-3, F-1/F-3, 424B</strong> (prospectus) and <strong>8-K/6-K</strong> filings; your platform's news may also flag offerings.</p>\n<p><strong>2 · Recent reverse split.</strong> Shares combined (e.g. 25 → 1) to keep the price above Nasdaq's $1 minimum bid. It often comes before an offering, and it makes old float data wrong. Real: CODX 1-for-25 on Nov 24 2026, then −70% in two weeks; GDHG 1-for-80 on Nov 30 2026 (and 1-for-15 in Aug 2025).</p>\n<p><strong>3 · Tiny China-based / foreign IPOs.</strong> Nasdaq's rule filing reported that from Aug 2022 to Apr 2025, <strong>70%</strong> of its referrals of potential manipulation to the SEC or FINRA involved Chinese emerging-market companies, while they were <strong>under 10%</strong> of listings; the SEC approved a <strong>$25M minimum IPO</strong> for China-based companies in May 2026 (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.federalregister.gov/documents/2026/05/19/2026-09966/self-regulatory-organizations-the-nasdaq-stock-market-llc-notice-of-filing-of-amendment-no-3-and\">Federal Register, May 19 2026</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.nasdaq.com/press-release/nasdaq-proposes-changes-its-listing-standards-2025-09-03\">Nasdaq, Sept 2025</a>). (V) Note: Ross does trade some foreign-listed runners himself (e.g. <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=vcfpJWEqaTU\">A Lesson on How to Manage Risk in a HOT Market...</a>), so treating them as higher-risk — smaller size, faster exits, or a pass — is <strong>our</strong> caution, not a rule he states.</p>\n<p><strong>4 · Phantom gainers.</strong> A stock shows +2,000% because a split wasn't adjusted, there was a bad print, or the prior close is wrong. If the chart and volume don't show the move, it isn't real.</p>\n<p><strong>5 · Under $2.</strong> Thinner, sloppier, often a stock decaying after a split (CODX).</p>\n<p><strong>6 · Stale runners.</strong> The move happened hours ago or yesterday (GDHG peaked at 3:02 AM CT).</p>\n<p><strong>7 · No news you can find.</strong> Assume it can reverse at any moment.</p>\n<p><strong>Also:</strong> he avoids trading into halts on NYSE American names because their halts often show no indicated resumption price, making them harder to read (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=zZPvL7Qrlkc\">Stock Selection in a Hot Market vs Cold Market</a>; S).</p>\n<h2>4. Day of week and time of day</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>CT</th>\n<th>What it's like</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>3:00–6:00</td>\n<td>Early premarket: thin, wide spreads. Watch; rarely trade.</td>\n</tr>\n<tr>\n<td>6:00–8:30</td>\n<td>Gappers and news build. He's said 7:00–9:30 ET (6:00–8:30 CT) gives his cleanest action (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=spaw93SAySQ\">How I Turned $2,000 into $105,951.28 in 46 Days (Day Trading Strategy)</a>; S).</td>\n</tr>\n<tr>\n<td>8:30–9:00</td>\n<td>The open: most volume, most volatility, most halts.</td>\n</tr>\n<tr>\n<td>9:00–10:30</td>\n<td>Slows down. In one review he said trades past the open hurt his results and he regretted them (S).</td>\n</tr>\n<tr>\n<td>10:30–2:00</td>\n<td>Midday chop; lower odds. XHG's Dec 9 run was the exception, not the rule.</td>\n</tr>\n<tr>\n<td>2:00–3:00</td>\n<td>The close: a different game.</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>Day of week:</strong> there's no magic day. He tells students to review their own results by day of week and time of day (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=8SWCCRLg1p0\">Ultimate Guide to Trading in a Small Account</a>; S). Holiday weeks tend to bring less fresh news, so trade less (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=0AcHTBTN35E\">Home Runs vs Base Hits (Hot Market vs Cold Market)</a>; S). Track your own numbers and size down where you're weakest.</p>\n<h2>5. Buy, don't buy, sell</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Buy when…</th>\n<th>Don't buy when…</th>\n<th>Sell when…</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>It passes the pillars and the red-flag check</td>\n<td>There's a red flag you can't explain</td>\n<td>The target hits: sell about half</td>\n</tr>\n<tr>\n<td>It's the leader, in your window</td>\n<td>It's stretched far above VWAP / the 9 EMA</td>\n<td>Your stop is hit — no debate</td>\n</tr>\n<tr>\n<td>A clean pullback forms on light volume</td>\n<td>It just spiked, or just reopened from a halt</td>\n<td>An exit signal appears (L17)</td>\n</tr>\n<tr>\n<td>The trigger fires (first new-high candle)</td>\n<td>Room to the high is less than 2× your risk</td>\n<td>The MACD turns negative: no new buys</td>\n</tr>\n<tr>\n<td>You already know your stop and size</td>\n<td>You're past max loss or 3 strikes</td>\n<td>Your window closes</td>\n</tr>\n</tbody>\n</table></div>\n<h2>6. The printable checklist</h2>\n<p>See the <strong>Stock selection checklist</strong> below the video. If a box stays empty, size down or skip.</p>\n<h2>7. Drills (15 minutes a day, no money needed)</h2>\n<ol>\n<li>At 7:30 AM CT, write your top 3 gappers and grade each A / B / skip.</li>\n<li>For each, find the headline and its time stamp: A-grade or fluff?</li>\n<li>Look up float (and its date), recent splits and filings on EDGAR. Any red flags?</li>\n<li>At 9:30 AM CT, check: did your #1 actually lead? Write why or why not.</li>\n<li>Weekly: compare your grades with what happened. Which pillar predicted best for you?</li>\n</ol>\n<h2>8. Common mistakes</h2>\n<p>Buying a \"+300%\" gainer without opening its chart · trusting a pre-split float · ignoring an S-3/ATM · trading a stale runner because it's still green · trading past your window because one stock is still moving.</p>\n<h2>9. Practice (answers in the key)</h2>\n<ol>\n<li>A stock is +65% premarket; EDGAR shows a 424B5 prospectus filed at 7:05 AM CT today. What does that probably mean?</li>\n<li>Your scanner shows +3,800%, volume 2,000 shares. What do you do?</li>\n<li>Room to the high is 18¢; your stop is 10¢ away. Buy?</li>\n<li>It's 10:45 AM CT; the leader just broke out again. What do the timing rules say?</li>\n</ol>\n<h2>Sources</h2>\n<ul>\n<li>Ross Cameron (YouTube, accessed Dec 9 2026): <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=zZPvL7Qrlkc\">Stock Selection in a Hot Market vs Cold Market</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=spaw93SAySQ\">How I Turned $2,000 into $105,951.28 in 46 Days (Day Trading Strategy)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=8SWCCRLg1p0\">Ultimate Guide to Trading in a Small Account</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=0AcHTBTN35E\">Home Runs vs Base Hits (Hot Market vs Cold Market)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=LZEBsgHn-OA\">Top 3 Catalysts That Produced +$339k in November (GAME PLAN for December)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=m5zu_X-_51I\">How I Made $1,000,000 in 51 Days of Day Trading (Full Training)</a>.</li>\n<li>Nasdaq listing-standards proposal (Sept 3 2025); SEC approval order, Federal Register (May 19 2026); SEC EDGAR full-text search.</li>\n<li>Market and reference data: Massive SIP 1-minute bars, splits and float endpoints (read-only).</li>\n</ul>",
   "keyHtml": "<h1>Lesson L20 · Quiz and practice answer key (Stock Selection, Part 2)</h1>\n<ul>\n<li>Practice 1: A <strong>424B5</strong> is a prospectus supplement: the company is likely <strong>selling shares now</strong> (an offering). Expect new supply; skip or be very careful.</li>\n<li>Practice 2: A <strong>phantom gainer</strong>: bad data. Ignore it.</li>\n<li>Practice 3: 18¢ ÷ 10¢ = 1.8 : 1 — <strong>under 2 : 1, pass.</strong></li>\n<li>Practice 4: Outside the best window (~6:00–9:00 AM CT). Lower odds: smaller size or no trade, per your own journal.</li>\n</ul>\n<p><strong>Video quiz:</strong> Q1 B (sell new shares into a rally) · Q2 C (phantom gainer) · Q3 A (offerings often follow; old float wrong) · Q4 B (~6:00–8:30 AM CT) · Q5 A (no: 1.5 : 1).</p>"
  },
  {
   "n": 21,
   "status": "ready",
   "title": "The Strategy, Part 4: 2 : 1 Reward-to-Risk & Setting Up the Trade",
   "short": "The Strategy 4: 2 : 1 & the Pre-Buy Setup",
   "unitCode": "J4",
   "unit": "The Strategy",
   "duration": "10:09",
   "video": "videos/lesson21.mp4",
   "poster": "assets/img/lesson21_poster.jpg",
   "thumb": "assets/img/lesson21_thumb.jpg",
   "seconds": 609.5,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 41.8,
     "label": "PART 1",
     "title": "Do it on a real chart"
    },
    {
     "t": 60.9,
     "label": "CHART",
     "title": "Step 2 · Draw The Stop Line At The Pullback Low"
    },
    {
     "t": 80.3,
     "label": "CHART",
     "title": "Step 3 · Draw The Target Line At The Next Level"
    },
    {
     "t": 98.3,
     "label": "CHART",
     "title": "Step 4 · Eyeball It: Is The Top Gap 2× The Bottom Gap?"
    },
    {
     "t": 193.8,
     "label": "CHART",
     "title": "What Happened · XHG 8:58–9:20 CT"
    },
    {
     "t": 214.1,
     "label": "PART 2",
     "title": "See the ratio: TradingView's Long Position tool"
    },
    {
     "t": 246.5,
     "label": "PART 3",
     "title": "Why 2 : 1 works (short version)"
    },
    {
     "t": 277.7,
     "label": "PART 4",
     "title": "What breaks it"
    },
    {
     "t": 341.1,
     "label": "PART 5",
     "title": "The pre-buy checklist"
    },
    {
     "t": 379,
     "label": "PART 6",
     "title": "Worked examples"
    },
    {
     "t": 416.5,
     "label": "CHART",
     "title": "Bad · CODX 8:05–8:22 CT · Dec 9 · No Room, No Trade"
    },
    {
     "t": 452.4,
     "label": "PART 7",
     "title": "Practice: the 5-rep drill"
    },
    {
     "t": 507.9,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "Hands-on: on a real XHG chart, spot the pullback, draw the stop and target lines, eyeball 2 : 1, size from your $25 rule and run your Webull hotkeys; then the TradingView Long Position tool, why 2 : 1 works (short), what breaks it, a nine-step pre-buy checklist, good and bad examples, and a 5-rep paper drill.",
   "learn": [
    "How to execute 2 : 1 on a real chart: spot the pullback, draw a stop line and a target line, and eyeball whether the target gap is at least twice the stop gap.",
    "How to get it for real: stop first at a logical level, target at the closest resistance, skip anything under 2 : 1, size from the stop, sell half at 2R.",
    "A nine-step checklist and hotkey sequence to run right before you press Shift+1, TradingView's Long Position tool, and a 5-rep paper drill."
   ],
   "takeaways": [
    "Execution in six moves: spot the pullback · stop line at its low · target line at the next level · eyeball 2× · size · hotkeys.",
    "At 2 : 1 you break even winning about 1 in 3; at 1 : 1 you need 1 in 2.",
    "The chart sets the stop and target; your money only sets the share count: $25 ÷ (stop distance + ~5¢).",
    "Target not at least 2× the stop distance? Skip the trade.",
    "Sell half at 2 : 1 and move the stop to break-even; never widen the stop or sell at 0.5R.",
    "Webull stops don't trigger before 8:30 CT; cancel a resting stop before pressing Shift+Z."
   ],
   "extras": [
    {
     "heading": "Execute it on the chart: six moves",
     "text": "Lines and a glance, not a calculator.",
     "steps": [
      {
       "title": "1 · Spot the pullback",
       "detail": "A surge on volume, then a quiet dip that holds VWAP."
      },
      {
       "title": "2 · Stop line at the pullback low",
       "detail": "Or the 1-min candle low / just under VWAP / just under a round number."
      },
      {
       "title": "3 · Target line at the next level",
       "detail": "High of day · next whole/half dollar · recent high. The closest one."
      },
      {
       "title": "4 · Eyeball it",
       "detail": "Stack the stop gap twice above your entry. Target above that line? Go. Below? Skip."
      },
      {
       "title": "5 · Size it",
       "detail": "$25 ÷ (stop gap + 5¢) → type it in TurboTrader."
      },
      {
       "title": "6 · Hotkeys",
       "detail": "Shift+1 · attach stop (after 8:30 CT) · Shift+D at 2:1 · stop to break-even · cancel stop → Shift+Z."
      }
     ]
    },
    {
     "heading": "Pre-buy checklist (right before you click)",
     "text": "Every step, every trade. Paper first.",
     "steps": [
      {
       "title": "Stock passes the 5 pillars, it's the leader, no red flags",
       "detail": "And it's 8:30–10:00 AM CT."
      },
      {
       "title": "Entry level",
       "detail": "E.g. 1¢ over the prior candle's high."
      },
      {
       "title": "Stop at a logical level, marked",
       "detail": "Pullback low · 1-min candle low · VWAP · round number."
      },
      {
       "title": "Target, marked",
       "detail": "Closest of high of day · next resistance · $X.00 / $X.50."
      },
      {
       "title": "Ratio ≥ 2 : 1",
       "detail": "Target distance ≥ 2 × stop distance, or skip."
      },
      {
       "title": "Shares = $25 ÷ (stop distance + ~5¢)",
       "detail": "Round down. Not 100? Change it in TurboTrader."
      },
      {
       "title": "Spread under ~1.5%",
       "detail": "About 5¢ on a $3.50 stock."
      },
      {
       "title": "Orders tab: 0 working orders",
       "detail": ""
      },
      {
       "title": "Write entry · stop · target · shares",
       "detail": "Then press Shift+1."
      }
     ]
    },
    {
     "heading": "One-page cheat sheet",
     "text": "",
     "steps": [
      {
       "title": "1 · Stop first",
       "detail": "Where the setup is proven wrong."
      },
      {
       "title": "2 · Target",
       "detail": "The closest place sellers show up."
      },
      {
       "title": "3 · ≥ 2 : 1 or skip",
       "detail": "Break-even at 2 : 1 ≈ 33% winners."
      },
      {
       "title": "4 · Shares from the stop",
       "detail": "$25 max risk ÷ realistic stop distance."
      },
      {
       "title": "5 · Hotkeys",
       "detail": "Shift+1 buy @Ask+5¢ (100 sh) · Shift+D sell half @Bid−5¢ · Shift+Z sell all @Bid−5¢."
      },
      {
       "title": "6 · Manage",
       "detail": "Half at 2 : 1 · stop to break-even · rest at next target or exit signal."
      },
      {
       "title": "7 · Webull stops",
       "detail": "Mental before 8:30 CT; cancel a resting stop before Shift+Z."
      },
      {
       "title": "8 · Never",
       "detail": "Widen the stop · sell at 0.5R · trade past −$75 for the day."
      }
     ]
    },
    {
     "heading": "Paper drill: 5 reps a day",
     "text": "Webull Paper Trading + TradingView side by side.",
     "steps": [
      {
       "title": "Rep 1",
       "detail": "Find a pullback, draw stop + target, eyeball 2:1, say go/skip out loud."
      },
      {
       "title": "Rep 2",
       "detail": "Same, on a different stock."
      },
      {
       "title": "Rep 3",
       "detail": "Add TradingView's Long Position tool: does its ratio match your eyeball?"
      },
      {
       "title": "Rep 4",
       "detail": "Full paper sequence: size → Shift+1 → stop → Shift+D at 2:1 → BE → cancel stop → Shift+Z."
      },
      {
       "title": "Rep 5",
       "detail": "Same, timed: checklist to Shift+1 in under 30 seconds."
      },
      {
       "title": "Journal",
       "detail": "Entry · stop · target · shares · go/skip · what happened."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "On the chart, the gap from your buy line down to the stop line is 10¢. Where must the target line be (at least)?",
     "opts": [
      "5¢ above your buy",
      "10¢ above your buy",
      "20¢ above your buy"
     ],
     "ans": 2,
     "why": "Stack the stop gap twice above entry. Below that line → skip."
    },
    {
     "q": "In TradingView's Long Position tool, where do you read the ratio?",
     "opts": [
      "The label in the middle of the drawing",
      "The chart's title bar",
      "The volume pane"
     ],
     "ans": 0,
     "why": "It shows Risk/Reward and, with Inputs set, Qty."
    },
    {
     "q": "At 2 : 1, about what win rate breaks even (before costs)?",
     "opts": [
      "50%",
      "About 33%",
      "About 67%"
     ],
     "ans": 1,
     "why": "Risk ÷ (risk + reward) = 1 ÷ 3."
    },
    {
     "q": "Where does the stop go?",
     "opts": [
      "Where the loss feels OK",
      "Where the setup is proven wrong (e.g. the pullback low)",
      "Always 5% below entry"
     ],
     "ans": 1,
     "why": "The chart sets the stop; money sets the shares."
    },
    {
     "q": "Max risk $25, stop 20¢ away (ignoring slippage). Shares?",
     "opts": [
      "125",
      "250",
      "25"
     ],
     "ans": 0,
     "why": "$25 ÷ $0.20 = 125."
    },
    {
     "q": "Your Shift+1 buys at Ask + 5¢ and your stop is 10¢ away. Realistic risk per share?",
     "opts": [
      "10¢",
      "Up to about 15¢",
      "5¢"
     ],
     "ans": 1,
     "why": "Size from 15¢: $25 ÷ $0.15 ≈ 160 shares."
    },
    {
     "q": "Price hits your 2 : 1 target. The plan says…",
     "opts": [
      "Sell half (Shift+D) and move the stop to break-even",
      "Move the target higher",
      "Sell nothing"
     ],
     "ans": 0,
     "why": "Lock ~1R on the trade; let the rest run."
    },
    {
     "q": "7:45 AM CT on Webull, your stop price is hit. Your stop order…",
     "opts": [
      "Fills at the stop",
      "Doesn't trigger: sell yourself with Shift+Z",
      "Fills at the open"
     ],
     "ans": 1,
     "why": "Webull stop orders don't trigger premarket."
    },
    {
     "q": "9:20 AM CT: a stop order is resting and you press Shift+Z. It's rejected. Why?",
     "opts": [
      "The market is closed",
      "Reverse position: stop + sell would exceed your shares. Cancel the stop first",
      "Hotkeys don't work after 9:00"
     ],
     "ans": 1,
     "why": "Cancel the resting stop, then Shift+Z."
    },
    {
     "q": "Stop 30¢ away, target 20¢ away. You…",
     "opts": [
      "Skip it",
      "Buy half size",
      "Move the target higher"
     ],
     "ans": 0,
     "why": "Under 1 : 1; room must be at least 2× the stop."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L21 (Unit J4): 2 : 1 reward-to-risk — how to actually execute it, right before you click buy</h1>\n<p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET. Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Real data: XHG, CODX, GDHG and TROO on <strong>Wed Dec 9 2026</strong>, Massive SIP 1-minute bars and reference data pulled read-only (nothing written on the server, keys never printed). Halts are <strong>inferred from gaps in the 1-minute bars</strong> (I), not from an official halt feed. <strong>Real prices, example sizes</strong>: no one is claimed to have taken these trades. Not affiliated with or endorsed by Ross Cameron.</p>\n<h2>1. Capability</h2>\n<p>On a live or replayed chart you can, in about 30 seconds: spot the pullback, draw a stop line and a target line, <strong>eyeball</strong> whether the target gap is at least twice the stop gap, size the shares from your $25 rule, and run your Webull hotkey sequence — or skip the trade. Very little math: lines, a glance, one division.</p>\n<h2>2. Do it on a real chart: XHG, Wed Dec 9 2026, 9:06 CT (V data)</h2>\n<p><strong>Step 1 · Spot the pullback.</strong> At 9:01 XHG surged on volume. Then three quiet red candles (9:03–9:05) pulled back while holding VWAP. The lowest point of the dip, at 9:05, was <strong>$3.87</strong>.</p>\n<p><strong>Step 2 · Draw the stop line at the pullback low.</strong> A horizontal line at $3.87. Below it, the pullback failed and you're wrong. The chart picks the stop, not your feelings. Other logical stop spots: the low of the 1-minute candle you buy out of; just under VWAP; just under a half or whole dollar.</p>\n<p><strong>Step 3 · Draw the target line at the next level.</strong> Zoom out. The high of day from the 8:30 pop was <strong>$4.38</strong>: that's the target. Mark the speed bumps on the way too: the <strong>$4.00</strong> whole dollar and a recent high at <strong>$4.11</strong>. Targets come from the chart: high of day, the next whole/half dollar, a recent high. Use the <strong>closest</strong> real level; wishing doesn't create room.</p>\n<p><strong>Step 4 · Eyeball it.</strong> Your buy is 1¢ over the last candle's high: <strong>$3.98</strong>. The gap down to the stop is 11¢. Imagine that gap stacked <strong>twice</strong> above your entry: you land near <strong>$4.20</strong>. Is the target line above that? $4.38 is → <strong>2 : 1 or better, green light.</strong> If the target sat below the double-gap line, you'd skip — no arguing. (Here the ratio is about 3.6 : 1 to the high of day, but only ~1.2 : 1 to the $4.11 speed bump; some traders sell a small piece there.)</p>\n<p><strong>Step 5 · Size the shares from the stop.</strong> Your rule: $25 max risk. Your buy hotkey pays up to 5¢ above the ask, so add ~5¢: 11¢ + 5¢ = 16¢ → $25 ÷ $0.16 ≈ <strong>150 shares</strong>. Type 150 into TurboTrader (Shift+1 sends 100 by default).</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Stop gap</th>\n<th>+ ~5¢ slippage</th>\n<th>$25 ÷</th>\n<th>Shares</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>5¢</td>\n<td>10¢</td>\n<td>$25 ÷ $0.10</td>\n<td>250</td>\n</tr>\n<tr>\n<td>11¢ (XHG)</td>\n<td>16¢</td>\n<td>$25 ÷ $0.16</td>\n<td><strong>150</strong></td>\n</tr>\n<tr>\n<td>20¢</td>\n<td>25¢</td>\n<td>$25 ÷ $0.25</td>\n<td>100</td>\n</tr>\n<tr>\n<td>45¢</td>\n<td>50¢</td>\n<td>$25 ÷ $0.50</td>\n<td>50</td>\n</tr>\n</tbody>\n</table></div>\n<p><strong>Step 6 · The hotkey sequence (Webull Desktop).</strong>\n1. <em>Before:</em> Orders tab shows <strong>0 working orders</strong>; quantity set in TurboTrader.\n2. <em>At the trigger:</em> <strong>Shift+1</strong> — buy limit at Ask + 5¢, extended hours on.\n3. <em>Right after the fill:</em> after 8:30 AM CT, attach a stop at $3.87. Before 8:30, Webull stop orders don't trigger — your stop is a <strong>mental stop</strong> and the exit is <strong>Shift+Z</strong>.\n4. <em>At 2 : 1 ($4.20):</em> <strong>Shift+D</strong> — sell half at Bid − 5¢.\n5. <em>Then:</em> move the stop on the rest to <strong>$3.98</strong> (break-even).\n6. <em>Exit the rest:</em> <strong>cancel the resting stop first</strong>, then <strong>Shift+Z</strong> (sell all at Bid − 5¢). A resting stop plus a Shift+Z sell can be rejected as a <strong>reverse position</strong>, because together they'd sell more shares than you own.</p>\n<p><strong>What happened (V):</strong> $4.20 traded at 9:08 (high $4.42), the stock paused (inferred halt), and reopened at <strong>$4.57</strong> (9:13). Half at 2 : 1, the rest protected at break-even. Real prices, example size; no one is claimed to have taken it, and many setups like this fail. The process is the point.</p>\n<h2>3. See the ratio with TradingView's Long Position tool</h2>\n<ol>\n<li>In the left drawing toolbar, pick <strong>Long Position</strong> (or search \"Long position\").</li>\n<li>Click your buy price ($3.98). A <strong>green</strong> box (profit zone) and a <strong>red</strong> box (loss zone) appear.</li>\n<li>Drag the red box's bottom edge to your stop ($3.87).</li>\n<li>Drag the green box's top edge to your target ($4.38).</li>\n<li>Read the middle label: <strong>Risk/Reward ratio</strong> — you want <strong>2 or more</strong>. It updates as you drag.</li>\n<li>Double-click the drawing → <strong>Inputs</strong>: set Account size and <strong>Risk = 25</strong> in dollars (lot size 1). The label's <strong>Qty</strong> is your share count. Trim a few shares for hotkey slippage.</li>\n</ol>\n<p>Source: <a target=\"_blank\" rel=\"noopener\" href=\"https://www.tradingview.com/support/solutions/43000517002-long-position-drawing-tool/\">TradingView — Long position drawing tool</a>.</p>\n<h2>4. Why 2 : 1 works (the short version)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>If your winners are…</th>\n<th>You break even winning…</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>half your losers (1 : 2)</td>\n<td>2 of 3 trades</td>\n</tr>\n<tr>\n<td>the same as your losers (1 : 1)</td>\n<td>1 of 2 trades</td>\n</tr>\n<tr>\n<td><strong>twice your losers (2 : 1)</strong></td>\n<td><strong>1 of 3 trades</strong></td>\n</tr>\n</tbody>\n</table></div>\n<p>Ten trades at $25 risk with 4 winners: at 1 : 1 you're <strong>−$50</strong>; at 2 : 1, <strong>+$50</strong> — same trades (before costs; example math, not a forecast).</p>\n<p><strong>How Ross frames it (S, our words):</strong> he talks about his <strong>profit-loss ratio</strong> (average winner ÷ average loser) and says that at 2 : 1 you can be right only about a third of the time and still break even — you've \"set the bar low\" (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=hLn6LrlXgAE\">The Only Candlestick Pattern You'll Ever Need (full training)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=5AV2OLWD1gc\">Top 5 Reasons Why Traders Lose Money</a>). The trap is the <strong>inverted</strong> ratio, small winners and big losers, where you might need ~75% accuracy (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=Is9TTagKKjI\">5 Rules For Selling Losers Faster!</a>). On his <strong>first pullback</strong>, entry = first candle to make a new high, stop = pullback low, target = high of day, and he wants about 2 : 1 room (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">5-step class</a>). <strong>Honest note:</strong> his own reports show realized ratios often nearer 1 : 1 to ~1.75 : 1 with ~70% accuracy (e.g. average winner ~$3,500 vs loser ~$2,000 in one year — <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=8SWCCRLg1p0\">Ultimate Guide to Trading in a Small Account</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=spaw93SAySQ\">How I Turned $2,000 into $105,951.28 in 46 Days (Day Trading Strategy)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=y-sFO1ouTX4\">How I Made $175,767.72 in 3 Hours of Day Trading (Full Training)</a>). So 2 : 1 is the <strong>check you make before buying</strong>; your journal shows what you actually get. Self-reported, unaudited.</p>\n<h2>5. What breaks it</h2>\n<ul>\n<li><strong>Moving the stop lower.</strong> A 10¢ plan becomes a 30¢ loss = −3R; one of those erases three normal wins.</li>\n<li><strong>Selling at half the plan.</strong> Taking +5¢ on a 10¢ stop turns 2 : 1 into 1 : 2.</li>\n<li><strong>Slippage.</strong> Small caps jump; your hotkeys pay up to 5¢ each way. On a 10¢ stop that can add half again to the real risk — which is why you size from stop gap + 5¢.</li>\n</ul>\n<h2>6. Your rules</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Rule / key</th>\n<th>What it does</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Max risk</td>\n<td><strong>$25 per trade</strong> · stop for the day at <strong>−$75</strong> · trade <strong>8:30–10:00 AM CT</strong></td>\n</tr>\n<tr>\n<td><strong>Shift + 1</strong></td>\n<td>Buy · limit at <strong>Ask + $0.05</strong> · <strong>100 shares</strong> · extended hours on</td>\n</tr>\n<tr>\n<td><strong>Shift + D</strong></td>\n<td>Sell <strong>50%</strong> · limit at <strong>Bid − $0.05</strong></td>\n</tr>\n<tr>\n<td><strong>Shift + Z</strong></td>\n<td>Sell <strong>100%</strong> · limit at <strong>Bid − $0.05</strong></td>\n</tr>\n<tr>\n<td>Quantity</td>\n<td>Change it in <strong>TurboTrader</strong> before Shift+1 if your size isn't 100</td>\n</tr>\n<tr>\n<td>Stops</td>\n<td>Don't trigger before 8:30 CT on Webull (mental stop + Shift+Z). After 8:30, attach one — and cancel it before Shift+Z.</td>\n</tr>\n</tbody>\n</table></div>\n<h2>7. The pre-buy checklist (right before you click)</h2>\n<ol>\n<li>Stock passes the five pillars (L19), it's the leader, no red flags (L20), and it's 8:30–10:00 CT.</li>\n<li>Entry level: e.g. 1¢ over the prior candle's high.</li>\n<li>Stop line at the logical level.</li>\n<li>Target line at the closest next level.</li>\n<li>Eyeball: top gap ≥ 2 × bottom gap? No → skip.</li>\n<li>Shares = $25 ÷ (stop gap + ~5¢), rounded down; set in TurboTrader.</li>\n<li>Spread under ~1.5% of price (≈ 5¢ on a $3.50 stock).</li>\n<li>Orders tab: 0 working orders.</li>\n<li>Write entry · stop · target · shares. Then <strong>Shift+1</strong>.</li>\n</ol>\n<h2>8. Worked examples</h2>\n<p><strong>Example numbers, $3.50 stock:</strong> buy $3.50, stop $3.40 (10¢), target $3.70 (20¢) → 2 : 1 ✓. 200 shares = $20 planned risk (allowing ~5¢ slippage, 200 × 15¢ = $30 — the stricter size is ~160 shares). At $3.70, <strong>Shift+D</strong> sells 100 → about <strong>+$20</strong> locked (a little less, since it sells at bid − 5¢). Stop on the last 100 → $3.50. Comes back → ≈ +$20 total; runs and you <strong>Shift+Z</strong> at $3.80 → ≈ +$50 total.</p>\n<p><strong>Real bad example — CODX, Dec 9, 8:14 CT (V):</strong> a chase near <strong>$3.53</strong> after a seven-minute spike. Stop line at the last candle's low <strong>$3.14</strong> (39¢ below). Target line at the high of day <strong>$3.63</strong> — only 10¢ above. The top gap is a quarter of the bottom gap: <strong>skip</strong>. It was also premarket (outside your 8:30 start; Webull stops inactive). It traded <strong>$2.86</strong> by 8:17.</p>\n<p><strong>Made-up bad example:</strong> stop 30¢ away, target 20¢ away → skip, however good the chart looks.</p>\n<h2>9. Practice: the 5-rep paper drill</h2>\n<p>Use Webull Paper Trading (same hotkeys) with TradingView open beside it, live or on bar replay.</p>\n<ol>\n<li><strong>Rep 1–2:</strong> find a pullback, draw the stop and target lines, eyeball 2 : 1, say \"go\" or \"skip\" out loud.</li>\n<li><strong>Rep 3:</strong> add the Long Position tool — does its ratio match your eyeball?</li>\n<li><strong>Rep 4:</strong> the full sequence on paper: size → Shift+1 → stop → Shift+D at 2 : 1 → stop to break-even → cancel stop → Shift+Z.</li>\n<li><strong>Rep 5:</strong> the same, timed: checklist to Shift+1 in under 30 seconds.</li>\n<li><strong>After:</strong> journal each rep — entry, stop, target, shares, go/skip, what happened. Daily, until it's boring.</li>\n</ol>\n<h2>10. Common mistakes</h2>\n<p>Buying first and finding the stop later · a target picked from hope · sizing by \"100 shares feels right\" · forgetting hotkey slippage · a resting stop that rejects your Shift+Z · selling at +5¢ out of nerves · moving the stop down \"just this once\".</p>\n<h2>Sources</h2>\n<ul>\n<li>Ross Cameron (YouTube, accessed Dec 9 2026): <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=hLn6LrlXgAE\">The Only Candlestick Pattern You'll Ever Need (full training)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=Is9TTagKKjI\">5 Rules For Selling Losers Faster!</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=5AV2OLWD1gc\">Top 5 Reasons Why Traders Lose Money</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">Growing a $2k Account to $65,662.04 in 30 Days (My Day Trading Strategy)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=8SWCCRLg1p0\">Ultimate Guide to Trading in a Small Account</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=spaw93SAySQ\">How I Turned $2,000 into $105,951.28 in 46 Days (Day Trading Strategy)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=y-sFO1ouTX4\">How I Made $175,767.72 in 3 Hours of Day Trading (Full Training)</a>.</li>\n<li><a target=\"_blank\" rel=\"noopener\" href=\"https://www.tradingview.com/support/solutions/43000517002-long-position-drawing-tool/\">TradingView: Long position drawing tool</a>. Webull premarket stop behavior: see L14. Hotkey settings are this account's own configuration.</li>\n<li>Market data: Massive SIP 1-minute bars (read-only).</li>\n</ul>",
   "keyHtml": "<h1>Lesson L21 · Quiz and practice answer key (2 : 1 and the pre-buy setup)</h1>\n<ul>\n<li>Practice 1: Risk 15¢ → target $5.20 + 30¢ = <strong>$5.50</strong>.</li>\n<li>Practice 2: 12¢ + 5¢ = 17¢ → $25 ÷ $0.17 = 147 → <strong>~145 shares</strong> (round down). Change the quantity in TurboTrader.</li>\n<li>Practice 3: Risk 8¢, room 10¢ → 1.25 : 1. <strong>Skip.</strong></li>\n<li>Practice 4: <strong>Cancel the resting stop first</strong>, then <strong>Shift+Z</strong> (otherwise the sell can be rejected as a reverse position).</li>\n<li>Practice 5: −$70. One more full $25 loss would pass −$75; the safest reading of your rule is <strong>stop for the day</strong> (or risk at most $5 more). Most traders simply stop.</li>\n</ul>\n<p><strong>Video quiz:</strong> Q1 B (~33%) · Q2 C ($4.20) · Q3 A (125, fewer with slippage) · Q4 B (doesn't trigger premarket: Shift+Z) · Q5 A (skip).</p>"
  },
  {
   "n": 22,
   "status": "ready",
   "title": "Stock Selection, Part 3: Reading the Scanner & Picking the Stock",
   "short": "Stock Selection 3: Reading the Scanner & Picking the Stock",
   "unitCode": "S3",
   "unit": "Stock Selection",
   "duration": "11:56",
   "video": "videos/lesson22.mp4",
   "poster": "assets/img/lesson22_poster.jpg",
   "thumb": "assets/img/lesson22_thumb.jpg",
   "seconds": 715.9,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 35.6,
     "label": "PART 1",
     "title": "Two questions and five pillars"
    },
    {
     "t": 99.7,
     "label": "PART 2",
     "title": "The scanner through the morning"
    },
    {
     "t": 122.5,
     "label": "PART 3",
     "title": "What to do when it beeps"
    },
    {
     "t": 147,
     "label": "PART 4",
     "title": "Why the entry price decides the trade"
    },
    {
     "t": 198.5,
     "label": "PART 5",
     "title": "A real morning: the scanner view"
    },
    {
     "t": 261.6,
     "label": "PART 6",
     "title": "Trade the leader: one stock only"
    },
    {
     "t": 315.1,
     "label": "CHART",
     "title": "XHG · The Morning So Far · 8:28-9:05 CT"
    },
    {
     "t": 340.5,
     "label": "CHART",
     "title": "The First Pullback · 9:03-9:05 · Light Volume"
    },
    {
     "t": 365.5,
     "label": "PART 7",
     "title": "The plan, the size, the keys"
    },
    {
     "t": 427.3,
     "label": "CHART",
     "title": "What Happened · XHG 8:58-9:20 CT"
    },
    {
     "t": 509.1,
     "label": "PART 8",
     "title": "A stock you skip"
    },
    {
     "t": 554.4,
     "label": "PART 9",
     "title": "Your iPad: the TradingView screener"
    },
    {
     "t": 614,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "Two questions in order, the five pillars, live gain vs the opening gap, the scanner flow through the morning, what to do when it beeps, why the entry price decides the trade, Ross's PRAN story (told, not charted), then a real trade on XHG from scanner view to sell (Dec 9), a $195-stock example of the same method, a stock you skip (MOBX, Dec 10), your iPad screener steps, a cheat sheet and a quiz.",
   "learn": [
    "Ask the two questions in order: which stocks have unusual buying, then does the chart still offer an entry worth taking.",
    "Read a scanner: five pillars, live gain vs fixed gap, and which list matters at which time of the morning.",
    "Go from alert to exit on a real stock: check the chart, find the pullback, draw stop and target, size, run the hotkeys, and know when to skip."
   ],
   "takeaways": [
    "Trade the leader: only #1, the biggest % gainer that passes all five pillars with the most volume. Ignore #2–#5 unless it fades below VWAP. Nobody passes? No trade.",
    "The scanner finds the stock. The chart decides the trade.",
    "Pillars: $2–20 · up 10%+ · RVOL 5×+ · float under 20M · fresh news. A guide, not a law; XHG broke the float pillar.",
    "Live gain is not the opening gap. Closed $4, opened $5, now $4.40 = gap +25%, live +10%.",
    "When it beeps: daily resistance, 1- and 5-minute charts, first-pullback pattern, spread and Time & Sales.",
    "Entry price decides the ratio: the same stock is 2 : 1 at the break and 1 : 2 if you chase.",
    "Under VWAP, no room, outside 8:30–10 CT, or weak news/float: skip."
   ],
   "extras": [
    {
     "heading": "TRADE THE LEADER: which stock?",
     "text": "One stock only. Confused? Run these three.",
     "steps": [
      {
       "title": "Pick #1",
       "detail": "The biggest % gainer that passes all five pillars AND has the most volume."
      },
      {
       "title": "Ignore #2 to #5",
       "detail": "Unless the leader fades below VWAP. Then move to the next one."
      },
      {
       "title": "Nobody passes? No trade",
       "detail": "A no-trade day is allowed."
      },
      {
       "title": "Read the status",
       "detail": "Below VWAP = no trade · Extended = wait · Pulling back = watch the trigger · Breaking out = buy at the trigger. Our bot's card (being built) will show this."
      }
     ]
    },
    {
     "heading": "Scan to click: the pick-a-stock checklist",
     "text": "Run it on your top 2–3 gainers. Paper first.",
     "steps": [
      {
       "title": "Build the list",
       "detail": "Top gappers before 8:30; top gainers after. Start with the 2–3 biggest % gainers."
      },
      {
       "title": "Pillars pass/fail",
       "detail": "$2–20 · up 10%+ · RVOL 5×+ · float < 20M · fresh news. Note any failure honestly."
      },
      {
       "title": "Read the headline",
       "detail": "Real business news, or a reverse split / old story? Weak news = extra caution."
      },
      {
       "title": "Daily chart",
       "detail": "Any overhead resistance or moving average right above?"
      },
      {
       "title": "1-min and 5-min",
       "detail": "Surge on heavy volume, pullback on light volume, buyers returning? Above VWAP?"
      },
      {
       "title": "Lines",
       "detail": "Stop at the pullback low / under VWAP. Target at the next level. Target gap ≥ 2× stop gap?"
      },
      {
       "title": "Spread and tape",
       "detail": "Tight spread; Time & Sales fills match the price you see."
      },
      {
       "title": "Size and keys",
       "detail": "$25 ÷ (stop gap + 5¢). Orders tab 0 working. Shift+1, stop, Shift+D at 2:1, stop to entry, cancel stop, Shift+Z."
      },
      {
       "title": "Skip rules",
       "detail": "Under VWAP · no room · outside 8:30–10 CT · float or news weak and the chart not clean."
      }
     ]
    },
    {
     "heading": "iPad TradingView screener steps",
     "text": "Your pre-market watchlist, before 8:30 AM CT.",
     "steps": [
      {
       "title": "Stock Screener",
       "detail": "United States → Extended Hours."
      },
      {
       "title": "Pre-market Price",
       "detail": "$2 to $20."
      },
      {
       "title": "Pre-market Change %",
       "detail": "At least 10."
      },
      {
       "title": "Sort and columns",
       "detail": "Sort by biggest gain; show Pre-market Volume."
      },
      {
       "title": "Float and headline",
       "detail": "Check float under 20M; read the headline on the top 2–3."
      },
      {
       "title": "RVOL warning",
       "detail": "No 5× RVOL filter before the bell (it uses regular hours). After the open, use Relative Volume at Time on 5-minute bars."
      }
     ]
    },
    {
     "heading": "One-page cheat sheet",
     "text": "",
     "steps": [
      {
       "title": "1 · Two questions",
       "detail": "Unusual buying today? Then: is there an entry worth taking?"
      },
      {
       "title": "2 · Five pillars",
       "detail": "$2–20 · +10% · 5× RVOL · float < 20M · fresh news."
      },
      {
       "title": "3 · Flow",
       "detail": "Gappers → running-up (6/7/8) → gainers 8:30 → high-of-day alerts."
      },
      {
       "title": "4 · When it beeps",
       "detail": "Daily resistance · 1- and 5-min · pullback pattern · spread + tape."
      },
      {
       "title": "5 · Entry price",
       "detail": "Buy the break, not the chase. 2 : 1 or skip."
      },
      {
       "title": "6 · Lines",
       "detail": "Stop at pullback low / under VWAP. Target ≥ 2× the stop gap."
      },
      {
       "title": "7 · Size + keys",
       "detail": "$25 ÷ stop gap (+5¢) · Shift+1 · Shift+D at 2:1 · stop to entry · cancel stop → Shift+Z."
      },
      {
       "title": "8 · Skip",
       "detail": "Under VWAP · no room · outside 8:30–10 · weak float or news."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "Which question comes first?",
     "opts": [
      "Is the chart worth entering?",
      "Which stocks have unusual buying today?",
      "How many shares?"
     ],
     "ans": 1,
     "why": "The scanner finds the stock; the chart decides the trade."
    },
    {
     "q": "Closed $4, opened $5, now $4.40. The live gain is…",
     "opts": [
      "+25%",
      "+10%",
      "+40%"
     ],
     "ans": 1,
     "why": "+25% is the fixed opening gap; the live gain moves."
    },
    {
     "q": "It's 7:00 AM CT and a stock suddenly accelerates on a headline. Which alert catches that?",
     "opts": [
      "Running-up alert",
      "Top gainers (8:30)",
      "Nothing"
     ],
     "ans": 0,
     "why": "Running-up alerts are for sudden acceleration around 6, 7 and 8 AM."
    },
    {
     "q": "Three stocks pass all five pillars. Which do you trade?",
     "opts": [
      "All three, split size",
      "The biggest % gainer with the most volume (if it holds VWAP)",
      "The cheapest one"
     ],
     "ans": 1,
     "why": "Trade the leader only; ignore #2–#5 unless it fades below VWAP."
    },
    {
     "q": "High $5.70, pullback low $5.41, stop $5.40. Buy at $5.60 (chase). Take it?",
     "opts": [
      "Yes, it's 2 : 1",
      "No: 20¢ risk for 10¢ reward",
      "Yes, half size"
     ],
     "ans": 1,
     "why": "Reward to the old high is only 10¢."
    },
    {
     "q": "XHG: entry $3.97, stop $3.85. The 2 : 1 target is…",
     "opts": [
      "$4.09",
      "$4.21",
      "$4.38"
     ],
     "ans": 1,
     "why": "12¢ risk × 2 = 24¢ above entry."
    },
    {
     "q": "XHG's float was ~46.5M. What's the honest way to treat it?",
     "opts": [
      "Ignore it",
      "Call it an exception and demand a cleaner chart",
      "Wait for a 5% pop"
     ],
     "ans": 1,
     "why": "It breaks the under-20M pillar; extra care is the price of the exception."
    },
    {
     "q": "Your stop is $2.50 away on a $195 stock and your risk is $25. Shares?",
     "opts": [
      "100 (the default)",
      "10",
      "25"
     ],
     "ans": 1,
     "why": "$25 ÷ $2.50 = 10. Change the quantity before Shift+1."
    },
    {
     "q": "On TradingView before 8:30 CT, should you filter for 5× relative volume?",
     "opts": [
      "Yes, always",
      "No: its RVOL uses regular hours; use pre-market volume",
      "Only on Fridays"
     ],
     "ans": 1,
     "why": "After the open, use Relative Volume at Time on 5-minute bars."
    },
    {
     "q": "A stock passes all five pillars but sits under VWAP and was just rejected there. You…",
     "opts": [
      "Buy the dip",
      "Skip it",
      "Chase above the high"
     ],
     "ans": 1,
     "why": "Pillars find the stock. The chart decides."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L22 (Unit S3): Reading the scanner, picking the stock, and a real trade from alert to exit</h1>\n<p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET. Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Real data: XHG, CODX, GDHG and TROO on <strong>Wed Dec 9 2026</strong>, Massive SIP 1-minute bars and reference data pulled read-only (nothing written on the server, keys never printed). Halts are <strong>inferred from gaps in the 1-minute bars</strong> (I), not from an official halt feed. <strong>Real prices, example sizes</strong>: no one is claimed to have taken these trades. Not affiliated with or endorsed by Ross Cameron. This lesson also uses <strong>MOBX on Thu Dec 10 2026</strong> (same feed). Float comes from our bot's cache (finviz/Yahoo-derived), and news comes from public articles linked below.</p>\n<h2>1. Capability</h2>\n<p>You can run a morning like this: build a short list from a scanner (or your iPad screener), apply the five pillars in a minute, open the chart for the top two or three, decide <strong>go or skip</strong> with lines, and — for a go — size it and run your hotkeys from alert to exit. The scanner finds the stock. <strong>The chart decides the trade.</strong></p>\n<h2>2. The two questions, in order (S)</h2>\n<ol>\n<li><strong>Which stocks are getting unusual buying today?</strong> The scanner answers this.</li>\n<li><strong>Does the chart still offer an entry worth taking?</strong> You answer this.</li>\n</ol>\n<p>Ross usually starts with the <strong>two or three biggest % gainers</strong>. An alert is the reason to open the chart; the <strong>price, the volume and the distance to your exit</strong> decide the trade (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=DP4ayEWhmvM\">Master the Bull Flag Trading Pattern TODAY (Step-by-Step Guide)</a> walks the same order: find the stock with scanners, then chart, then entry; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=ocDxrUSE9nA\">Trading Breaking News Was HARD Until I Learned This...</a> shows him asking \"what's the catalyst?\" first).</p>\n<h2>2b. Trade the Leader: one stock only</h2>\n<blockquote>\n<p><strong>TRADE THE LEADER.</strong>\n1. Trade <strong>only the #1 stock</strong>: the <strong>biggest % gainer that passes all five pillars and has the most volume</strong>.\n2. <strong>Ignore #2 to #5</strong>, unless the leader fades <strong>below VWAP</strong>. Then look at the next one.\n3. <strong>If no stock passes, don't trade.</strong> A no-trade day is allowed.</p>\n</blockquote>\n<p><strong>Dec 9, 8:25 AM CT (I, our reading):</strong> CODX led on % and volume and passed all five on paper, but it sat under VWAP ($2.54 vs ~$2.79), so no trade on it. GDHG was also under its VWAP and its only news was a reverse split. XHG was under VWAP too until 9:01, and it <strong>broke the float pillar</strong> (46.5M). Strictly, that morning had no stock passing all five <em>and</em> holding VWAP. We use XHG as a teaching exception and call it that; if you ever trade a float exception, paper first and a clean chart.</p>\n<p><strong>Our bot's scanner (being built; not live yet)</strong> is designed to show <strong>one \"TRADE THE LEADER\" card</strong> with a status line:</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Status</th>\n<th>You do</th>\n<th>XHG on Dec 9 (our reading)</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>Below VWAP</strong></td>\n<td>No trade</td>\n<td>8:37–9:00: every close under VWAP (~$3.86)</td>\n</tr>\n<tr>\n<td><strong>Extended</strong></td>\n<td>Wait</td>\n<td>9:02: ran to $4.11, no pullback yet</td>\n</tr>\n<tr>\n<td><strong>Pulling back</strong></td>\n<td>Watch the trigger</td>\n<td>9:03–9:05: three light-volume red candles</td>\n</tr>\n<tr>\n<td><strong>Breaking out</strong></td>\n<td>Buy at the trigger</td>\n<td>9:06: breaks $3.97</td>\n</tr>\n</tbody>\n</table></div>\n<h2>3. The five pillars (S: Ross's published preferences, a guide and not a law)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Pillar</th>\n<th>Preference</th>\n<th>How to read it</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Price</td>\n<td>$2–$20</td>\n<td>Cheap enough to move; not so cheap the spread eats you</td>\n</tr>\n<tr>\n<td>Gain on the day</td>\n<td>Up ≥ 10%</td>\n<td>Versus yesterday's regular-session close</td>\n</tr>\n<tr>\n<td>Relative volume</td>\n<td>≥ 5× normal</td>\n<td>Today's volume ÷ that stock's normal</td>\n</tr>\n<tr>\n<td>Float</td>\n<td>&lt; ~20M shares</td>\n<td>Few shares available = faster moves</td>\n</tr>\n<tr>\n<td>News</td>\n<td>Fresh</td>\n<td>A headline today that explains the interest</td>\n</tr>\n</tbody>\n</table></div>\n<p>More depth: Lessons 19 and 20 (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=Zdr4n8RSOmQ\">Picking Stocks was HARD Until I Learned This 5 Step Trick</a>).</p>\n<h2>4. Live gain vs the fixed opening gap</h2>\n<p>Closed $4.00 yesterday, opened $5.00 at 8:30 CT: the <strong>opening gap is +25%</strong> and never changes. Now it trades $4.40: the <strong>live gain is +10%</strong>. The gap says how it opened; the live gain says who is still winning. Top-gainer lists use the <strong>live</strong> number.</p>\n<h2>5. The scanner flow through the morning (Central time) (S)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>When</th>\n<th>List / alert</th>\n<th>What you do</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Before 8:30</td>\n<td><strong>Top gappers</strong>: biggest % over yesterday's close</td>\n<td>Check price, float, volume, news on the leaders</td>\n</tr>\n<tr>\n<td>~6, 7 and 8 AM</td>\n<td><strong>Running-up alerts</strong></td>\n<td>Catch a stock accelerating when a headline lands</td>\n</tr>\n<tr>\n<td>8:30</td>\n<td><strong>Top gainers</strong></td>\n<td>The gap is fixed; see who is still leading</td>\n</tr>\n<tr>\n<td>All session</td>\n<td><strong>High-of-day alerts</strong>: new high of day on volume; 5% in 5 min; 10% in 10 min</td>\n<td>The beep: open the chart</td>\n</tr>\n</tbody>\n</table></div>\n<p>The exact list names and refresh rates come from Ross's published scanner notes as summarized by the owner; we do not have a public link, so treat the timings as his habits, not rules of the market.</p>\n<h2>6. When it beeps: four checks</h2>\n<ol>\n<li><strong>Daily chart</strong>: any overhead resistance, a price or moving average where sellers stepped in before?</li>\n<li><strong>1-minute and 5-minute charts</strong>: still moving? Where is a pullback forming?</li>\n<li><strong>The first-pullback pattern</strong>: a <strong>surge on heavy volume</strong>, a <strong>pullback on light volume</strong>, <strong>buyers returning</strong>.</li>\n<li><strong>Spread and Time &amp; Sales</strong>: is the bid-ask spread tight, and what prices are trades really filling at?</li>\n</ol>\n<h2>7. Why the entry price decides the trade</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th></th>\n<th>Buy at</th>\n<th>Stop</th>\n<th>Risk</th>\n<th>Reward (to $5.70)</th>\n<th>Ratio</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Buy the break of $5.50</td>\n<td>$5.50</td>\n<td>$5.40</td>\n<td>10¢</td>\n<td>20¢</td>\n<td><strong>2 : 1 → take</strong></td>\n</tr>\n<tr>\n<td>Chase at $5.60</td>\n<td>$5.60</td>\n<td>$5.40</td>\n<td>20¢</td>\n<td>10¢</td>\n<td><strong>1 : 2 → pass</strong></td>\n</tr>\n</tbody>\n</table></div>\n<p>Setup: it hit $5.70, pulled back to $5.41, and the last red candle's high was $5.49 (example numbers). You can like the stock and still pass on the trade. Real fills differ from plans.</p>\n<h2>8. Ross's PRAN story (S, told, not charted)</h2>\n<p>PRAN hit his scanner near <strong>$2.30</strong>. He saw a <strong>moving average overhead near $2.40</strong> and passed. It fell to <strong>$1.95</strong>. Later a <strong>1-minute flag</strong> formed and he reported buying the break near <strong>$2.20</strong>. The first alert found the stock; waiting gave him a specific price pattern. We have no chart data for PRAN, so none is drawn, and we could not find a public link for the original.</p>\n<h2>9. A real morning: Wed Dec 9 2026, 8:25 AM CT (V)</h2>\n<p>A short list from our data feed (not the whole market):</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Symbol</th>\n<th>Price</th>\n<th>Gain vs close</th>\n<th>RVOL (10-day)</th>\n<th>Float</th>\n<th>News</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>CODX</td>\n<td>$2.54</td>\n<td>+121%</td>\n<td>~30×</td>\n<td>0.4M</td>\n<td>India clearance for a TB test: fresh</td>\n</tr>\n<tr>\n<td>GDHG</td>\n<td>$3.88</td>\n<td>+52%</td>\n<td>~29×</td>\n<td>&lt;1M</td>\n<td>80-for-1 reverse split only: weak</td>\n</tr>\n<tr>\n<td><strong>XHG</strong></td>\n<td><strong>$3.79</strong></td>\n<td><strong>+18%</strong></td>\n<td>~650×</td>\n<td><strong>46.5M</strong></td>\n<td>$30M non-binding term sheet</td>\n</tr>\n</tbody>\n</table></div>\n<ul>\n<li><strong>CODX</strong> passed all five on paper but had already fallen from $3.63 (8:14) to about $2.50 and traded under VWAP: the chart said wait.</li>\n<li><strong>GDHG</strong>: the headline was a share consolidation, not a business catalyst. It faded from ~$4.03 (7:00) to $2.65 (9:00).</li>\n<li><strong>XHG</strong> is our walkthrough. Its <strong>float (~46.5M) breaks the under-20M pillar</strong>; we call that a real-world exception and ask more of the chart. Volume was huge: 5.4M shares by 8:25 vs about 8,000 a day over the previous 10 sessions in our feed (a few thousand a day, which matches one news article). Against a 3-month average (~1.7M) the same volume is only about 3×, so the \"RVOL\" number depends on which average you use. News: a non-binding $30M term sheet for a new \"Future Life\" longevity business (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.rttnews.com/3721885/xchange-tec-stock-up-168-on-30-mln-investment.aspx\">RTTNews</a>).</li>\n</ul>\n<h2>10. XHG on the chart (V): alert to exit</h2>\n<ul>\n<li>~7:00–7:01 AM: first crossed +10% on a burst of volume (about 1,200 shares through 7:00, 3.4M by 8:00).</li>\n<li>8:30 bell: popped to a high of <strong>$4.38</strong>, then flushed to <strong>$3.26</strong> (8:44), and built a base near $3.40–$3.50.</li>\n<li>8:57: surge on volume. <strong>9:01: closed above VWAP (~$3.86)</strong> at $3.975.</li>\n<li><strong>9:03–9:05: three red candles on lighter volume</strong> (~20K, ~17K, ~8K shares vs ~50K and ~44K on the surge candles), holding VWAP. Pullback low <strong>$3.87</strong>, last red candle high <strong>$3.97</strong>.</li>\n</ul>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Plan</th>\n<th>Price</th>\n<th>How you find it</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Buy</td>\n<td>$3.97</td>\n<td>The break of the last red candle's high (9:06)</td>\n</tr>\n<tr>\n<td>Stop</td>\n<td>$3.85 (12¢)</td>\n<td>Just under the pullback low and under VWAP</td>\n</tr>\n<tr>\n<td>2 : 1 target</td>\n<td>$4.21 (24¢)</td>\n<td>Entry + 2 × 12¢</td>\n</tr>\n<tr>\n<td>Bonus level</td>\n<td>$4.38</td>\n<td>High of day</td>\n</tr>\n</tbody>\n</table></div>\n<ul>\n<li><strong>Size:</strong> $25 ÷ $0.12 = <strong>208 shares</strong> on paper. Your hotkey can pay up to 5¢ extra, so for real use $25 ÷ ($0.12 + $0.05) ≈ <strong>147 shares</strong> (the rule from Lesson 21). Type it in TurboTrader.</li>\n<li><strong>Keys:</strong> Orders tab 0 working → <strong>Shift+1</strong> at the break → attach a stop at $3.85 (it is after 8:30, so a real stop works) → <strong>Shift+D</strong> at $4.21 (sell half) → move the stop to your entry → cancel the stop <strong>first</strong>, then <strong>Shift+Z</strong> near $4.35–$4.40.</li>\n<li><strong>What happened:</strong> $4.21 traded in the 9:08 bar (low $4.015, high $4.42). The 1-minute bars then show <strong>no trades 9:09–9:12 (inferred pause)</strong> and a reopen at <strong>$4.57</strong> (9:13); the stock later reached <strong>$10.59</strong>. The plan sold earlier than hindsight would have: judge the plan, not the result. Many setups like this fail; this one worked.</li>\n</ul>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Leg (208 shares, plan prices)</th>\n<th>Move</th>\n<th>Result</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>First half: 104 sh at $4.21</td>\n<td>+24¢</td>\n<td>≈ +$25</td>\n</tr>\n<tr>\n<td>Second half: 104 sh near $4.38</td>\n<td>+41¢</td>\n<td>≈ +$40–45</td>\n</tr>\n<tr>\n<td>Total (risk was $25)</td>\n<td></td>\n<td>≈ +$65–70</td>\n</tr>\n</tbody>\n</table></div>\n<p>Real fills: three hotkey fills about 5¢ off each can trim ~$20. And a failed trade costs about $25, because the stop is always there. Real prices, example size; no one is claimed to have taken this trade.</p>\n<h2>11. Same method on a $195 stock (example numbers, not a real trade)</h2>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>Step</th>\n<th>XHG (real)</th>\n<th>$195 stock (example)</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Buy · stop</td>\n<td>$3.97 · $3.85</td>\n<td>$195.00 · $192.50 ($2.50)</td>\n</tr>\n<tr>\n<td>2 : 1 target</td>\n<td>$4.21</td>\n<td>$200.00</td>\n</tr>\n<tr>\n<td>Shares for $25</td>\n<td>208 (≈147 real)</td>\n<td><strong>10, not the default 100</strong> (100 would risk $250)</td>\n</tr>\n<tr>\n<td>Sell half at 2 : 1</td>\n<td>+$25</td>\n<td>5 sh = +$25</td>\n</tr>\n<tr>\n<td>Runner, stop at entry</td>\n<td>to $4.38 = +$43</td>\n<td>5 sh to $240 = <strong>+$225</strong> (about 9× the risk)</td>\n</tr>\n</tbody>\n</table></div>\n<p>Only the share count changes. A stock above $20 is outside the preferred range: an exception. We have not matched this to any specific real trade; it is arithmetic.</p>\n<h2>12. A stock you skip: MOBX, Thu Dec 10 2026 (V)</h2>\n<ul>\n<li>Up ~19% (prev close $1.75), float ~1.6M, ~36M shares by 11:30. At <strong>11:31</strong> it jumped on ~320K shares (high $2.14), so it could trip a \"5% in 5 minutes\" alert.</li>\n<li><strong>Under VWAP (~$2.11)</strong>: no 1-minute candle from 10:15 to 11:55 closed above it. 11:31 spiked to $2.14 and closed <strong>$2.085: rejected</strong>. It drifted to $1.98.</li>\n<li>The lines: buy ~$2.09, stop $1.99 (10¢). VWAP is 2¢ above; the highest price since the bell, $2.20 (8:41), is 11¢ above. About <strong>1 : 1 at best</strong> with a wall in the middle → <strong>skip</strong>. It is also past your 10:00 AM CT window.</li>\n<li>The big move was yesterday; we found no fresh news today.</li>\n</ul>\n<h2>13. Your iPad: the TradingView stock screener</h2>\n<ol>\n<li><strong>Stock Screener → United States → Extended Hours.</strong></li>\n<li><strong>Pre-market Price:</strong> $2 to $20.</li>\n<li><strong>Pre-market Change %:</strong> at least 10.</li>\n<li><strong>Sort</strong> by biggest gain; show <strong>Pre-market Volume</strong>.</li>\n<li>Check <strong>float</strong> under 20M and <strong>read the headline</strong> on the top 2–3.</li>\n<li><strong>Do not</strong> add a 5× relative-volume filter before the bell: TradingView's Relative Volume uses regular-hours data and can hide the names you want. After the open, use <strong>Relative Volume at Time</strong> on 5-minute bars.</li>\n</ol>\n<p>Sources: <a target=\"_blank\" rel=\"noopener\" href=\"https://www.tradingview.com/support/solutions/43000502613-how-to-see-the-pre-market-post-market-data-in-the-screener/\">How to see pre-market / post-market data in the Screener</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.tradingview.com/support/solutions/43000775782-how-are-the-most-popular-filters-connected-with-pre-market-and-post-market-calculated/\">Pre-market and post-market filters</a>. Column names can change; check the screener's own labels.</p>\n<p><strong>Coming:</strong> our own bot's scanner, being built now, will give you these lists and beeps on your phone.</p>\n<h2>14. Practice</h2>\n<ol>\n<li>Before the bell on a trading day, build your iPad list. Pick the top 2–3 and read each headline.</li>\n<li>For each, write the pillars (pass/fail), then open the 1-minute chart: surge, pullback, light volume?</li>\n<li>Draw the stop and target lines; say <strong>go</strong> or <strong>skip</strong> out loud. Check the target gap is ≥ 2× the stop gap.</li>\n<li>For one \"go\", run the full paper sequence from Lesson 21: size → Shift+1 → stop → Shift+D at 2 : 1 → stop to entry → cancel stop → Shift+Z.</li>\n<li>Journal: symbol, pillars, entry, stop, target, shares, go/skip, result.</li>\n</ol>\n<h2>15. Common mistakes</h2>\n<p>Buying the alert without opening the chart · judging by % gain alone · ignoring weak news (a reverse split is not a catalyst) · chasing above the planned entry · trading a stock under VWAP · forgetting the float exception costs you margin for error · using the default 100 shares on a stock with a wide stop · judging the plan by what happened after you sold.</p>\n<h2>Sources</h2>\n<ul>\n<li>Ross Cameron (YouTube, accessed Dec 10 2026): <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=DP4ayEWhmvM\">Master the Bull Flag Trading Pattern TODAY (Step-by-Step Guide)</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=ocDxrUSE9nA\">Trading Breaking News Was HARD Until I Learned This...</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=Zdr4n8RSOmQ\">Picking Stocks was HARD Until I Learned This 5 Step Trick</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=xGIa8Vg0PWM\">Growing a $2k Account to $65,662.04 in 30 Days (My Day Trading Strategy)</a>. Scanner flow, pillars and the PRAN story: Ross's published scanner guide and stock-selection handout as summarized in the owner's notes (no public link found).</li>\n<li>News: <a target=\"_blank\" rel=\"noopener\" href=\"https://www.rttnews.com/3721885/xchange-tec-stock-up-168-on-30-mln-investment.aspx\">RTTNews on XHG</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.stocktitan.net/news/CODX/co-diagnostics-joint-venture-co-sara-diagnostics-receives-cdsco-btf8tlw825um.html\">StockTitan: CODX press release</a>; <a target=\"_blank\" rel=\"noopener\" href=\"https://www.benzinga.com/markets/equities/26/12/63981993/golden-heaven-group-shares-surge-overnight-reverse-stock-split\">Benzinga: GDHG reverse split</a>.</li>\n<li>TradingView help pages linked in section 13. Market data: Massive SIP 1-minute and daily bars (read-only); floats from our bot's cache.</li>\n</ul>",
   "keyHtml": "<h1>Lesson L22 · Quiz and practice answer key (the scanner, the pick and the trade)</h1>\n<ul>\n<li>Q1 <strong>B</strong>: unusual buying first; the chart question second.</li>\n<li>Q2 <strong>B</strong>: +10% live (the +25% gap is fixed).</li>\n<li>Q3 <strong>B</strong>: chase = risk 20¢ for 10¢.</li>\n<li>Q4 <strong>B</strong>: $3.97 + 2 × 12¢ = $4.21.</li>\n<li>Q5 <strong>B</strong>: skip; pillars find, the chart decides.</li>\n<li>Leader question <strong>B</strong>: only the biggest % gainer with the most volume, and only while it holds VWAP.</li>\n<li>$195 example: $25 ÷ $2.50 = 10 shares; half (5 sh) at $200 = +$25; runner to $240 = 5 × $45 = +$225.</li>\n<li>XHG sizing: $25 ÷ $0.12 = 208 on paper; ÷ $0.17 ≈ 147 with hotkey slippage.</li>\n</ul>"
  },
  {
   "n": 23,
   "status": "ready",
   "title": "Ultimate Guide, Part 1: The Yes/No Test, Your Platform & Your Account",
   "short": "Ultimate Guide 1: Yes/No Test, Platform & Account",
   "unitCode": "U1",
   "unit": "The Ultimate Day Trading Guide",
   "duration": "8:06",
   "video": "videos/lesson23.mp4",
   "poster": "assets/img/lesson23_poster.jpg",
   "thumb": "assets/img/lesson23_thumb.jpg",
   "seconds": 486.2,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 30.1,
     "label": "PART 1",
     "title": "The 10 steps, and where they live"
    },
    {
     "t": 59.8,
     "label": "PART 2",
     "title": "The two-check test"
    },
    {
     "t": 189.3,
     "label": "PART 3",
     "title": "Step 1 · Your platform"
    },
    {
     "t": 272.5,
     "label": "PART 4",
     "title": "Step 2 · How much money"
    },
    {
     "t": 331.9,
     "label": "PART 5",
     "title": "Your metrics"
    },
    {
     "t": 388.3,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "Ross Cameron's 3-hour Ultimate Day Trading Guide, rebuilt simply: his 10 steps mapped to six lessons, the two-check yes/no test (MACD positive, no heavy red volume) on original good-vs-bad charts, what a platform and simulator must do, the one-share trick, what a $600 cash account can realistically make, cash vs margin (with the 2026 rule change), and the metrics that turned his career around.",
   "learn": [
    "Answer 'should I buy here?' with two checks: 1-minute MACD positive and no heavy-volume selling. One no = no.",
    "Pick and set up a platform and simulator, and test hotkeys with the one-share trick.",
    "Know what a $600 cash account can make on a good day, and track net P&L, average win vs loss and accuracy from trade one."
   ],
   "takeaways": [
    "Two checks before every buy: 1-minute MACD positive, and no heavy-volume selling on the red candles. One no = no; not a hard yes = no.",
    "Only after two yeses: buy the first candle that breaks the prior candle's high.",
    "A platform needs reliability, speed, full Level 2, hotkeys and a simulator. Free brokers often skimp on sims because a sim earns no order-flow payment.",
    "Can't test hotkeys in paper? Trade 1 real share.",
    "Ross's rule of thumb: ~10% on a great day, 3-5% on most good days. $600 → ~$60 great, $18-30 normal. A $25 goal fits.",
    "Cash account: proceeds settle T+1. Ross's '$25k for margin' is outdated since Jun 4 2026 (L09).",
    "Track net P&L, average win vs average loss, accuracy; then split by price and time. Big losers are usually outliers outside your core setup."
   ],
   "extras": [
    {
     "heading": "The two-check test (print this)",
     "text": "Run it on every pullback before you think about the entry.",
     "steps": [
      {
       "title": "Check 1 · MACD",
       "detail": "1-minute MACD (12, 26, 9): MACD line above the signal line? Yes / No."
      },
      {
       "title": "Check 2 · Red volume",
       "detail": "Volume bars under the red pullback candles small (lighter than the surge)? Yes / No."
      },
      {
       "title": "One no = no",
       "detail": "Not a hard yes = no. Walk away; another setup will come."
      },
      {
       "title": "Two yeses → entry",
       "detail": "Buy the first candle that breaks the prior candle's high. Stop 1¢ under the pullback low."
      },
      {
       "title": "Target check",
       "detail": "High of day at least 2× the stop distance away? If not, skip (L26)."
      }
     ]
    },
    {
     "heading": "Platform & account setup checklist",
     "text": "Do these once, before real money.",
     "steps": [
      {
       "title": "Webull Desktop on the Mac",
       "detail": "Hotkeys only work there, not on the iPad."
      },
      {
       "title": "Indicators",
       "detail": "1-min: MACD 12/26/9, volume, VWAP, EMA 9/20/200 (L25)."
      },
      {
       "title": "Paper first",
       "detail": "Practice the pattern in Webull paper; Ross: no real money until you're consistently profitable in the sim."
      },
      {
       "title": "One-share test",
       "detail": "Test Shift+1 / Shift+D / Shift+Z with 1 real share; confirm the fills and the extended-hours setting."
      },
      {
       "title": "Journal columns",
       "detail": "Date · time CT · symbol · price bucket · entry · stop · exit · shares · $ result · checks (Y/Y) · notes."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "MACD is positive, but the pullback has big red volume bars. Buy?",
     "opts": [
      "Yes, MACD is positive",
      "No: one no means no",
      "Yes, at half size"
     ],
     "ans": 1,
     "why": "Both checks must say yes. Heavy red volume = sellers in control."
    },
    {
     "q": "Which is NOT on Ross's platform must-have list?",
     "opts": [
      "Hotkeys",
      "A simulator",
      "Commission-free trades"
     ],
     "ans": 2,
     "why": "His list: reliable · fast · full Level 2 · hotkeys · simulator."
    },
    {
     "q": "Ross's 'great day' in a cash account is about…",
     "opts": [
      "1% of the account",
      "10% of the account",
      "50% of the account"
     ],
     "ans": 1,
     "why": "$600 → about $60 on a great day; $18-30 on a normal good day."
    },
    {
     "q": "Which three numbers come first in your metrics?",
     "opts": [
      "Net P&L · avg win vs avg loss · accuracy",
      "Float · RVOL · news",
      "Followers · likes · views"
     ],
     "ans": 0,
     "why": "Then split them by price and by time of day."
    },
    {
     "q": "Ross's losing March came mostly from stocks priced…",
     "opts": [
      "Under $2",
      "Over $10",
      "$2 to $10"
     ],
     "ans": 1,
     "why": "So in April he focused on $2-$10."
    },
    {
     "q": "Both checks say yes. Where is the entry?",
     "opts": [
      "Anywhere on the pullback",
      "First candle to break the prior candle's high",
      "At the high of day"
     ],
     "ans": 1,
     "why": "Buy strength returning, not weakness."
    },
    {
     "q": "Your simulator can't test hotkeys. Ross's workaround?",
     "opts": [
      "Trade 1 share with real money",
      "Skip hotkeys",
      "Trade full size"
     ],
     "ans": 0,
     "why": "Real fills, real halts, real keys, tiny risk."
    },
    {
     "q": "In a cash account, sale proceeds settle…",
     "opts": [
      "Instantly",
      "In a week",
      "T+1: the next business day"
     ],
     "ans": 2,
     "why": "Plan on each dollar making one round trip a day (L08)."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L23 (Unit U1): The yes/no test, your platform and your account (Ross's intro, quiz, steps 1-2)</h1><p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET (CT = ET − 1 hour). Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Source studied: Ross Cameron's public YouTube training <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s\">The Ultimate Day Trading Guide (Full Training Chapters 1-10)</a> (3:06:12), studied word by word from the captions and frame by frame from the video; timestamps below link to the moment in his video. <strong>Every chart on this page is an original Stock School illustration drawn from made-up candles</strong> (labeled ILLUSTRATION), not a copy of his slides or screens. Not affiliated with or endorsed by Ross Cameron or Warrior Trading.</p>\n<h2>1. Capability</h2>\n<p>After this lesson you can look at any pullback and answer <strong>\"should I buy here?\"</strong> with Ross's two-check test in a few seconds, you know what your platform and simulator must do, you know what a $600 cash account can realistically make, and you know which three numbers to track from your first trade.</p>\n<h2>2. The map: Ross's 10 steps → 6 Stock School lessons</h2>\n<div class=\"tw\"><table><thead><tr><th>Ross's step</th><th>Where in his video</th><th>Stock School lesson</th></tr></thead><tbody><tr><td>Intro + opening quiz</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=0s\">0:00</a> – <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=660s\">11:00</a></td><td>L23 (this one)</td></tr><tr><td>1 · Platform</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=660s\">11:00</a></td><td>L23</td></tr><tr><td>2 · How much money to start with</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=1380s\">23:00</a></td><td>L23</td></tr><tr><td>3 · How to manage risk</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=2327s\">38:47</a></td><td>L24</td></tr><tr><td>4 · Scanners</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=2799s\">46:39</a></td><td>L24</td></tr><tr><td>5 · Charts: candles, indicators, levels</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=3570s\">59:30</a></td><td>L25</td></tr><tr><td>5 · Charts: his favorite pattern + exit indicators</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=5280s\">1:28:00</a></td><td>L26</td></tr><tr><td>6 · Where to buy and sell (orders, hours, halts, Level 2, hotkeys)</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=6000s\">1:40:00</a></td><td>L27</td></tr><tr><td>7 · Max loss / daily profit target</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=8203s\">2:16:43</a></td><td>L27</td></tr><tr><td>8 · Trading plan</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=8497s\">2:21:37</a></td><td>L28</td></tr><tr><td>9 · When to scale up</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=9351s\">2:35:51</a></td><td>L28</td></tr><tr><td>10 · Taxes</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=9660s\">2:41:00</a></td><td>L28</td></tr><tr><td>Bonus · beginner mistakes + final quiz</td><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=10800s\">3:00:00</a></td><td>L28</td></tr></tbody></table></div>\n<h2>3. The two-check test (S, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=76s\">1:16</a>–<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=381s\">6:21</a> and again <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=10937s\">3:02:17</a>)</h2>\n<p>Ross opens and closes the whole training with the same game: a chart, and the question <em>\"Should I buy here?\"</em> Every answer comes from two checks:</p>\n<ol><li><strong>MACD on the 1-minute chart is positive</strong> (he says \"open\"): the MACD line is above its signal line.</li><li><strong>No heavy-volume selling on the red candles.</strong> Look at the volume bars under the red pullback candles. Small = fine. Big, bigger than the green surge bars = sellers are in control.</li></ol>\n<blockquote><p><strong>One no = no.</strong> Both checks must say yes. And for a beginner: <strong>if it's not a hard yes, it's a no.</strong> Only after two yeses do you look for the entry: the first candle that makes a new high versus the candle before it.</p></blockquote>\n<h3>Good vs bad, side by side</h3>\n<div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;align-items:start\"><svg viewBox=\"0 0 640 358\" role=\"img\" aria-label=\"A · YES: light-volume pullback, MACD positive (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">A · YES: light-volume pullback, MACD positive</text><text x=\"14\" y=\"355\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"213.6\" y2=\"213.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"216.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"180.9\" y2=\"180.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"183.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"148.1\" y2=\"148.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"151.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"115.3\" y2=\"115.3\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"118.3\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"10\" x2=\"582\" y1=\"82.6\" y2=\"82.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"85.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.80</text><line x1=\"10\" x2=\"582\" y1=\"49.8\" y2=\"49.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"52.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"27.9\" x2=\"27.9\" y1=\"208.7\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"16.4\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"16.4\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"63.6\" x2=\"63.6\" y1=\"208.7\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"52.2\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--down)\"/><rect x=\"52.2\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"99.4\" x2=\"99.4\" y1=\"210.3\" y2=\"215.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"87.9\" y=\"213.6\" width=\"22.9\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"87.9\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"135.1\" x2=\"135.1\" y1=\"210.3\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"123.7\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"123.7\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"170.9\" x2=\"170.9\" y1=\"208.7\" y2=\"215.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"159.4\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--down)\"/><rect x=\"159.4\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"206.6\" x2=\"206.6\" y1=\"208.7\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"195.2\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"195.2\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"242.4\" x2=\"242.4\" y1=\"177.6\" y2=\"213.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"230.9\" y=\"182.5\" width=\"22.9\" height=\"29.5\" style=\"fill:var(--up)\"/><rect x=\"230.9\" y=\"250.9\" width=\"22.9\" height=\"31.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"278.1\" x2=\"278.1\" y1=\"139.9\" y2=\"185.8\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"266.7\" y=\"146.5\" width=\"22.9\" height=\"36.0\" style=\"fill:var(--up)\"/><rect x=\"266.7\" y=\"238.0\" width=\"22.9\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"313.9\" x2=\"313.9\" y1=\"112.1\" y2=\"149.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"302.4\" y=\"120.3\" width=\"22.9\" height=\"26.2\" style=\"fill:var(--up)\"/><rect x=\"302.4\" y=\"245.8\" width=\"22.9\" height=\"36.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"349.6\" x2=\"349.6\" y1=\"84.2\" y2=\"123.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"338.2\" y=\"103.9\" width=\"22.9\" height=\"16.4\" style=\"fill:var(--up)\"/><rect x=\"338.2\" y=\"253.5\" width=\"22.9\" height=\"28.5\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"385.4\" x2=\"385.4\" y1=\"100.6\" y2=\"117.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"373.9\" y=\"103.9\" width=\"22.9\" height=\"9.8\" style=\"fill:var(--down)\"/><rect x=\"373.9\" y=\"272.7\" width=\"22.9\" height=\"9.3\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"421.1\" x2=\"421.1\" y1=\"112.1\" y2=\"126.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"409.7\" y=\"113.7\" width=\"22.9\" height=\"8.2\" style=\"fill:var(--down)\"/><rect x=\"409.7\" y=\"274.8\" width=\"22.9\" height=\"7.2\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"456.9\" x2=\"456.9\" y1=\"117.0\" y2=\"125.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"445.4\" y=\"120.3\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"445.4\" y=\"276.3\" width=\"22.9\" height=\"5.7\" style=\"fill:var(--up);fill-opacity:0.85\"/><line x1=\"492.6\" x2=\"492.6\" y1=\"95.7\" y2=\"121.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"481.2\" y=\"100.6\" width=\"22.9\" height=\"19.7\" style=\"fill:var(--up)\"/><rect x=\"481.2\" y=\"256.1\" width=\"22.9\" height=\"25.9\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"528.4\" x2=\"528.4\" y1=\"71.1\" y2=\"103.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"516.9\" y=\"77.7\" width=\"22.9\" height=\"22.9\" style=\"fill:var(--up)\"/><rect x=\"516.9\" y=\"249.9\" width=\"22.9\" height=\"32.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"564.1\" x2=\"564.1\" y1=\"53.1\" y2=\"82.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"552.7\" y=\"61.3\" width=\"22.9\" height=\"16.4\" style=\"fill:var(--up)\"/><rect x=\"552.7\" y=\"258.7\" width=\"22.9\" height=\"23.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"27.9,212.5 63.6,212.8 99.4,212.9 135.1,212.9 170.9,212.9 206.6,212.8 242.4,200.8 278.1,181.7 313.9,167.2 349.6,156.3 385.4,153.8 421.1,152.5 456.9,151.5 492.6,146.0 528.4,137.9 564.1,131.6\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"569.1\" y=\"127.6\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><polyline points=\"27.9,212.0 63.6,212.3 99.4,212.6 135.1,212.5 170.9,212.7 206.6,212.5 242.4,206.5 278.1,194.5 313.9,179.7 349.6,164.5 385.4,154.4 421.1,147.9 456.9,142.3 492.6,134.0 528.4,122.7 564.1,110.4\" style=\"fill:none;stroke:#f5a524;stroke-width:1.6\"/><text x=\"569.1\" y=\"106.4\" style=\"fill:#f5a524;font:700 8px ui-monospace,monospace\">9EMA</text><line x1=\"10\" x2=\"582\" y1=\"316.0\" y2=\"316.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"588\" y=\"300\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"20.0\" y=\"316.0\" width=\"15.7\" height=\"0.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"55.8\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"91.5\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"127.3\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"163.0\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"198.8\" y=\"316.0\" width=\"15.7\" height=\"0.0\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"234.5\" y=\"314.7\" width=\"15.7\" height=\"1.3\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"270.3\" y=\"312.4\" width=\"15.7\" height=\"3.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"306.0\" y=\"310.0\" width=\"15.7\" height=\"6.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"341.8\" y=\"308.2\" width=\"15.7\" height=\"7.8\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"377.5\" y=\"307.9\" width=\"15.7\" height=\"8.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"413.3\" y=\"308.5\" width=\"15.7\" height=\"7.5\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"449.0\" y=\"309.3\" width=\"15.7\" height=\"6.7\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"484.8\" y=\"309.4\" width=\"15.7\" height=\"6.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"520.5\" y=\"309.0\" width=\"15.7\" height=\"7.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"556.3\" y=\"308.4\" width=\"15.7\" height=\"7.6\" style=\"fill:var(--up);fill-opacity:.45\"/><polyline points=\"27.9,316.0 63.6,316.1 99.4,316.2 135.1,316.1 170.9,316.2 206.6,316.1 242.4,314.5 278.1,311.3 313.9,307.4 349.6,303.6 385.4,301.3 421.1,300.0 456.9,299.2 492.6,297.6 528.4,295.4 564.1,293.0\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"27.9,316.0 63.6,316.0 99.4,316.0 135.1,316.1 170.9,316.1 206.6,316.1 242.4,315.8 278.1,314.9 313.9,313.4 349.6,311.4 385.4,309.4 421.1,307.5 456.9,305.9 492.6,304.2 528.4,302.5 564.1,300.6\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><line x1=\"10\" x2=\"582\" y1=\"115.3\" y2=\"115.3\" style=\"stroke:#f5a524;stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"12\" y=\"107.3\" width=\"56\" height=\"15\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"16\" y=\"118.3\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">BUY 4.60</text><line x1=\"10\" x2=\"582\" y1=\"128.4\" y2=\"128.4\" style=\"stroke:var(--down);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"12\" y=\"120.4\" width=\"62\" height=\"15\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"16\" y=\"131.4\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">STOP 4.52</text><line x1=\"10\" x2=\"582\" y1=\"84.2\" y2=\"84.2\" style=\"stroke:var(--acc);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"12\" y=\"76.2\" width=\"56\" height=\"15\" rx=\"3\" style=\"fill:var(--acc)\"/><text x=\"16\" y=\"87.2\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">HOD 4.79</text><circle cx=\"492.6\" cy=\"87.7\" r=\"3.5\" style=\"fill:var(--up)\"/><rect x=\"452.6\" y=\"69.7\" width=\"80\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"456.6\" y=\"79.7\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">1ST NEW HIGH</text><rect x=\"587\" y=\"6\" width=\"45\" height=\"22\" rx=\"5\" style=\"fill:var(--up)\"/><text x=\"609.5\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">YES</text></svg><svg viewBox=\"0 0 640 358\" role=\"img\" aria-label=\"B · NO: heavy volume on the red candles (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">B · NO: heavy volume on the red candles</text><text x=\"14\" y=\"355\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"212.5\" y2=\"212.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"215.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"168.9\" y2=\"168.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"171.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"125.2\" y2=\"125.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"128.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"81.5\" y2=\"81.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"84.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"27.9\" x2=\"27.9\" y1=\"206.0\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"16.4\" y=\"210.3\" width=\"22.9\" height=\"2.2\" style=\"fill:var(--up)\"/><rect x=\"16.4\" y=\"278.3\" width=\"22.9\" height=\"3.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"63.6\" x2=\"63.6\" y1=\"206.0\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"52.2\" y=\"210.3\" width=\"22.9\" height=\"2.2\" style=\"fill:var(--down)\"/><rect x=\"52.2\" y=\"278.3\" width=\"22.9\" height=\"3.7\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"99.4\" x2=\"99.4\" y1=\"208.2\" y2=\"214.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"87.9\" y=\"212.5\" width=\"22.9\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"87.9\" y=\"278.3\" width=\"22.9\" height=\"3.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"135.1\" x2=\"135.1\" y1=\"208.2\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"123.7\" y=\"210.3\" width=\"22.9\" height=\"2.2\" style=\"fill:var(--up)\"/><rect x=\"123.7\" y=\"278.3\" width=\"22.9\" height=\"3.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"170.9\" x2=\"170.9\" y1=\"206.0\" y2=\"214.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"159.4\" y=\"210.3\" width=\"22.9\" height=\"2.2\" style=\"fill:var(--down)\"/><rect x=\"159.4\" y=\"278.3\" width=\"22.9\" height=\"3.7\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"206.6\" x2=\"206.6\" y1=\"206.0\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"195.2\" y=\"210.3\" width=\"22.9\" height=\"2.2\" style=\"fill:var(--up)\"/><rect x=\"195.2\" y=\"278.3\" width=\"22.9\" height=\"3.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"242.4\" x2=\"242.4\" y1=\"164.5\" y2=\"212.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"230.9\" y=\"171.0\" width=\"22.9\" height=\"39.3\" style=\"fill:var(--up)\"/><rect x=\"230.9\" y=\"254.2\" width=\"22.9\" height=\"27.8\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"278.1\" x2=\"278.1\" y1=\"114.3\" y2=\"175.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"266.7\" y=\"123.0\" width=\"22.9\" height=\"48.0\" style=\"fill:var(--up)\"/><rect x=\"266.7\" y=\"242.6\" width=\"22.9\" height=\"39.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"313.9\" x2=\"313.9\" y1=\"77.1\" y2=\"127.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"302.4\" y=\"88.0\" width=\"22.9\" height=\"34.9\" style=\"fill:var(--up)\"/><rect x=\"302.4\" y=\"249.6\" width=\"22.9\" height=\"32.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"349.6\" x2=\"349.6\" y1=\"53.1\" y2=\"92.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"338.2\" y=\"70.6\" width=\"22.9\" height=\"17.5\" style=\"fill:var(--up)\"/><rect x=\"338.2\" y=\"256.5\" width=\"22.9\" height=\"25.5\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"385.4\" x2=\"385.4\" y1=\"66.2\" y2=\"112.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"373.9\" y=\"70.6\" width=\"22.9\" height=\"34.9\" style=\"fill:var(--down)\"/><rect x=\"373.9\" y=\"238.0\" width=\"22.9\" height=\"44.0\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"421.1\" x2=\"421.1\" y1=\"99.0\" y2=\"140.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"409.7\" y=\"105.5\" width=\"22.9\" height=\"26.2\" style=\"fill:var(--down)\"/><rect x=\"409.7\" y=\"244.9\" width=\"22.9\" height=\"37.1\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"456.9\" x2=\"456.9\" y1=\"118.6\" y2=\"136.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"445.4\" y=\"125.2\" width=\"22.9\" height=\"6.6\" style=\"fill:var(--up)\"/><rect x=\"445.4\" y=\"270.4\" width=\"22.9\" height=\"11.6\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"492.6\" x2=\"492.6\" y1=\"118.6\" y2=\"162.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"481.2\" y=\"125.2\" width=\"22.9\" height=\"30.6\" style=\"fill:var(--down)\"/><rect x=\"481.2\" y=\"247.3\" width=\"22.9\" height=\"34.7\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"528.4\" x2=\"528.4\" y1=\"149.2\" y2=\"175.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"516.9\" y=\"155.7\" width=\"22.9\" height=\"13.1\" style=\"fill:var(--down)\"/><rect x=\"516.9\" y=\"263.5\" width=\"22.9\" height=\"18.5\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"564.1\" x2=\"564.1\" y1=\"155.7\" y2=\"175.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"552.7\" y=\"162.3\" width=\"22.9\" height=\"6.6\" style=\"fill:var(--up)\"/><rect x=\"552.7\" y=\"272.7\" width=\"22.9\" height=\"9.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"27.9,211.1 63.6,211.4 99.4,211.6 135.1,211.6 170.9,211.5 206.6,211.4 242.4,195.5 278.1,170.0 313.9,150.7 349.6,137.1 385.4,127.3 421.1,126.7 456.9,126.7 492.6,129.1 528.4,131.3 564.1,132.3\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"569.1\" y=\"128.3\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><polyline points=\"27.9,210.3 63.6,210.8 99.4,211.1 135.1,211.0 170.9,211.3 206.6,211.1 242.4,203.1 278.1,187.1 313.9,167.3 349.6,147.9 385.4,139.4 421.1,137.9 456.9,135.4 492.6,139.4 528.4,145.3 564.1,148.7\" style=\"fill:none;stroke:#f5a524;stroke-width:1.6\"/><text x=\"569.1\" y=\"144.7\" style=\"fill:#f5a524;font:700 8px ui-monospace,monospace\">9EMA</text><line x1=\"10\" x2=\"582\" y1=\"316.0\" y2=\"316.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"588\" y=\"300\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"20.0\" y=\"316.0\" width=\"15.7\" height=\"0.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"55.8\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"91.5\" y=\"316.0\" width=\"15.7\" height=\"0.2\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"127.3\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"163.0\" y=\"316.0\" width=\"15.7\" height=\"0.2\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"198.8\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"234.5\" y=\"313.8\" width=\"15.7\" height=\"2.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"270.3\" y=\"309.9\" width=\"15.7\" height=\"6.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"306.0\" y=\"305.9\" width=\"15.7\" height=\"10.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"341.8\" y=\"302.9\" width=\"15.7\" height=\"13.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"377.5\" y=\"303.8\" width=\"15.7\" height=\"12.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"413.3\" y=\"306.5\" width=\"15.7\" height=\"9.5\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"449.0\" y=\"308.4\" width=\"15.7\" height=\"7.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"484.8\" y=\"311.9\" width=\"15.7\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"520.5\" y=\"315.1\" width=\"15.7\" height=\"0.9\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"556.3\" y=\"316.0\" width=\"15.7\" height=\"1.0\" style=\"fill:var(--down);fill-opacity:.45\"/><polyline points=\"27.9,316.0 63.6,316.2 99.4,316.3 135.1,316.2 170.9,316.3 206.6,316.2 242.4,313.5 278.1,308.0 313.9,301.4 349.6,295.2 385.4,293.0 421.1,293.3 456.9,293.4 492.6,295.8 528.4,298.8 564.1,301.0\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"27.9,316.0 63.6,316.0 99.4,316.1 135.1,316.1 170.9,316.1 206.6,316.2 242.4,315.6 278.1,314.1 313.9,311.6 349.6,308.3 385.4,305.2 421.1,302.9 456.9,301.0 492.6,299.9 528.4,299.7 564.1,300.0\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><circle cx=\"385.4\" cy=\"120.1\" r=\"3.5\" style=\"fill:var(--down)\"/><rect x=\"342.4\" y=\"124.1\" width=\"86\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"346.4\" y=\"134.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">HEAVY RED VOL</text><rect x=\"596\" y=\"6\" width=\"36\" height=\"22\" rx=\"5\" style=\"fill:var(--down)\"/><text x=\"614.0\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">NO</text></svg></div>\n<svg viewBox=\"0 0 640 358\" role=\"img\" aria-label=\"C · NO: the bounce comes after the MACD crossed down (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">C · NO: the bounce comes after the MACD crossed down</text><text x=\"14\" y=\"355\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"211.9\" y2=\"211.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"214.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"161.5\" y2=\"161.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"164.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"111.1\" y2=\"111.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"114.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"60.7\" y2=\"60.7\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"63.7\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"25.9\" x2=\"25.9\" y1=\"204.3\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"15.7\" y=\"209.3\" width=\"20.3\" height=\"2.5\" style=\"fill:var(--up)\"/><rect x=\"15.7\" y=\"277.6\" width=\"20.3\" height=\"4.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"57.7\" x2=\"57.7\" y1=\"204.3\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"47.5\" y=\"209.3\" width=\"20.3\" height=\"2.5\" style=\"fill:var(--down)\"/><rect x=\"47.5\" y=\"277.6\" width=\"20.3\" height=\"4.4\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"89.4\" x2=\"89.4\" y1=\"206.8\" y2=\"214.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"79.3\" y=\"211.9\" width=\"20.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"79.3\" y=\"277.6\" width=\"20.3\" height=\"4.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"121.2\" x2=\"121.2\" y1=\"206.8\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"111.1\" y=\"209.3\" width=\"20.3\" height=\"2.5\" style=\"fill:var(--up)\"/><rect x=\"111.1\" y=\"277.6\" width=\"20.3\" height=\"4.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"153.0\" x2=\"153.0\" y1=\"204.3\" y2=\"214.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"142.8\" y=\"209.3\" width=\"20.3\" height=\"2.5\" style=\"fill:var(--down)\"/><rect x=\"142.8\" y=\"277.6\" width=\"20.3\" height=\"4.4\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"184.8\" x2=\"184.8\" y1=\"204.3\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"174.6\" y=\"209.3\" width=\"20.3\" height=\"2.5\" style=\"fill:var(--up)\"/><rect x=\"174.6\" y=\"277.6\" width=\"20.3\" height=\"4.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"216.6\" x2=\"216.6\" y1=\"151.4\" y2=\"211.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"206.4\" y=\"158.9\" width=\"20.3\" height=\"50.4\" style=\"fill:var(--up)\"/><rect x=\"206.4\" y=\"249.0\" width=\"20.3\" height=\"33.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"248.3\" x2=\"248.3\" y1=\"93.4\" y2=\"164.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"238.2\" y=\"103.5\" width=\"20.3\" height=\"55.4\" style=\"fill:var(--up)\"/><rect x=\"238.2\" y=\"238.0\" width=\"20.3\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"280.1\" x2=\"280.1\" y1=\"53.1\" y2=\"108.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"269.9\" y=\"68.2\" width=\"20.3\" height=\"35.3\" style=\"fill:var(--up)\"/><rect x=\"269.9\" y=\"249.0\" width=\"20.3\" height=\"33.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"311.9\" x2=\"311.9\" y1=\"60.7\" y2=\"88.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"301.7\" y=\"68.2\" width=\"20.3\" height=\"15.1\" style=\"fill:var(--down)\"/><rect x=\"301.7\" y=\"265.5\" width=\"20.3\" height=\"16.5\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"343.7\" x2=\"343.7\" y1=\"75.8\" y2=\"111.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"333.5\" y=\"83.3\" width=\"20.3\" height=\"20.2\" style=\"fill:var(--down)\"/><rect x=\"333.5\" y=\"265.5\" width=\"20.3\" height=\"16.5\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"375.4\" x2=\"375.4\" y1=\"95.9\" y2=\"128.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"365.3\" y=\"103.5\" width=\"20.3\" height=\"17.6\" style=\"fill:var(--down)\"/><rect x=\"365.3\" y=\"266.6\" width=\"20.3\" height=\"15.4\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"407.2\" x2=\"407.2\" y1=\"116.1\" y2=\"148.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"397.1\" y=\"121.1\" width=\"20.3\" height=\"20.2\" style=\"fill:var(--down)\"/><rect x=\"397.1\" y=\"265.5\" width=\"20.3\" height=\"16.5\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"439.0\" x2=\"439.0\" y1=\"136.3\" y2=\"164.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"428.8\" y=\"141.3\" width=\"20.3\" height=\"15.1\" style=\"fill:var(--down)\"/><rect x=\"428.8\" y=\"268.2\" width=\"20.3\" height=\"13.8\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"470.8\" x2=\"470.8\" y1=\"151.4\" y2=\"174.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"460.6\" y=\"156.4\" width=\"20.3\" height=\"12.6\" style=\"fill:var(--down)\"/><rect x=\"460.6\" y=\"269.9\" width=\"20.3\" height=\"12.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"502.6\" x2=\"502.6\" y1=\"164.0\" y2=\"184.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"492.4\" y=\"169.0\" width=\"20.3\" height=\"10.1\" style=\"fill:var(--down)\"/><rect x=\"492.4\" y=\"271.0\" width=\"20.3\" height=\"11.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"534.3\" x2=\"534.3\" y1=\"161.5\" y2=\"184.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"524.2\" y=\"166.5\" width=\"20.3\" height=\"12.6\" style=\"fill:var(--up)\"/><rect x=\"524.2\" y=\"268.8\" width=\"20.3\" height=\"13.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"566.1\" x2=\"566.1\" y1=\"151.4\" y2=\"171.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"555.9\" y=\"156.4\" width=\"20.3\" height=\"10.1\" style=\"fill:var(--up)\"/><rect x=\"555.9\" y=\"271.0\" width=\"20.3\" height=\"11.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"25.9,210.2 57.7,210.6 89.4,210.7 121.2,210.8 153.0,210.7 184.8,210.6 216.6,190.3 248.3,160.5 280.1,140.2 311.9,133.4 343.7,129.9 375.4,128.7 407.2,129.2 439.0,130.7 470.8,132.5 502.6,134.5 534.3,136.4 566.1,137.4\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"571.1\" y=\"133.4\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><polyline points=\"25.9,209.3 57.7,209.8 89.4,210.2 121.2,210.1 153.0,210.4 184.8,210.2 216.6,200.0 248.3,180.7 280.1,158.2 311.9,143.2 343.7,135.3 375.4,132.4 407.2,134.2 439.0,138.7 470.8,144.7 502.6,151.6 534.3,154.6 566.1,154.9\" style=\"fill:none;stroke:#f5a524;stroke-width:1.6\"/><text x=\"571.1\" y=\"150.9\" style=\"fill:#f5a524;font:700 8px ui-monospace,monospace\">9EMA</text><line x1=\"10\" x2=\"582\" y1=\"316.0\" y2=\"316.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"588\" y=\"300\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"18.9\" y=\"316.0\" width=\"14.0\" height=\"0.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"50.7\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"82.5\" y=\"316.0\" width=\"14.0\" height=\"0.2\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"114.2\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"146.0\" y=\"316.0\" width=\"14.0\" height=\"0.2\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"177.8\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"209.6\" y=\"313.3\" width=\"14.0\" height=\"2.7\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"241.3\" y=\"308.8\" width=\"14.0\" height=\"7.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"273.1\" y=\"304.5\" width=\"14.0\" height=\"11.5\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"304.9\" y=\"303.3\" width=\"14.0\" height=\"12.7\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"336.7\" y=\"304.3\" width=\"14.0\" height=\"11.7\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"368.5\" y=\"306.6\" width=\"14.0\" height=\"9.4\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"400.2\" y=\"309.7\" width=\"14.0\" height=\"6.3\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"432.0\" y=\"313.0\" width=\"14.0\" height=\"3.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"463.8\" y=\"315.9\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"495.6\" y=\"316.0\" width=\"14.0\" height=\"2.5\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"527.3\" y=\"316.0\" width=\"14.0\" height=\"3.5\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"559.1\" y=\"316.0\" width=\"14.0\" height=\"3.5\" style=\"fill:var(--down);fill-opacity:.45\"/><polyline points=\"25.9,316.0 57.7,316.2 89.4,316.3 121.2,316.2 153.0,316.3 184.8,316.3 216.6,312.8 248.3,306.5 280.1,299.4 311.9,294.9 343.7,293.1 375.4,293.0 407.2,294.6 439.0,297.0 470.8,300.0 502.6,303.2 534.3,305.0 566.1,305.9\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"25.9,316.0 57.7,316.0 89.4,316.1 121.2,316.1 153.0,316.2 184.8,316.2 216.6,315.5 248.3,313.7 280.1,310.8 311.9,307.7 343.7,304.7 375.4,302.4 407.2,300.8 439.0,300.1 470.8,300.1 502.6,300.7 534.3,301.5 566.1,302.4\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><circle cx=\"534.3\" cy=\"153.5\" r=\"3.5\" style=\"fill:#f5a524\"/><rect x=\"512.3\" y=\"135.5\" width=\"44\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"516.3\" y=\"145.5\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">BOUNCE</text><circle cx=\"502.6\" cy=\"192.1\" r=\"3.5\" style=\"fill:var(--down)\"/><rect x=\"459.6\" y=\"196.1\" width=\"86\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"463.6\" y=\"206.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">MACD &lt; SIGNAL</text><rect x=\"596\" y=\"6\" width=\"36\" height=\"22\" rx=\"5\" style=\"fill:var(--down)\"/><text x=\"614.0\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">NO</text></svg>\n<p><strong>Read them like this (I):</strong> A has small red candles on small volume and the MACD stays above its signal → two yeses → buy the first candle over $4.59 (entry $4.60). B has the same surge, but its red candles carry the biggest volume on the chart, even though the MACD is still positive → one no → no trade. C looks like a second chance, but the bounce comes after the MACD crossed below its signal → no trade.</p>\n<h3>His quiz charts, in words (S)</h3>\n<div class=\"tw\"><table><thead><tr><th>Chart (his video)</th><th>What he pointed at</th><th>Answer</th></tr></thead><tbody><tr><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=76s\">1:16</a></td><td>MACD crossed below the signal line, even though it looked like it would rally again</td><td>NO</td></tr><tr><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=189s\">3:09</a></td><td>MACD open, but big red volume bars on the pullback</td><td>NO</td></tr><tr><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=199s\">3:19</a></td><td>High-volume selling</td><td>NO</td></tr><tr><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=255s\">4:15</a></td><td>MACD falling but still positive, volume fine</td><td>YES</td></tr><tr><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=281s\">4:41</a></td><td>Light volume selling · MACD above signal · entry as a candle breaks the prior high</td><td>YES</td></tr><tr><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=318s\">5:18</a></td><td>High-volume red candle and MACD negative</td><td>NO</td></tr><tr><td><a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=334s\">5:34</a></td><td>MACD positive, no volume warning</td><td>YES</td></tr></tbody></table></div>\n<h3>What winning really looks like (S)</h3>\n<ul><li>Every trade carries risk; no strategy wins 100% of the time.</li><li>He looks for setups that look about 80% \"right\" and accepts many still fail.</li><li>A 60-70% win rate over 100 trades is very profitable <strong>if losers are cut quickly</strong>.</li><li>Beginners lose for two reasons: no strategy, or trading the wrong stocks (not enough volume or volatility).</li></ul>\n<h2>4. Step 1 · Your platform (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=660s\">11:00</a>)</h2>\n<p><strong>What a day-trading platform needs (S, his slide at <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=822s\">13:42</a>):</strong> reliable and popular with big-money traders · fast execution · full Level 2 · hotkeys · a simulator. Practice on the software you'll trade live, like taking your driving test in the car you practiced in.</p>\n<p><strong>Why \"free\" brokers often have weak simulators (S, I):</strong> commission-free brokers are paid for order flow (a fraction of a penny per share, from the firms that fill your orders). A simulated trade earns them nothing. Robinhood has no simulator, so Ross rules it out.</p>\n<div class=\"tw\"><table><thead><tr><th>Simulator (his comparison, recorded claims)</th><th>thinkorswim</th><th>Webull (yours)</th></tr></thead><tbody><tr><td>Trades before the 8:30 CT open</td><td>No</td><td>Yes</td></tr><tr><td>Advanced hotkeys in the sim</td><td>No</td><td>Limited (his claim)</td></tr><tr><td>Halt levels / resumption quotes</td><td>No</td><td>With a funded account</td></tr><tr><td>Level 2</td><td>Yes</td><td>Yes</td></tr><tr><td>Cost</td><td>Free</td><td>about $10/month for data (his figure)</td></tr></tbody></table></div>\n<p>He also shows his own company's paid simulator (90 days free, then about $99/month) and a paid journal (about $49/month). Those are products; you don't need them. <strong>Your setup (I):</strong> Webull paper for practice, and the <strong>one-share trick</strong> for testing hotkeys and real fills: fund the real account, buy just 1 share. A $4.60 stock stopped at $4.52 costs you 8 cents. Hotkeys work on your Mac only, not the iPad.</p>\n<blockquote><p>Ross's rule (S, slide at <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=1328s\">22:08</a>): if you can't make money consistently in a simulator, there's no reason to trade real money.</p></blockquote>\n<h2>5. Step 2 · How much money to start with (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=1380s\">23:00</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>Account</th><th>Great day (~10%)</th><th>Normal good day (3-5%)</th></tr></thead><tbody><tr><td>Ross's example $100</td><td>$10</td><td>$3-5</td></tr><tr><td><strong>Your $600</strong></td><td><strong>~$60</strong></td><td><strong>$18-30</strong></td></tr><tr><td>$1,000</td><td>$100</td><td>$30-50</td></tr><tr><td>$10,000</td><td>$1,000</td><td>$300-500</td></tr></tbody></table></div>\n<p>(S) His student Danny aimed for $10 a day for months before scaling up. (I) A $25 daily goal sits right in your \"normal good day\" range. Don't fund a big account on day one: big early losses start the emotional spiral (L24). Add money only as your record supports it: $1k → $3k → $5k → $10k.</p>\n<h3>Cash vs margin</h3>\n<div class=\"tw\"><table><thead><tr><th></th><th>Cash account (yours)</th><th>Margin account</th></tr></thead><tbody><tr><td>What you trade</td><td>Money you deposited</td><td>Your money plus borrowed buying power</td></tr><tr><td>Settlement</td><td>Sales settle T+1 (next business day). Plan on each dollar making one round trip a day (L08: good-faith rules)</td><td>Trades don't wait for settlement</td></tr><tr><td>Ross's statement</td><td>—</td><td>\"US day traders need $25,000\" — <strong>outdated (V)</strong>: the old PDT rule was replaced on Jun 4 2026 by FINRA Notice 26-10 intraday margin (L09)</td></tr></tbody></table></div>\n<h2>6. Your metrics (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=1850s\">30:50</a>)</h2>\n<p>Track these from trade #1 (a spreadsheet or your journal is enough):</p>\n<div class=\"tw\"><table><thead><tr><th>Metric</th><th>What it is</th><th>Example week (made up)</th><th>Good sign</th></tr></thead><tbody><tr><td>1 · Net P&amp;L</td><td>All wins minus all losses</td><td>+$41</td><td>positive</td></tr><tr><td>2 · Avg win vs avg loss</td><td>Average $ per winner vs per loser</td><td>$16 vs $11</td><td>win ≥ loss</td></tr><tr><td>3 · Accuracy</td><td>Winners ÷ all trades</td><td>6 of 10 = 60%</td><td>≥ 55-60%</td></tr><tr><td>4 · By price</td><td>Split $2-5, $5-10, $10+</td><td>losing on $10+</td><td>drop your worst bucket</td></tr><tr><td>5 · By time (CT)</td><td>Split 7-8:30, 8:30-9, 9-10</td><td>best 8:30-9</td><td>trade your best half hour</td></tr></tbody></table></div>\n<p>(S) Ross's own: average winner ≈ average loser ≈ $1,300, accuracy 66%. One March he was losing on stocks above $10, so in April he focused on $2-10 and had a much better month. Year 2 of his career he gave back year 1 and lost $5,000 in one week; when he printed every trade, his biggest winners shared one type of stock and setup and his biggest losers were <strong>outliers outside it</strong>. Rule: trade only the core setup.</p>\n<h2>7. Practice</h2>\n<ol><li>Open 5 of today's top gainers on TradingView (1-minute chart, MACD 12/26/9, volume).</li><li>On every pullback, say both checks out loud: \"MACD: yes/no. Red volume: yes/no.\"</li><li>Two yeses → point at the first candle that breaks the prior candle's high. Any no → say \"no trade\".</li><li>Screenshot one YES and one NO and send them to the bot to grade.</li></ol>\n<p><em>Your numbers on this page:</em> your $600 cash account · $25 max risk per trade · −$75 day stop · 8:30-10:00 AM CT window · Shift+1 = buy 100 at Ask + 5¢ · Shift+D = sell 50% at Bid − 5¢ · Shift+Z = sell 100% at Bid − 5¢.</p>\n",
   "keyHtml": "<h1>Lesson L23 · Quiz and practice answer key</h1><ul>\n<li>Q1 <strong>B</strong>: one no means no; heavy red volume vetoes even with a positive MACD.</li><li>Q2 <strong>C</strong>: commission-free isn't on the list (reliable · fast · Level 2 · hotkeys · sim).</li>\n<li>Q3 <strong>B</strong>: about 10% on a great day; $600 → ~$60.</li><li>Q4 <strong>A</strong>: net P&amp;L, average win vs average loss, accuracy.</li><li>Q5 <strong>B</strong>: over $10; he moved to $2-10.</li>\n<li>Q6 <strong>B</strong>: the first candle to break the prior candle's high.</li><li>Q7 <strong>A</strong>: the one-share trick.</li><li>Q8 <strong>C</strong>: T+1, the next business day.</li>\n<li>Chart A entry/stop: buy $4.60 (1¢ over $4.59), stop $4.52 (1¢ under $4.53) = 8¢ risk; high of day $4.79 = 19¢ reward ≈ 2.4 : 1.</li></ul>"
  },
  {
   "n": 24,
   "status": "ready",
   "title": "Ultimate Guide, Part 2: Risk, Mindset & Finding the Right Stock",
   "short": "Ultimate Guide 2: Risk, Mindset & the Right Stock",
   "unitCode": "U2",
   "unit": "The Ultimate Day Trading Guide",
   "duration": "6:00",
   "video": "videos/lesson24.mp4",
   "poster": "assets/img/lesson24_poster.jpg",
   "thumb": "assets/img/lesson24_thumb.jpg",
   "seconds": 360.7,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 23,
     "label": "PART 1",
     "title": "Step 3 · Reduce the risk"
    },
    {
     "t": 68,
     "label": "PART 2",
     "title": "Your mind is part of the risk"
    },
    {
     "t": 115.4,
     "label": "PART 3",
     "title": "Step 4 · Scanners and the right stock"
    },
    {
     "t": 267.1,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "Ross's steps 3 and 4, simpler: his five ways to reduce risk, why 2 : 1 lets you win only 1 in 3 and still break even, the death spiral vs the positive loop, 'trader rehab', his demand-and-supply scanner criteria compared honestly with his simple plan and our pillars, float in plain English, reading a scanner row and news flames, and why you trade the most obvious stock.",
   "learn": [
    "Use 'what is my exit price?' and 2 : 1 math to make losing trades affordable.",
    "Spot the emotional death spiral and reset with trader rehab.",
    "Filter a scanner with demand (RVOL, % up, news, price) and supply (float) and pick the one obvious stock."
   ],
   "takeaways": [
    "Ask 'what is my exit price?' before 'how much can I make?'.",
    "At 2 : 1 you break even winning 1 in 3; at 1 : 1 you need 1 in 2.",
    "Big loss → emotion → bigger, worse trades is the death spiral. Quality stocks → accuracy → consistency → confidence is the way out.",
    "Trader rehab: shrink to a no-emotion size for at least 10 trading days.",
    "This video's pillars: RVOL 5×, up 30%, news, $2-20 ($2-10 best), float under 5M. His simple plan: $1-10, 25%, 10×, under 10M, top 3. Ours are looser.",
    "Float = shares available to trade. Buybacks shrink it, offerings grow it. Small float + big news = big moves.",
    "Red flame = news under 2 hours old. Trade the most obvious #1 gainer; nothing passes = no trade."
   ],
   "extras": [
    {
     "heading": "Strict pillar check (fill in for the top 3)",
     "text": "Pass/fail each one honestly.",
     "steps": [
      {
       "title": "RVOL ≥ 5×",
       "detail": "10× is Ross's simple-plan number."
      },
      {
       "title": "Up ≥ 30%",
       "detail": "Our looser pillar is 10%; note which one you used."
      },
      {
       "title": "Fresh news",
       "detail": "Red (< 2 h) or orange (2-12 h) flame; read the headline."
      },
      {
       "title": "Price $2-20",
       "detail": "$2-10 is Ross's best bucket."
      },
      {
       "title": "Float < 5-10M",
       "detail": "Check the date of the float figure (L19)."
      },
      {
       "title": "Is it #1?",
       "detail": "The most obvious leader. If none passes: no trade."
      }
     ]
    },
    {
     "heading": "Before-the-trade risk questions",
     "text": "Say them out loud.",
     "steps": [
      {
       "title": "Exit price?",
       "detail": "Where am I wrong? (the pullback low)"
      },
      {
       "title": "Reward?",
       "detail": "Is the high of day at least 2× the stop distance away?"
      },
      {
       "title": "Emotion?",
       "detail": "Did I just lose? Am I trying to make it back? If yes, size down or stop."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "At 2 : 1 reward-to-risk, you break even winning about…",
     "opts": [
      "1 trade in 3",
      "1 trade in 2",
      "2 trades in 3"
     ],
     "ans": 0,
     "why": "One +$50 winner pays for two −$25 losers."
    },
    {
     "q": "After a big losing week, Ross's 'trader rehab' means…",
     "opts": [
      "Trade bigger to win it back",
      "Trade so small you feel nothing, for 10+ days",
      "Quit for a month"
     ],
     "ans": 1,
     "why": "Rebuild the record at a no-emotion size."
    },
    {
     "q": "On Ross's scanner slide, the supply pillar is a float under…",
     "opts": [
      "5 million shares",
      "50 million shares",
      "500 million shares"
     ],
     "ans": 0,
     "why": "His simple plan allows 10M; our L19 pillars allow 20M."
    },
    {
     "q": "A company with 10M shares out buys back 2M. The float…",
     "opts": [
      "Grows to 12M",
      "Shrinks to 8M",
      "Stays at 10M"
     ],
     "ans": 1,
     "why": "Buybacks shrink it; offerings grow it."
    },
    {
     "q": "A red news flame on Ross's scanner means the headline is…",
     "opts": [
      "Under 2 hours old",
      "2-12 hours old",
      "12-24 hours old"
     ],
     "ans": 0,
     "why": "Fresh news: the squeeze may be just starting."
    },
    {
     "q": "The first question Ross asks before any trade is…",
     "opts": [
      "How much can I make?",
      "What's the float?",
      "What is my exit price?"
     ],
     "ans": 2,
     "why": "Where you're wrong comes first."
    },
    {
     "q": "Five stocks pass the scanner. Which one?",
     "opts": [
      "The cheapest",
      "The #1 % gainer with fresh news",
      "The one with the lowest volume"
     ],
     "ans": 1,
     "why": "The most obvious stock gets the most eyes and volume."
    },
    {
     "q": "10 trades, 4 wins, 6 losses, $25 risk each. At 1 : 1 vs 2 : 1 you end…",
     "opts": [
      "−$50 vs +$50",
      "$0 vs $0",
      "+$50 vs +$100"
     ],
     "ans": 0,
     "why": "4×25 − 6×25 = −50; 4×50 − 6×25 = +50."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L24 (Unit U2): Risk, mindset and finding the right stock (Ross's steps 3-4)</h1><p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET (CT = ET − 1 hour). Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Source studied: Ross Cameron's public YouTube training <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s\">The Ultimate Day Trading Guide (Full Training Chapters 1-10)</a> (3:06:12), studied word by word from the captions and frame by frame from the video; timestamps below link to the moment in his video. <strong>Every chart on this page is an original Stock School illustration drawn from made-up candles</strong> (labeled ILLUSTRATION), not a copy of his slides or screens. Not affiliated with or endorsed by Ross Cameron or Warrior Trading.</p>\n<h2>1. Capability</h2>\n<p>You can explain why 2 : 1 lets you be wrong most of the time and still make money, recognize the death spiral in yourself and stop it with \"trader rehab\", and filter a scanner down to the one obvious stock using demand-and-supply pillars, including what float really means.</p>\n<h2>2. Step 3 · Reduce the risk (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=2327s\">38:47</a>)</h2>\n<p>(S, his slide at <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=2426s\">40:26</a>) Five ways:</p>\n<ol><li>Trade the simulator until you're profitable there.</li><li>Before every trade ask: <strong>\"What is my exit price?\"</strong> Where am I wrong, and where do I get out?</li><li>Track your average winner and average loser in dollars.</li><li>Track your accuracy (win %).</li><li>Analyze which stocks you trade best and worst. Do more of the best, stop the worst.</li></ol>\n<h3>The 2 : 1 math (S whiteboard at <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=2449s\">40:49</a>, I arithmetic)</h3>\n<div class=\"tw\"><table><thead><tr><th>Reward : risk</th><th>Win (at $25 risk)</th><th>Break-even win rate</th><th>4 wins / 6 losses</th><th>5 wins / 5 losses</th></tr></thead><tbody><tr><td>1 : 1</td><td>+$25</td><td>50% (1 in 2)</td><td>−$50</td><td>$0</td></tr><tr><td><strong>2 : 1</strong></td><td><strong>+$50</strong></td><td><strong>33% (1 in 3)</strong></td><td><strong>+$50</strong></td><td><strong>+$125</strong></td></tr><tr><td>3 : 1</td><td>+$75</td><td>25% (1 in 4)</td><td>+$150</td><td>+$250</td></tr></tbody></table></div>\n<p>Same skill, different math. That's why \"what's my exit price?\" comes before \"how much can I make?\".</p>\n<h2>3. Your mind is part of the risk (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=2364s\">39:24</a>, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=2529s\">42:09</a>, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=2666s\">44:26</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>The death spiral</th><th>The positive loop</th></tr></thead><tbody><tr><td>Big loss</td><td>Trade only A-quality stocks</td></tr><tr><td>Emotion, desperation</td><td>Higher accuracy</td></tr><tr><td>Bigger size, worse trades</td><td>Better win/loss ratio</td></tr><tr><td>Bigger loss</td><td>Consistency</td></tr><tr><td>Poor record → poor confidence</td><td>Track record → confidence → then bigger size</td></tr></tbody></table></div>\n<p>(S) The skills he says trading demands: computer literacy · discipline · emotional regulation · internal drive · situational awareness. And the first rule of risk management: <strong>trade only A-quality stocks</strong>.</p>\n<blockquote><p><strong>Trader rehab</strong> (S, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=2674s\">44:34</a>): after a bad stretch, cut size to the level where a loss stirs no emotion at all (paper, 1 share, 10 shares). Treat it as seriously as real money for at least 10 trading days, then step up slowly (L28).</p></blockquote>\n<h2>4. Step 4 · Scanners and the right stock (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=2799s\">46:39</a>)</h2>\n<p>A scanner searches the whole market in real time. A broker's built-in \"top gainers\" list is basic. (S) Ross's criteria in this video are <strong>demand</strong> and <strong>supply</strong>:</p>\n<div class=\"tw\"><table><thead><tr><th>Pillar</th><th>This video's slide (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=2868s\">47:48</a>)</th><th>Spoken in the video</th><th>Ross's simple plan (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=8592s\">2:23:12</a>)</th><th>Stock School (L19-L22)</th></tr></thead><tbody><tr><td>Relative volume</td><td>5× above average</td><td>5×</td><td>10×</td><td>5×+</td></tr><tr><td>Up on the day</td><td>at least 30%</td><td>30%</td><td>25%+</td><td>10%+</td></tr><tr><td>News</td><td>a news event moving it</td><td>fresh catalyst</td><td>required</td><td>fresh news</td></tr><tr><td>Price</td><td>$3.00-$20.00</td><td>$2-20, $2-10 \"a little better\"</td><td>$1-10</td><td>$2-20 (your default $2+)</td></tr><tr><td>Float (supply)</td><td>under 5 million shares</td><td>\"relatively low\"</td><td>under 10 million</td><td>under 20 million</td></tr><tr><td>Rank</td><td>—</td><td>the most obvious #1 gainer</td><td>top 3 leading gainers</td><td>trade the #1 leader</td></tr></tbody></table></div>\n<p><strong>Honest read (I):</strong> the video's slide is the strictest version. Stricter pillars = fewer, cleaner movers; looser = more candidates and more junk. As a beginner, the strict version is a good filter: a stock that passes 30% / 5× / news / $2-20 / float under 10M <em>and</em> is #1 is about as obvious as it gets.</p>\n<h3>Float, in plain English (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=3104s\">51:44</a>)</h3>\n<div class=\"tw\"><table><thead><tr><th>Event (his whiteboard)</th><th>Float</th><th>Effect</th></tr></thead><tbody><tr><td>IPO sells 10M shares at $8</td><td>10M</td><td>company raises $80M</td></tr><tr><td>Buyback of 2M</td><td>8M</td><td>less supply</td></tr><tr><td>Secondary offering of +5M</td><td>15M</td><td>more supply, often pushes price down</td></tr><tr><td>A giant bank</td><td>~10 billion</td><td>news barely moves it</td></tr><tr><td>Typical squeeze stock</td><td>under 5-10M</td><td>can double on one headline</td></tr></tbody></table></div>\n<h3>Reading a scanner row (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=3390s\">56:30</a>, recreated, not his screen)</h3>\n<div class=\"tw\"><table><thead><tr><th>Column</th><th>Example (his space-news stock)</th><th>What you want</th></tr></thead><tbody><tr><td>% change from close</td><td>+139%</td><td>30%+ (or your 10% pillar)</td></tr><tr><td>News flame</td><td>red</td><td>red = under 2 h old · orange 2-12 h · yellow 12-24 h. He wants red/orange</td></tr><tr><td>Price</td><td>$7.86</td><td>$2-20, best $2-10</td></tr><tr><td>Volume</td><td>71.2M</td><td>big and growing</td></tr><tr><td>Float</td><td>3.2M</td><td>under 5-10M</td></tr><tr><td>Relative volume (day)</td><td>93×</td><td>5×+; 10×+ is strong</td></tr><tr><td>Relative volume (5-min)</td><td>spiking</td><td>buying right now</td></tr></tbody></table></div>\n<p>(S) The same story in time: <strong>news hits</strong> (most news comes premarket, 6-8:30 CT) → <strong>buyers pile in</strong> → an alert sounds (\"up 5% in 5 minutes\", \"low float high relative volume\", \"52-week breakout\", \"former momentum stock\") → you open the chart and the news and run the two checks from L23. His high-of-day momentum alerts show time, price, volume, float, RVOL, 5-min RVOL, gap %, change from close and short interest.</p>\n<h3>Good vs bad: the obvious leader and the choppy mid-pack stock</h3>\n<div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;align-items:start\"><svg viewBox=\"0 0 640 298\" role=\"img\" aria-label=\"GOOD: #1 leader · +66%, RVOL 20×, fresh news, float 4M (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">GOOD: #1 leader · +66%, RVOL 20×, fresh news, float 4M</text><text x=\"14\" y=\"295\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"223.0\" y2=\"223.0\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"226.0\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">3.00</text><line x1=\"10\" x2=\"582\" y1=\"184.8\" y2=\"184.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"187.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">3.50</text><line x1=\"10\" x2=\"582\" y1=\"146.5\" y2=\"146.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"149.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"108.2\" y2=\"108.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"111.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.50</text><line x1=\"10\" x2=\"582\" y1=\"69.9\" y2=\"69.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"72.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"32.0\" x2=\"32.0\" y1=\"210.8\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"17.9\" y=\"213.1\" width=\"28.2\" height=\"2.3\" style=\"fill:var(--up)\"/><rect x=\"17.9\" y=\"279.2\" width=\"28.2\" height=\"2.8\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"76.0\" x2=\"76.0\" y1=\"211.5\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"61.9\" y=\"213.1\" width=\"28.2\" height=\"1.5\" style=\"fill:var(--down)\"/><rect x=\"61.9\" y=\"279.7\" width=\"28.2\" height=\"2.3\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"120.0\" x2=\"120.0\" y1=\"210.8\" y2=\"216.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"105.9\" y=\"213.1\" width=\"28.2\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"105.9\" y=\"279.2\" width=\"28.2\" height=\"2.8\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"164.0\" x2=\"164.0\" y1=\"182.5\" y2=\"214.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"149.9\" y=\"186.3\" width=\"28.2\" height=\"26.8\" style=\"fill:var(--up)\"/><rect x=\"149.9\" y=\"249.6\" width=\"28.2\" height=\"32.4\" style=\"fill:var(--up);fill-opacity:0.85\"/><line x1=\"208.0\" x2=\"208.0\" y1=\"149.5\" y2=\"188.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"193.9\" y=\"154.1\" width=\"28.2\" height=\"32.1\" style=\"fill:var(--up)\"/><rect x=\"193.9\" y=\"238.0\" width=\"28.2\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.85\"/><line x1=\"252.0\" x2=\"252.0\" y1=\"127.3\" y2=\"156.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"237.9\" y=\"131.2\" width=\"28.2\" height=\"23.0\" style=\"fill:var(--up)\"/><rect x=\"237.9\" y=\"244.9\" width=\"28.2\" height=\"37.1\" style=\"fill:var(--up);fill-opacity:0.85\"/><line x1=\"296.0\" x2=\"296.0\" y1=\"128.9\" y2=\"139.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"281.9\" y=\"131.2\" width=\"28.2\" height=\"6.1\" style=\"fill:var(--down)\"/><rect x=\"281.9\" y=\"271.8\" width=\"28.2\" height=\"10.2\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"340.0\" x2=\"340.0\" y1=\"135.8\" y2=\"144.2\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"325.9\" y=\"137.3\" width=\"28.2\" height=\"4.6\" style=\"fill:var(--down)\"/><rect x=\"325.9\" y=\"274.6\" width=\"28.2\" height=\"7.4\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"384.0\" x2=\"384.0\" y1=\"116.6\" y2=\"143.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"369.9\" y=\"120.5\" width=\"28.2\" height=\"21.4\" style=\"fill:var(--up)\"/><rect x=\"369.9\" y=\"247.3\" width=\"28.2\" height=\"34.7\" style=\"fill:var(--up);fill-opacity:0.85\"/><line x1=\"428.0\" x2=\"428.0\" y1=\"89.8\" y2=\"122.8\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"413.9\" y=\"94.4\" width=\"28.2\" height=\"26.0\" style=\"fill:var(--up)\"/><rect x=\"413.9\" y=\"242.6\" width=\"28.2\" height=\"39.4\" style=\"fill:var(--up);fill-opacity:0.85\"/><line x1=\"472.0\" x2=\"472.0\" y1=\"92.1\" y2=\"101.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"457.9\" y=\"94.4\" width=\"28.2\" height=\"5.4\" style=\"fill:var(--down)\"/><rect x=\"457.9\" y=\"273.7\" width=\"28.2\" height=\"8.3\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"516.0\" x2=\"516.0\" y1=\"76.8\" y2=\"101.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"501.9\" y=\"80.7\" width=\"28.2\" height=\"19.1\" style=\"fill:var(--up)\"/><rect x=\"501.9\" y=\"249.6\" width=\"28.2\" height=\"32.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"560.0\" x2=\"560.0\" y1=\"53.1\" y2=\"83.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"545.9\" y=\"57.7\" width=\"28.2\" height=\"23.0\" style=\"fill:var(--up)\"/><rect x=\"545.9\" y=\"245.9\" width=\"28.2\" height=\"36.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"32.0,213.6 76.0,213.9 120.0,213.7 164.0,198.2 208.0,180.4 252.0,167.5 296.0,165.0 340.0,163.7 384.0,156.4 428.0,146.4 472.0,144.5 516.0,137.1 560.0,128.1\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"565.0\" y=\"124.1\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><circle cx=\"164.0\" cy=\"222.6\" r=\"3.5\" style=\"fill:var(--up)\"/><rect x=\"130.0\" y=\"226.6\" width=\"68\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"134.0\" y=\"236.6\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">NEWS SURGE</text><circle cx=\"296.0\" cy=\"147.6\" r=\"3.5\" style=\"fill:#f5a524\"/><rect x=\"250.0\" y=\"151.6\" width=\"92\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"254.0\" y=\"161.6\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">LIGHT PULLBACK</text><rect x=\"587\" y=\"6\" width=\"45\" height=\"22\" rx=\"5\" style=\"fill:var(--up)\"/><text x=\"609.5\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">YES</text></svg><svg viewBox=\"0 0 640 298\" role=\"img\" aria-label=\"BAD: mid-pack · +1%, RVOL 1.5×, no news, choppy (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">BAD: mid-pack · +1%, RVOL 1.5×, no news, choppy</text><text x=\"14\" y=\"295\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"203.2\" y2=\"203.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"206.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">3.35</text><line x1=\"10\" x2=\"582\" y1=\"169.1\" y2=\"169.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"172.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">3.40</text><line x1=\"10\" x2=\"582\" y1=\"135.0\" y2=\"135.0\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"138.0\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">3.45</text><line x1=\"10\" x2=\"582\" y1=\"100.9\" y2=\"100.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"103.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">3.50</text><line x1=\"10\" x2=\"582\" y1=\"66.8\" y2=\"66.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"69.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">3.55</text><line x1=\"32.0\" x2=\"32.0\" y1=\"80.4\" y2=\"196.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"17.9\" y=\"114.5\" width=\"28.2\" height=\"54.6\" style=\"fill:var(--up)\"/><rect x=\"17.9\" y=\"249.6\" width=\"28.2\" height=\"32.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"76.0\" x2=\"76.0\" y1=\"80.4\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"61.9\" y=\"114.5\" width=\"28.2\" height=\"68.2\" style=\"fill:var(--down)\"/><rect x=\"61.9\" y=\"244.9\" width=\"28.2\" height=\"37.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"120.0\" x2=\"120.0\" y1=\"59.9\" y2=\"210.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"105.9\" y=\"100.9\" width=\"28.2\" height=\"81.9\" style=\"fill:var(--up)\"/><rect x=\"105.9\" y=\"240.3\" width=\"28.2\" height=\"41.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"164.0\" x2=\"164.0\" y1=\"66.8\" y2=\"203.2\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"149.9\" y=\"100.9\" width=\"28.2\" height=\"61.4\" style=\"fill:var(--down)\"/><rect x=\"149.9\" y=\"247.3\" width=\"28.2\" height=\"34.7\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"208.0\" x2=\"208.0\" y1=\"73.6\" y2=\"196.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"193.9\" y=\"121.4\" width=\"28.2\" height=\"40.9\" style=\"fill:var(--up)\"/><rect x=\"193.9\" y=\"254.2\" width=\"28.2\" height=\"27.8\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"252.0\" x2=\"252.0\" y1=\"87.2\" y2=\"196.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"237.9\" y=\"121.4\" width=\"28.2\" height=\"34.1\" style=\"fill:var(--down)\"/><rect x=\"237.9\" y=\"256.5\" width=\"28.2\" height=\"25.5\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"296.0\" x2=\"296.0\" y1=\"53.1\" y2=\"189.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"281.9\" y=\"87.2\" width=\"28.2\" height=\"68.2\" style=\"fill:var(--up)\"/><rect x=\"281.9\" y=\"242.6\" width=\"28.2\" height=\"39.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"340.0\" x2=\"340.0\" y1=\"59.9\" y2=\"210.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"325.9\" y=\"87.2\" width=\"28.2\" height=\"81.9\" style=\"fill:var(--down)\"/><rect x=\"325.9\" y=\"238.0\" width=\"28.2\" height=\"44.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"384.0\" x2=\"384.0\" y1=\"94.1\" y2=\"203.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"369.9\" y=\"135.0\" width=\"28.2\" height=\"34.1\" style=\"fill:var(--up)\"/><rect x=\"369.9\" y=\"251.9\" width=\"28.2\" height=\"30.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"428.0\" x2=\"428.0\" y1=\"100.9\" y2=\"196.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"413.9\" y=\"135.0\" width=\"28.2\" height=\"27.3\" style=\"fill:var(--down)\"/><rect x=\"413.9\" y=\"258.8\" width=\"28.2\" height=\"23.2\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"472.0\" x2=\"472.0\" y1=\"80.4\" y2=\"189.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"457.9\" y=\"114.5\" width=\"28.2\" height=\"47.8\" style=\"fill:var(--up)\"/><rect x=\"457.9\" y=\"254.2\" width=\"28.2\" height=\"27.8\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"516.0\" x2=\"516.0\" y1=\"87.2\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"501.9\" y=\"114.5\" width=\"28.2\" height=\"61.4\" style=\"fill:var(--down)\"/><rect x=\"501.9\" y=\"249.6\" width=\"28.2\" height=\"32.4\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"560.0\" x2=\"560.0\" y1=\"121.4\" y2=\"210.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"545.9\" y=\"155.5\" width=\"28.2\" height=\"20.5\" style=\"fill:var(--up)\"/><rect x=\"545.9\" y=\"261.2\" width=\"28.2\" height=\"20.8\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"32.0,130.5 76.0,146.2 120.0,137.7 164.0,139.3 208.0,137.9 252.0,138.9 296.0,134.2 340.0,136.1 384.0,136.8 428.0,138.0 472.0,137.2 516.0,139.1 560.0,140.2\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"565.0\" y=\"136.2\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><circle cx=\"340.0\" cy=\"51.9\" r=\"3.5\" style=\"fill:var(--down)\"/><rect x=\"285.0\" y=\"33.9\" width=\"110\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"289.0\" y=\"43.9\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">RED ON BIG VOLUME</text><rect x=\"542\" y=\"6\" width=\"90\" height=\"22\" rx=\"5\" style=\"fill:var(--down)\"/><text x=\"587.0\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">NO TRADE</text></svg></div>\n<p style=\"font-size:13px;color:var(--ink-3)\"><em>Left: a clean news surge, big green volume, and pullbacks on small red volume that hold above VWAP — the stock everyone is watching. Right: price goes nowhere around VWAP, red candles come on bigger volume, and nothing stands out — skip it.</em></p>\n<blockquote><p><strong>Trade the most obvious stock.</strong> The #1 % gainer with fresh news gets the most eyes and the most volume; Ross says his pattern works best on the leading gainer. Nothing passes? No trade — that's a winning day for your account.</p></blockquote>\n<h2>5. Practice</h2>\n<ol><li>Tomorrow at 7:30 AM CT write down the top 3 % gainers.</li><li>For each: RVOL, % up, news age (flame color), price, float. Mark each pillar pass/fail against the strict version.</li><li>Circle the one most obvious stock. Then look at its 1-minute chart and run the two checks.</li><li>Write your exit price for any pullback you'd take before you think about profit.</li></ol>\n<p><em>Your numbers on this page:</em> your $600 cash account · $25 max risk per trade · −$75 day stop · 8:30-10:00 AM CT window · Shift+1 = buy 100 at Ask + 5¢ · Shift+D = sell 50% at Bid − 5¢ · Shift+Z = sell 100% at Bid − 5¢.</p>\n",
   "keyHtml": "<h1>Lesson L24 · Quiz and practice answer key</h1><ul>\n<li>Q1 <strong>A</strong>: 1 in 3 (one +$50 pays for two −$25).</li><li>Q2 <strong>B</strong>: a no-emotion size for 10+ days.</li><li>Q3 <strong>A</strong>: under 5M on his scanner slide (10M in his simple plan).</li>\n<li>Q4 <strong>B</strong>: 8M.</li><li>Q5 <strong>A</strong>: under 2 hours.</li><li>Q6 <strong>C</strong>: \"What is my exit price?\"</li><li>Q7 <strong>B</strong>: the #1 gainer with news.</li><li>Q8 <strong>A</strong>: −$50 at 1 : 1, +$50 at 2 : 1.</li></ul>"
  },
  {
   "n": 25,
   "status": "ready",
   "title": "Ultimate Guide, Part 3: Candles, Indicators & Support/Resistance",
   "short": "Ultimate Guide 3: Candles, Indicators & Levels",
   "unitCode": "U3",
   "unit": "The Ultimate Day Trading Guide",
   "duration": "5:27",
   "video": "videos/lesson25.mp4",
   "poster": "assets/img/lesson25_poster.jpg",
   "thumb": "assets/img/lesson25_thumb.jpg",
   "seconds": 328,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 21.7,
     "label": "PART 1",
     "title": "Candles"
    },
    {
     "t": 110.6,
     "label": "PART 2",
     "title": "Indicators: keep it simple"
    },
    {
     "t": 199.1,
     "label": "PART 3",
     "title": "Four charts, then levels"
    },
    {
     "t": 243,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "Ross's step 5, first half, simpler: the four prices in a candle, gravestone vs dragonfly vs chop dojis, the hammer (buy the second candle) and topping-tail exits, the stair-step rule, his indicator set (EMA 9/20/200, VWAP, volume, MACD 12/26/9 on the 1-minute), VWAP and MACD in plain English, the four charts he watches, and where support and resistance live.",
   "learn": [
    "Read a candle's open, high, low and close and tell a meaningful doji from noise.",
    "Use the hammer, topping-tail and stair-step rules.",
    "Set up EMA 9/20/200, VWAP, volume and MACD, and mark support/resistance on the daily."
   ],
   "takeaways": [
    "A candle = open, high, low, close for one period. Wicks are prices reached but not held.",
    "Gravestone doji after a run = bearish; dragonfly after a drop = bullish; dojis in chop = nothing.",
    "Hammer: buy the second (confirming) candle. Topping tail + red new low = exit.",
    "Stair-step rule: two lower lows in a row after entry → out.",
    "Indicators: EMA 9/20/200, VWAP, volume, MACD 12/26/9 (read MACD on the 1-minute only).",
    "VWAP weights by shares; above it buyers are in control. MACD cross = front side over.",
    "Four charts: daily (levels, look left and up), 5-min, 1-min (entry), 10-sec. Support/resistance at VWAP, EMAs, trend lines, old highs; broken resistance → support."
   ],
   "extras": [
    {
     "heading": "Chart setup (TradingView / Webull)",
     "text": "Same set on every timeframe.",
     "steps": [
      {
       "title": "EMA 9",
       "detail": "Short-term trend."
      },
      {
       "title": "EMA 20",
       "detail": "Slower trend."
      },
      {
       "title": "EMA 200",
       "detail": "Big level, especially daily."
      },
      {
       "title": "VWAP",
       "detail": "Session VWAP."
      },
      {
       "title": "Volume",
       "detail": "Colored like the candles."
      },
      {
       "title": "MACD 12, 26, 9",
       "detail": "Read it on the 1-minute chart only."
      }
     ]
    },
    {
     "heading": "Candle exit rules",
     "text": "Any one of these after you're in = sell.",
     "steps": [
      {
       "title": "Gravestone doji",
       "detail": "At the top of a run."
      },
      {
       "title": "Topping tail",
       "detail": "Then a red candle breaking to a new low."
      },
      {
       "title": "Stair-step",
       "detail": "Two lower lows in a row."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "A doji with a long upper wick at the top of a run is a…",
     "opts": [
      "Dragonfly: bullish",
      "Gravestone: bearish",
      "Meaningless"
     ],
     "ans": 1,
     "why": "Buyers pushed up, sellers slammed it back."
    },
    {
     "q": "After a hammer at the bottom of a drop, Ross buys…",
     "opts": [
      "The hammer itself",
      "The next green candle that confirms",
      "Never"
     ],
     "ans": 1,
     "why": "Let the second candle confirm."
    },
    {
     "q": "After your entry, two candles in a row make lower lows. Ross…",
     "opts": [
      "Adds more",
      "Gets out",
      "Waits for a third"
     ],
     "ans": 1,
     "why": "The stair-step rule."
    },
    {
     "q": "Ross reads the MACD on which chart?",
     "opts": [
      "Daily only",
      "1-minute only",
      "Every chart"
     ],
     "ans": 1,
     "why": "Same indicators everywhere, but MACD on the 1-minute."
    },
    {
     "q": "A broken resistance level that holds becomes…",
     "opts": [
      "Support",
      "Worthless",
      "A halt"
     ],
     "ans": 0,
     "why": "Old ceiling, new floor."
    },
    {
     "q": "Several dojis in a sideways chop mean…",
     "opts": [
      "Sell now",
      "Buy now",
      "Nothing"
     ],
     "ans": 2,
     "why": "Dojis only matter after a strong move."
    },
    {
     "q": "100 shares at $1 and 1,000 at $10. VWAP is about…",
     "opts": [
      "$9.18",
      "$5.50",
      "$1.00"
     ],
     "ans": 0,
     "why": "$10,100 ÷ 1,100 shares."
    },
    {
     "q": "Where do you find the next big resistance level?",
     "opts": [
      "The 10-second chart",
      "The daily chart: look left and up",
      "The MACD panel"
     ],
     "ans": 1,
     "why": "Old highs on the daily are where sellers wait."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L25 (Unit U3): Candles, indicators and support/resistance (Ross's step 5, first half)</h1><p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET (CT = ET − 1 hour). Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Source studied: Ross Cameron's public YouTube training <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s\">The Ultimate Day Trading Guide (Full Training Chapters 1-10)</a> (3:06:12), studied word by word from the captions and frame by frame from the video; timestamps below link to the moment in his video. <strong>Every chart on this page is an original Stock School illustration drawn from made-up candles</strong> (labeled ILLUSTRATION), not a copy of his slides or screens. Not affiliated with or endorsed by Ross Cameron or Warrior Trading.</p>\n<h2>1. Capability</h2>\n<p>You can read a candle's four prices, tell a meaningful doji from noise, use the hammer, topping-tail and stair-step rules, set up Ross's indicator set on TradingView or Webull, explain VWAP and MACD in one sentence each, and mark support and resistance on a daily chart.</p>\n<h2>2. Candles (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=3570s\">59:30</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>Part</th><th>Meaning</th></tr></thead><tbody><tr><td>Open / Close</td><td>first / last trade of the period (1 minute on a 1-minute chart)</td></tr><tr><td>High / Low</td><td>top of the upper wick / bottom of the lower wick</td></tr><tr><td>Green</td><td>closed above its open: buyers won the period</td></tr><tr><td>Red</td><td>closed below its open: sellers won</td></tr><tr><td>Body</td><td>box between open and close</td></tr><tr><td>Wicks (shadows)</td><td>prices reached but not held</td></tr></tbody></table></div>\n<p>(S) Candlesticks come from Japanese rice trading. Ross's line: candles are letters; patterns are words like \"buy\" and \"sell\".</p>\n<h3>Doji: where it appears decides what it means (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=3838s\">1:03:58</a>)</h3>\n<div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;align-items:start\"><svg viewBox=\"0 0 640 298\" role=\"img\" aria-label=\"Gravestone doji after a run = bearish (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Gravestone doji after a run = bearish</text><text x=\"14\" y=\"295\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"214.8\" y2=\"214.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"217.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"172.2\" y2=\"172.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"175.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"129.7\" y2=\"129.7\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"132.7\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"87.1\" y2=\"87.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"90.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"10\" x2=\"582\" y1=\"44.6\" y2=\"44.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"47.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.80</text><line x1=\"50.9\" x2=\"50.9\" y1=\"189.2\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"24.7\" y=\"193.5\" width=\"52.3\" height=\"21.3\" style=\"fill:var(--up)\"/><rect x=\"24.7\" y=\"263.1\" width=\"52.3\" height=\"18.9\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"132.6\" x2=\"132.6\" y1=\"163.7\" y2=\"197.8\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"106.4\" y=\"168.0\" width=\"52.3\" height=\"25.5\" style=\"fill:var(--up)\"/><rect x=\"106.4\" y=\"256.9\" width=\"52.3\" height=\"25.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"214.3\" x2=\"214.3\" y1=\"138.2\" y2=\"172.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"188.1\" y=\"144.6\" width=\"52.3\" height=\"23.4\" style=\"fill:var(--up)\"/><rect x=\"188.1\" y=\"253.7\" width=\"52.3\" height=\"28.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"296.0\" x2=\"296.0\" y1=\"110.5\" y2=\"148.8\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"269.9\" y=\"116.9\" width=\"52.3\" height=\"27.7\" style=\"fill:var(--up)\"/><rect x=\"269.9\" y=\"247.4\" width=\"52.3\" height=\"34.6\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"377.7\" x2=\"377.7\" y1=\"53.1\" y2=\"116.9\" style=\"stroke:#f5a524;stroke-width:1.5\"/><rect x=\"351.6\" y=\"116.9\" width=\"52.3\" height=\"1.5\" style=\"fill:#f5a524\"/><rect x=\"351.6\" y=\"238.0\" width=\"52.3\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"459.4\" x2=\"459.4\" y1=\"112.7\" y2=\"153.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"433.3\" y=\"116.9\" width=\"52.3\" height=\"29.8\" style=\"fill:var(--down)\"/><rect x=\"433.3\" y=\"244.3\" width=\"52.3\" height=\"37.7\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"541.1\" x2=\"541.1\" y1=\"142.4\" y2=\"174.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"515.0\" y=\"146.7\" width=\"52.3\" height=\"21.3\" style=\"fill:var(--down)\"/><rect x=\"515.0\" y=\"253.7\" width=\"52.3\" height=\"28.3\" style=\"fill:var(--down);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><circle cx=\"377.7\" cy=\"45.1\" r=\"3.5\" style=\"fill:var(--down)\"/><rect x=\"343.7\" y=\"27.1\" width=\"68\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"347.7\" y=\"37.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">GRAVESTONE</text><rect x=\"551\" y=\"6\" width=\"81\" height=\"22\" rx=\"5\" style=\"fill:var(--down)\"/><text x=\"591.5\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">GET OUT</text></svg><svg viewBox=\"0 0 640 298\" role=\"img\" aria-label=\"Dojis in sideways chop = nothing (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Dojis in sideways chop = nothing</text><text x=\"14\" y=\"295\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"204.3\" y2=\"204.3\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"207.3\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">3.95</text><line x1=\"10\" x2=\"582\" y1=\"141.3\" y2=\"141.3\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"144.3\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"78.3\" y2=\"78.3\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"81.3\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.05</text><line x1=\"45.8\" x2=\"45.8\" y1=\"53.1\" y2=\"179.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"22.9\" y=\"103.5\" width=\"45.8\" height=\"37.8\" style=\"fill:var(--up)\"/><rect x=\"22.9\" y=\"238.0\" width=\"45.8\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"117.2\" x2=\"117.2\" y1=\"53.1\" y2=\"191.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"94.4\" y=\"103.5\" width=\"45.8\" height=\"37.8\" style=\"fill:var(--down)\"/><rect x=\"94.4\" y=\"240.9\" width=\"45.8\" height=\"41.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"188.8\" x2=\"188.8\" y1=\"65.7\" y2=\"204.3\" style=\"stroke:#f5a524;stroke-width:1.5\"/><rect x=\"165.9\" y=\"141.3\" width=\"45.8\" height=\"1.5\" style=\"fill:#f5a524\"/><rect x=\"165.9\" y=\"246.8\" width=\"45.8\" height=\"35.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"260.2\" x2=\"260.2\" y1=\"78.3\" y2=\"191.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"237.4\" y=\"116.1\" width=\"45.8\" height=\"25.2\" style=\"fill:var(--up)\"/><rect x=\"237.4\" y=\"243.9\" width=\"45.8\" height=\"38.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"331.8\" x2=\"331.8\" y1=\"53.1\" y2=\"191.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"308.9\" y=\"116.1\" width=\"45.8\" height=\"25.2\" style=\"fill:var(--down)\"/><rect x=\"308.9\" y=\"246.8\" width=\"45.8\" height=\"35.2\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"403.2\" x2=\"403.2\" y1=\"78.3\" y2=\"216.9\" style=\"stroke:#f5a524;stroke-width:1.5\"/><rect x=\"380.4\" y=\"141.3\" width=\"45.8\" height=\"1.5\" style=\"fill:#f5a524\"/><rect x=\"380.4\" y=\"249.7\" width=\"45.8\" height=\"32.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"474.8\" x2=\"474.8\" y1=\"65.7\" y2=\"179.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"451.9\" y=\"103.5\" width=\"45.8\" height=\"37.8\" style=\"fill:var(--up)\"/><rect x=\"451.9\" y=\"243.9\" width=\"45.8\" height=\"38.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"546.2\" x2=\"546.2\" y1=\"53.1\" y2=\"179.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"523.4\" y=\"103.5\" width=\"45.8\" height=\"37.8\" style=\"fill:var(--down)\"/><rect x=\"523.4\" y=\"246.8\" width=\"45.8\" height=\"35.2\" style=\"fill:var(--down);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><circle cx=\"188.8\" cy=\"57.7\" r=\"3.5\" style=\"fill:var(--acc)\"/><rect x=\"172.8\" y=\"39.7\" width=\"32\" height=\"14\" rx=\"3\" style=\"fill:var(--acc)\"/><text x=\"176.8\" y=\"49.7\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">DOJI</text><circle cx=\"403.2\" cy=\"70.3\" r=\"3.5\" style=\"fill:var(--acc)\"/><rect x=\"387.2\" y=\"52.3\" width=\"32\" height=\"14\" rx=\"3\" style=\"fill:var(--acc)\"/><text x=\"391.2\" y=\"62.3\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">DOJI</text><rect x=\"560\" y=\"6\" width=\"72\" height=\"22\" rx=\"5\" style=\"fill:var(--acc)\"/><text x=\"596.0\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">IGNORE</text></svg></div>\n<svg viewBox=\"0 0 640 298\" role=\"img\" aria-label=\"Dragonfly doji after a drop = bullish (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Dragonfly doji after a drop = bullish</text><text x=\"14\" y=\"295\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"198.2\" y2=\"198.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"201.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"151.4\" y2=\"151.4\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"154.4\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"104.6\" y2=\"104.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"107.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"10\" x2=\"582\" y1=\"57.8\" y2=\"57.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"60.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.80</text><line x1=\"57.7\" x2=\"57.7\" y1=\"53.1\" y2=\"90.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"27.2\" y=\"57.8\" width=\"61.0\" height=\"28.1\" style=\"fill:var(--down)\"/><rect x=\"27.2\" y=\"256.9\" width=\"61.0\" height=\"25.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"153.0\" x2=\"153.0\" y1=\"81.2\" y2=\"123.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"122.5\" y=\"85.9\" width=\"61.0\" height=\"32.8\" style=\"fill:var(--down)\"/><rect x=\"122.5\" y=\"253.7\" width=\"61.0\" height=\"28.3\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"248.3\" x2=\"248.3\" y1=\"113.9\" y2=\"153.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"217.8\" y=\"118.6\" width=\"61.0\" height=\"28.1\" style=\"fill:var(--down)\"/><rect x=\"217.8\" y=\"250.6\" width=\"61.0\" height=\"31.4\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"343.7\" x2=\"343.7\" y1=\"146.7\" y2=\"216.9\" style=\"stroke:#f5a524;stroke-width:1.5\"/><rect x=\"313.2\" y=\"146.7\" width=\"61.0\" height=\"1.5\" style=\"fill:#f5a524\"/><rect x=\"313.2\" y=\"238.0\" width=\"61.0\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"439.0\" x2=\"439.0\" y1=\"111.6\" y2=\"151.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"408.5\" y=\"118.6\" width=\"61.0\" height=\"28.1\" style=\"fill:var(--up)\"/><rect x=\"408.5\" y=\"247.4\" width=\"61.0\" height=\"34.6\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"534.3\" x2=\"534.3\" y1=\"88.2\" y2=\"123.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"503.8\" y=\"95.2\" width=\"61.0\" height=\"23.4\" style=\"fill:var(--up)\"/><rect x=\"503.8\" y=\"253.7\" width=\"61.0\" height=\"28.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><circle cx=\"343.7\" cy=\"224.9\" r=\"3.5\" style=\"fill:var(--up)\"/><rect x=\"312.7\" y=\"228.9\" width=\"62\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"316.7\" y=\"238.9\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">DRAGONFLY</text><rect x=\"551\" y=\"6\" width=\"81\" height=\"22\" rx=\"5\" style=\"fill:var(--up)\"/><text x=\"591.5\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">BULLISH</text></svg>\n<div class=\"tw\"><table><thead><tr><th>Doji</th><th>Where</th><th>Meaning</th></tr></thead><tbody><tr><td>Gravestone (long upper wick, open = close = low)</td><td>top of a strong run</td><td>bearish: a reversal already starting. Don't buy right after it</td></tr><tr><td>Dragonfly (long lower wick)</td><td>bottom of a selloff</td><td>bullish, once the next green confirms</td></tr><tr><td>Long-legged (wicks both ways)</td><td>after a move</td><td>tug of war: a pause or correction</td></tr><tr><td>Any doji</td><td>sideways chop</td><td>means nothing</td></tr></tbody></table></div>\n<h3>Tails and the stair-step rule (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=4201s\">1:10:01</a>, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=4321s\">1:12:01</a>)</h3>\n<div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;align-items:start\"><svg viewBox=\"0 0 640 298\" role=\"img\" aria-label=\"Hammer: buy the 2nd candle, not the hammer (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Hammer: buy the 2nd candle, not the hammer</text><text x=\"14\" y=\"295\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"227.6\" y2=\"227.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"230.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"173.9\" y2=\"173.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"176.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"10\" x2=\"582\" y1=\"120.2\" y2=\"120.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"123.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.80</text><line x1=\"10\" x2=\"582\" y1=\"66.5\" y2=\"66.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"69.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"50.9\" x2=\"50.9\" y1=\"61.2\" y2=\"98.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"24.7\" y=\"66.5\" width=\"52.3\" height=\"26.9\" style=\"fill:var(--down)\"/><rect x=\"24.7\" y=\"260.0\" width=\"52.3\" height=\"22.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"132.6\" x2=\"132.6\" y1=\"88.0\" y2=\"131.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"106.4\" y=\"93.4\" width=\"52.3\" height=\"32.2\" style=\"fill:var(--down)\"/><rect x=\"106.4\" y=\"252.7\" width=\"52.3\" height=\"29.3\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"214.3\" x2=\"214.3\" y1=\"120.2\" y2=\"157.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"188.1\" y=\"125.6\" width=\"52.3\" height=\"24.2\" style=\"fill:var(--down)\"/><rect x=\"188.1\" y=\"256.3\" width=\"52.3\" height=\"25.7\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"296.0\" x2=\"296.0\" y1=\"139.0\" y2=\"216.9\" style=\"stroke:#f5a524;stroke-width:1.5\"/><rect x=\"269.9\" y=\"141.7\" width=\"52.3\" height=\"8.1\" style=\"fill:#f5a524\"/><rect x=\"269.9\" y=\"238.0\" width=\"52.3\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"377.7\" x2=\"377.7\" y1=\"104.1\" y2=\"144.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"351.6\" y=\"109.5\" width=\"52.3\" height=\"32.2\" style=\"fill:var(--up)\"/><rect x=\"351.6\" y=\"241.7\" width=\"52.3\" height=\"40.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"459.4\" x2=\"459.4\" y1=\"74.6\" y2=\"114.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"433.3\" y=\"82.6\" width=\"52.3\" height=\"26.9\" style=\"fill:var(--up)\"/><rect x=\"433.3\" y=\"249.0\" width=\"52.3\" height=\"33.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"541.1\" x2=\"541.1\" y1=\"53.1\" y2=\"88.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"515.0\" y=\"61.2\" width=\"52.3\" height=\"21.5\" style=\"fill:var(--up)\"/><rect x=\"515.0\" y=\"252.7\" width=\"52.3\" height=\"29.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><circle cx=\"296.0\" cy=\"224.9\" r=\"3.5\" style=\"fill:#f5a524\"/><rect x=\"274.0\" y=\"228.9\" width=\"44\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"278.0\" y=\"238.9\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">HAMMER</text><circle cx=\"377.7\" cy=\"96.1\" r=\"3.5\" style=\"fill:var(--up)\"/><rect x=\"349.7\" y=\"78.1\" width=\"56\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"353.7\" y=\"88.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">BUY HERE</text><rect x=\"551\" y=\"6\" width=\"81\" height=\"22\" rx=\"5\" style=\"fill:var(--up)\"/><text x=\"591.5\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">BUY 2ND</text></svg><svg viewBox=\"0 0 640 298\" role=\"img\" aria-label=\"Topping tail, then red + new low = exit (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Topping tail, then red + new low = exit</text><text x=\"14\" y=\"295\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"214.5\" y2=\"214.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"217.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"165.6\" y2=\"165.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"168.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"116.7\" y2=\"116.7\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"119.7\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"67.8\" y2=\"67.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"70.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"57.7\" x2=\"57.7\" y1=\"180.2\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"27.2\" y=\"185.1\" width=\"61.0\" height=\"29.3\" style=\"fill:var(--up)\"/><rect x=\"27.2\" y=\"260.0\" width=\"61.0\" height=\"22.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"153.0\" x2=\"153.0\" y1=\"143.6\" y2=\"190.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"122.5\" y=\"150.9\" width=\"61.0\" height=\"34.2\" style=\"fill:var(--up)\"/><rect x=\"122.5\" y=\"253.7\" width=\"61.0\" height=\"28.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"248.3\" x2=\"248.3\" y1=\"114.2\" y2=\"155.8\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"217.8\" y=\"121.6\" width=\"61.0\" height=\"29.3\" style=\"fill:var(--up)\"/><rect x=\"217.8\" y=\"247.4\" width=\"61.0\" height=\"34.6\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"343.7\" x2=\"343.7\" y1=\"53.1\" y2=\"131.3\" style=\"stroke:#f5a524;stroke-width:1.5\"/><rect x=\"313.2\" y=\"121.6\" width=\"61.0\" height=\"7.3\" style=\"fill:#f5a524\"/><rect x=\"313.2\" y=\"238.0\" width=\"61.0\" height=\"44.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"439.0\" x2=\"439.0\" y1=\"124.0\" y2=\"165.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"408.5\" y=\"128.9\" width=\"61.0\" height=\"29.3\" style=\"fill:var(--down)\"/><rect x=\"408.5\" y=\"247.4\" width=\"61.0\" height=\"34.6\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"534.3\" x2=\"534.3\" y1=\"153.3\" y2=\"185.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"503.8\" y=\"158.2\" width=\"61.0\" height=\"19.6\" style=\"fill:var(--down)\"/><rect x=\"503.8\" y=\"256.9\" width=\"61.0\" height=\"25.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><circle cx=\"343.7\" cy=\"45.1\" r=\"3.5\" style=\"fill:var(--down)\"/><rect x=\"303.7\" y=\"27.1\" width=\"80\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"307.7\" y=\"37.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">TOPPING TAIL</text><circle cx=\"439.0\" cy=\"173.6\" r=\"3.5\" style=\"fill:var(--down)\"/><rect x=\"414.0\" y=\"177.6\" width=\"50\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"418.0\" y=\"187.6\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">NEW LOW</text><rect x=\"578\" y=\"6\" width=\"54\" height=\"22\" rx=\"5\" style=\"fill:var(--down)\"/><text x=\"605.0\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">SELL</text></svg></div>\n<svg viewBox=\"0 0 640 298\" role=\"img\" aria-label=\"Stair-step: two lower lows in a row = out (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Stair-step: two lower lows in a row = out</text><text x=\"14\" y=\"295\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"213.7\" y2=\"213.7\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"216.7\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"150.7\" y2=\"150.7\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"153.7\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"87.8\" y2=\"87.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"90.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"50.9\" x2=\"50.9\" y1=\"163.3\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"24.7\" y=\"169.6\" width=\"52.3\" height=\"44.1\" style=\"fill:var(--up)\"/><rect x=\"24.7\" y=\"250.0\" width=\"52.3\" height=\"32.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"132.6\" x2=\"132.6\" y1=\"109.8\" y2=\"175.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"106.4\" y=\"119.3\" width=\"52.3\" height=\"50.4\" style=\"fill:var(--up)\"/><rect x=\"106.4\" y=\"238.0\" width=\"52.3\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"214.3\" x2=\"214.3\" y1=\"72.0\" y2=\"125.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"188.1\" y=\"81.5\" width=\"52.3\" height=\"37.8\" style=\"fill:var(--up)\"/><rect x=\"188.1\" y=\"242.0\" width=\"52.3\" height=\"40.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"296.0\" x2=\"296.0\" y1=\"53.1\" y2=\"87.8\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"269.9\" y=\"68.9\" width=\"52.3\" height=\"12.6\" style=\"fill:var(--up)\"/><rect x=\"269.9\" y=\"250.0\" width=\"52.3\" height=\"32.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"377.7\" x2=\"377.7\" y1=\"62.6\" y2=\"97.2\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"351.6\" y=\"68.9\" width=\"52.3\" height=\"18.9\" style=\"fill:var(--down)\"/><rect x=\"351.6\" y=\"254.0\" width=\"52.3\" height=\"28.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"459.4\" x2=\"459.4\" y1=\"81.5\" y2=\"119.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"433.3\" y=\"87.8\" width=\"52.3\" height=\"22.0\" style=\"fill:var(--down)\"/><rect x=\"433.3\" y=\"251.6\" width=\"52.3\" height=\"30.4\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"541.1\" x2=\"541.1\" y1=\"103.5\" y2=\"144.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"515.0\" y=\"109.8\" width=\"52.3\" height=\"25.2\" style=\"fill:var(--down)\"/><rect x=\"515.0\" y=\"253.2\" width=\"52.3\" height=\"28.8\" style=\"fill:var(--down);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><circle cx=\"377.7\" cy=\"105.2\" r=\"3.5\" style=\"fill:#f5a524\"/><rect x=\"340.7\" y=\"109.2\" width=\"74\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"344.7\" y=\"119.2\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">LOWER LOW 1</text><circle cx=\"459.4\" cy=\"127.3\" r=\"3.5\" style=\"fill:var(--down)\"/><rect x=\"422.4\" y=\"131.3\" width=\"74\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"426.4\" y=\"141.3\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">LOWER LOW 2</text><rect x=\"587\" y=\"6\" width=\"45\" height=\"22\" rx=\"5\" style=\"fill:var(--down)\"/><text x=\"609.5\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">OUT</text></svg>\n<ul><li><strong>Bottoming tail / hammer:</strong> the low becomes support. Ross buys the <strong>second</strong> candle, the green one that confirms, not the hammer itself.</li><li><strong>Topping tail / shooting star:</strong> exit when the next candle turns red and breaks to a new low.</li><li><strong>Stair-step:</strong> strong stocks make higher lows. Two lower lows in a row after you're in → get out.</li></ul>\n<h2>3. Indicators: keep it simple (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=4353s\">1:12:33</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>Indicator</th><th>Setting</th><th>Ross's color</th><th>Use</th></tr></thead><tbody><tr><td>EMA</td><td>9</td><td>gray</td><td>short-term trend; strong stocks ride above it</td></tr><tr><td>EMA</td><td>20</td><td>blue</td><td>slower trend</td></tr><tr><td>EMA</td><td>200</td><td>purple</td><td>big level, especially on the daily</td></tr><tr><td>VWAP</td><td>session</td><td>orange</td><td>above = buyers in control</td></tr><tr><td>Volume</td><td>bars colored like candles</td><td>—</td><td>is the move backed by buying?</td></tr><tr><td>MACD</td><td>12, 26, 9</td><td>—</td><td>1-minute chart only: positive = OK to buy; cross down = exit</td></tr></tbody></table></div>\n<p><strong>Set it up (I):</strong> TradingView → Indicators → \"Moving Average Exponential\" ×3 (9, 20, 200), \"VWAP\", \"Volume\", \"MACD\" (12, 26, close, 9). Webull Desktop → Indicators → EMA, VWAP, MACD. Use the same set on the 10-second, 1-minute, 5-minute and daily charts, but read MACD on the 1-minute only. An EMA weights recent prices more than a simple average, so it reacts faster.</p>\n<h3>VWAP in one example (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=4654s\">1:17:34</a>)</h3>\n<div class=\"tw\"><table><thead><tr><th>Trade</th><th>Price</th><th>Shares</th><th>Dollars</th></tr></thead><tbody><tr><td>1</td><td>$1.00</td><td>100</td><td>$100</td></tr><tr><td>2</td><td>$10.00</td><td>1,000</td><td>$10,000</td></tr><tr><td>Simple average of prices</td><td>$5.50</td><td></td><td>ignores shares</td></tr><tr><td><strong>VWAP</strong> = $10,100 ÷ 1,100 shares</td><td><strong>≈ $9.18</strong></td><td></td><td>where most shares traded</td></tr></tbody></table></div>\n<p>Above VWAP, the average buyer today is winning → buyers in control. Below, sellers. Ross trades stocks above VWAP.</p>\n<h3>MACD in one picture (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=4812s\">1:20:12</a>)</h3>\n<svg viewBox=\"0 0 640 358\" role=\"img\" aria-label=\"MACD: averages spread (front side) → cross (back side) (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">MACD: averages spread (front side) → cross (back side)</text><text x=\"14\" y=\"355\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"199.6\" y2=\"199.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"202.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"160.2\" y2=\"160.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"163.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.25</text><line x1=\"10\" x2=\"582\" y1=\"120.8\" y2=\"120.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"123.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.50</text><line x1=\"10\" x2=\"582\" y1=\"81.5\" y2=\"81.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"84.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.75</text><line x1=\"10\" x2=\"582\" y1=\"42.1\" y2=\"42.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"45.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"25.9\" x2=\"25.9\" y1=\"194.8\" y2=\"202.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"15.7\" y=\"198.0\" width=\"20.3\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"15.7\" y=\"278.8\" width=\"20.3\" height=\"3.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"57.7\" x2=\"57.7\" y1=\"194.8\" y2=\"202.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"47.5\" y=\"198.0\" width=\"20.3\" height=\"1.6\" style=\"fill:var(--down)\"/><rect x=\"47.5\" y=\"278.8\" width=\"20.3\" height=\"3.2\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"89.4\" x2=\"89.4\" y1=\"196.4\" y2=\"201.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"79.3\" y=\"199.6\" width=\"20.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"79.3\" y=\"278.8\" width=\"20.3\" height=\"3.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"121.2\" x2=\"121.2\" y1=\"196.4\" y2=\"202.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"111.1\" y=\"198.0\" width=\"20.3\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"111.1\" y=\"278.8\" width=\"20.3\" height=\"3.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"153.0\" x2=\"153.0\" y1=\"194.8\" y2=\"201.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"142.8\" y=\"198.0\" width=\"20.3\" height=\"1.6\" style=\"fill:var(--down)\"/><rect x=\"142.8\" y=\"278.8\" width=\"20.3\" height=\"3.2\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"184.8\" x2=\"184.8\" y1=\"194.8\" y2=\"202.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"174.6\" y=\"198.0\" width=\"20.3\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"174.6\" y=\"278.8\" width=\"20.3\" height=\"3.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"216.6\" x2=\"216.6\" y1=\"168.1\" y2=\"199.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"206.4\" y=\"172.8\" width=\"20.3\" height=\"25.2\" style=\"fill:var(--up)\"/><rect x=\"206.4\" y=\"262.0\" width=\"20.3\" height=\"20.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"248.3\" x2=\"248.3\" y1=\"135.0\" y2=\"175.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"238.2\" y=\"141.3\" width=\"20.3\" height=\"31.5\" style=\"fill:var(--up)\"/><rect x=\"238.2\" y=\"254.0\" width=\"20.3\" height=\"28.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"280.1\" x2=\"280.1\" y1=\"105.1\" y2=\"144.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"269.9\" y=\"113.0\" width=\"20.3\" height=\"28.3\" style=\"fill:var(--up)\"/><rect x=\"269.9\" y=\"252.0\" width=\"20.3\" height=\"30.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"311.9\" x2=\"311.9\" y1=\"84.6\" y2=\"116.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"301.7\" y=\"94.1\" width=\"20.3\" height=\"18.9\" style=\"fill:var(--up)\"/><rect x=\"301.7\" y=\"256.0\" width=\"20.3\" height=\"26.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"343.7\" x2=\"343.7\" y1=\"53.1\" y2=\"97.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"333.5\" y=\"87.8\" width=\"20.3\" height=\"6.3\" style=\"fill:var(--up)\"/><rect x=\"333.5\" y=\"254.0\" width=\"20.3\" height=\"28.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"375.4\" x2=\"375.4\" y1=\"84.6\" y2=\"127.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"365.3\" y=\"87.8\" width=\"20.3\" height=\"34.6\" style=\"fill:var(--down)\"/><rect x=\"365.3\" y=\"238.0\" width=\"20.3\" height=\"44.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"407.2\" x2=\"407.2\" y1=\"114.5\" y2=\"135.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"397.1\" y=\"122.4\" width=\"20.3\" height=\"7.9\" style=\"fill:var(--down)\"/><rect x=\"397.1\" y=\"262.0\" width=\"20.3\" height=\"20.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"439.0\" x2=\"439.0\" y1=\"125.6\" y2=\"153.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"428.8\" y=\"130.3\" width=\"20.3\" height=\"18.9\" style=\"fill:var(--down)\"/><rect x=\"428.8\" y=\"258.0\" width=\"20.3\" height=\"24.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"470.8\" x2=\"470.8\" y1=\"144.4\" y2=\"171.2\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"460.6\" y=\"149.2\" width=\"20.3\" height=\"15.7\" style=\"fill:var(--down)\"/><rect x=\"460.6\" y=\"260.0\" width=\"20.3\" height=\"22.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"502.6\" x2=\"502.6\" y1=\"160.2\" y2=\"193.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"492.4\" y=\"164.9\" width=\"20.3\" height=\"22.0\" style=\"fill:var(--down)\"/><rect x=\"492.4\" y=\"258.0\" width=\"20.3\" height=\"24.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"534.3\" x2=\"534.3\" y1=\"182.2\" y2=\"207.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"524.2\" y=\"187.0\" width=\"20.3\" height=\"15.7\" style=\"fill:var(--down)\"/><rect x=\"524.2\" y=\"264.0\" width=\"20.3\" height=\"18.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"566.1\" x2=\"566.1\" y1=\"198.0\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"555.9\" y=\"202.7\" width=\"20.3\" height=\"9.4\" style=\"fill:var(--down)\"/><rect x=\"555.9\" y=\"268.0\" width=\"20.3\" height=\"14.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"25.9,198.0 57.7,198.3 89.4,198.6 121.2,198.5 153.0,198.7 184.8,198.5 216.6,193.4 248.3,183.0 280.1,169.0 311.9,154.0 343.7,140.7 375.4,137.1 407.2,135.7 439.0,138.4 470.8,143.7 502.6,152.4 534.3,162.4 566.1,172.4\" style=\"fill:none;stroke:#f5a524;stroke-width:1.6\"/><text x=\"571.1\" y=\"168.4\" style=\"fill:#f5a524;font:700 8px ui-monospace,monospace\">9EMA</text><line x1=\"10\" x2=\"582\" y1=\"316.0\" y2=\"316.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"588\" y=\"300\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"18.9\" y=\"316.0\" width=\"14.0\" height=\"0.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"50.7\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"82.5\" y=\"316.0\" width=\"14.0\" height=\"0.2\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"114.2\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"146.0\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"177.8\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"209.6\" y=\"314.4\" width=\"14.0\" height=\"1.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"241.3\" y=\"311.3\" width=\"14.0\" height=\"4.7\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"273.1\" y=\"307.8\" width=\"14.0\" height=\"8.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"304.9\" y=\"304.8\" width=\"14.0\" height=\"11.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"336.7\" y=\"303.2\" width=\"14.0\" height=\"12.8\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"368.5\" y=\"305.2\" width=\"14.0\" height=\"10.8\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"400.2\" y=\"307.6\" width=\"14.0\" height=\"8.4\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"432.0\" y=\"311.0\" width=\"14.0\" height=\"5.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"463.8\" y=\"314.5\" width=\"14.0\" height=\"1.5\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"495.6\" y=\"316.0\" width=\"14.0\" height=\"2.4\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"527.3\" y=\"316.0\" width=\"14.0\" height=\"5.9\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"559.1\" y=\"316.0\" width=\"14.0\" height=\"8.5\" style=\"fill:var(--down);fill-opacity:.45\"/><polyline points=\"25.9,316.0 57.7,316.1 89.4,316.2 121.2,316.2 153.0,316.3 184.8,316.2 216.6,314.1 248.3,309.9 280.1,304.3 311.9,298.5 343.7,293.7 375.4,293.0 407.2,293.4 439.0,295.5 470.8,298.6 502.6,303.1 534.3,308.0 566.1,312.8\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"25.9,316.0 57.7,316.0 89.4,316.1 121.2,316.1 153.0,316.1 184.8,316.1 216.6,315.7 248.3,314.6 280.1,312.5 311.9,309.7 343.7,306.5 375.4,303.8 407.2,301.7 439.0,300.5 470.8,300.1 502.6,300.7 534.3,302.2 566.1,304.3\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><circle cx=\"280.1\" cy=\"97.1\" r=\"3.5\" style=\"fill:var(--up)\"/><rect x=\"249.1\" y=\"79.1\" width=\"62\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"253.1\" y=\"89.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">SPREADING</text><circle cx=\"502.6\" cy=\"201.3\" r=\"3.5\" style=\"fill:var(--down)\"/><rect x=\"483.6\" y=\"205.3\" width=\"38\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"487.6\" y=\"215.3\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">CROSS</text></svg>\n<p>(S) Ross explains MACD with the 9 and 20 EMAs: when the fast one pulls away from the slow one, price is rising fast (the front side). When they squeeze together, the move stalls. When they cross, the front side is over and breakouts fail more often. He added the MACD check in the 2022 bear market to avoid false breakouts. (V) The standard MACD is the 12-EMA minus the 26-EMA, with a 9-period signal line.</p>\n<h2>4. Four charts, then levels (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=5109s\">1:25:09</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>Chart</th><th>Job</th></tr></thead><tbody><tr><td>Daily</td><td>the map: resistance by looking left and up for old highs; the 200 EMA</td></tr><tr><td>5-minute</td><td>today's big picture: above VWAP? any exit signs?</td></tr><tr><td>1-minute</td><td>the entry chart: pullback, trigger, stop, MACD</td></tr><tr><td>10-second</td><td>fine timing on the break (optional)</td></tr></tbody></table></div>\n<p>(S) Best trades line up on all four timeframes; not required, but that's the A+ setup.</p>\n<h3>Support and resistance (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=5161s\">1:26:01</a>)</h3>\n<ul><li>Support = a floor where buyers show up; resistance = a ceiling where sellers do.</li><li>Find them at VWAP, the 9/20/200 EMAs, trend lines, prior prices (old highs, half and whole dollars).</li><li>A broken ceiling that holds often becomes the new floor.</li></ul>\n<h2>5. Practice</h2>\n<ol><li>Set up TradingView with the indicator set above.</li><li>On today's top gainer, find one gravestone doji, one hammer and one stair-step exit. Screenshot each.</li><li>On its daily chart, draw lines at the old highs to the left. Which one is the next ceiling?</li><li>Write one sentence each: what is VWAP? what does a MACD cross mean?</li></ol>\n",
   "keyHtml": "<h1>Lesson L25 · Quiz and practice answer key</h1><ul>\n<li>Q1 <strong>B</strong>: gravestone, bearish.</li><li>Q2 <strong>B</strong>: the next green candle that confirms.</li><li>Q3 <strong>B</strong>: get out (stair-step).</li><li>Q4 <strong>B</strong>: 1-minute only.</li><li>Q5 <strong>A</strong>: support.</li>\n<li>Q6 <strong>C</strong>: nothing; dojis matter only after a strong move.</li><li>Q7 <strong>A</strong>: $10,100 ÷ 1,100 ≈ $9.18.</li><li>Q8 <strong>B</strong>: the daily, looking left and up.</li></ul>"
  },
  {
   "n": 26,
   "status": "ready",
   "title": "Ultimate Guide, Part 4: The Micro Pullback & the Six Exit Signals",
   "short": "Ultimate Guide 4: Micro Pullback & Exits",
   "unitCode": "U4",
   "unit": "The Ultimate Day Trading Guide",
   "duration": "5:33",
   "video": "videos/lesson26.mp4",
   "poster": "assets/img/lesson26_poster.jpg",
   "thumb": "assets/img/lesson26_thumb.jpg",
   "seconds": 333.1,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 25.1,
     "label": "PART 1",
     "title": "The recipe"
    },
    {
     "t": 117.1,
     "label": "PART 2",
     "title": "Don't chase"
    },
    {
     "t": 170.3,
     "label": "PART 3",
     "title": "The six exit signals"
    },
    {
     "t": 242.6,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "Ross's favorite pattern, step by step on original charts: surge, light pullback, the two checks, entry on the first new high, stop at the pullback low, target at the high of day, your three-limit share math on a $600 account, why you never chase 13 green candles, why only the 1st and 2nd pullbacks, the flat-top and other patterns, 'cap the losers, not the winners', and the six exit signals with your hotkeys.",
   "learn": [
    "Find a micro pullback and draw buy, stop and 2 : 1 lines before clicking.",
    "Size a trade from three limits: $25 risk, $600 cash and your 100-share hotkey.",
    "Exit on the six signals: high-volume red, MACD cross, topping tail, VWAP break, 9 EMA break, Level 2/tape seller."
   ],
   "takeaways": [
    "Micro pullback: surge on volume → 1-3 light red candles → first candle to break the prior high. Stop 1¢ under the pullback low. Target = high-of-day retest ≥ 2 : 1.",
    "Shares = the smallest of: $25 ÷ (stop + 5¢), $600 ÷ price, and your 100-share hotkey.",
    "Don't buy an extended run with no pullback: there's no nearby stop. Another train will come.",
    "Trade only the 1st and 2nd pullbacks.",
    "Same idea in other patterns: flat-top breakout, first new high after a selloff, 1st/2nd 5-min MA pullback.",
    "Cap losers, not winners: sell half at 2 : 1 (Shift+D), hold a piece until an exit signal (Shift+Z).",
    "Six exits: high-volume red · MACD cross · topping tail/doji · VWAP break · 9 EMA break · Level 2 seller / red tape burst."
   ],
   "extras": [
    {
     "heading": "Micro-pullback ticket (fill before you click)",
     "text": "If any line is blank, no trade.",
     "steps": [
      {
       "title": "Two checks",
       "detail": "MACD positive: Y/N · light red volume: Y/N."
      },
      {
       "title": "Buy",
       "detail": "1¢ over the last pullback candle's high."
      },
      {
       "title": "Stop",
       "detail": "1¢ under the pullback low."
      },
      {
       "title": "2 : 1 line",
       "detail": "Buy + 2 × (buy − stop). High of day at or beyond it?"
      },
      {
       "title": "Shares",
       "detail": "Smallest of $25 ÷ (stop gap + 5¢), $600 ÷ price, 100."
      },
      {
       "title": "Exits",
       "detail": "Shift+D at 2 : 1 → stop to break-even → Shift+Z on the first exit signal."
      }
     ]
    },
    {
     "heading": "The six exit signals",
     "text": "Earliest signal wins.",
     "steps": [
      {
       "title": "1 · High-volume red candle",
       "detail": "Sellers just showed up big."
      },
      {
       "title": "2 · MACD crossover",
       "detail": "1-minute MACD below signal."
      },
      {
       "title": "3 · Topping tail / doji",
       "detail": "Long upper wick at the top."
      },
      {
       "title": "4 · VWAP break",
       "detail": "Close below VWAP."
      },
      {
       "title": "5 · 9 EMA break",
       "detail": "Close below the 9 EMA."
      },
      {
       "title": "6 · Level 2 / tape",
       "detail": "Big ask wall or a burst of red prints."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "Entry $4.60, stop $4.52. The 2 : 1 target is…",
     "opts": [
      "$4.68",
      "$4.76",
      "$4.92"
     ],
     "ans": 1,
     "why": "8¢ risk × 2 = 16¢ above the entry."
    },
    {
     "q": "13 green candles in a row, no pullback yet. You…",
     "opts": [
      "Buy now before it's gone",
      "Wait for a pullback",
      "Short it"
     ],
     "ans": 1,
     "why": "No pullback = no nearby stop. Another train comes."
    },
    {
     "q": "Which pullbacks does Ross want beginners to trade?",
     "opts": [
      "1st and 2nd",
      "3rd and 4th",
      "Any of them"
     ],
     "ans": 0,
     "why": "Later pullbacks fail more often."
    },
    {
     "q": "Which is NOT one of the six exit signals?",
     "opts": [
      "High-volume red candle",
      "Break of VWAP",
      "A new high of day"
     ],
     "ans": 2,
     "why": "A new high is the goal."
    },
    {
     "q": "'I cap my losers, not my winners' means…",
     "opts": [
      "Fixed stop; let winners run to an exit signal",
      "Sell every winner at +5¢",
      "Never use stops"
     ],
     "ans": 0,
     "why": "The loss is fixed; the profit isn't."
    },
    {
     "q": "$600 cash, a $4.60 stock. The most shares you can buy is about…",
     "opts": [
      "192",
      "130",
      "600"
     ],
     "ans": 1,
     "why": "$600 ÷ $4.60 ≈ 130: the cash limit."
    },
    {
     "q": "You're in, target not hit yet, and a high-volume red candle prints. You…",
     "opts": [
      "Hold for the target",
      "Buy more",
      "Get out: the signal beats the plan"
     ],
     "ans": 2,
     "why": "Exit signals override the target."
    },
    {
     "q": "Where does the stop go on a micro pullback?",
     "opts": [
      "1¢ under the pullback low",
      "10% below entry",
      "At VWAP always"
     ],
     "ans": 0,
     "why": "Where the setup is proven wrong."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L26 (Unit U4): Ross's favorite pattern (the micro pullback) and the six exit signals (step 5, second half)</h1><p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET (CT = ET − 1 hour). Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Source studied: Ross Cameron's public YouTube training <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s\">The Ultimate Day Trading Guide (Full Training Chapters 1-10)</a> (3:06:12), studied word by word from the captions and frame by frame from the video; timestamps below link to the moment in his video. <strong>Every chart on this page is an original Stock School illustration drawn from made-up candles</strong> (labeled ILLUSTRATION), not a copy of his slides or screens. Not affiliated with or endorsed by Ross Cameron or Warrior Trading.</p>\n<h2>1. Capability</h2>\n<p>You can find a micro pullback, draw its buy, stop and 2 : 1 lines before you click, size it for a $600 cash account in under a minute, refuse to chase an extended run, trade only the 1st and 2nd pullbacks, and sell on the six exit signals.</p>\n<h2>2. The recipe (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=5323s\">1:28:43</a>–<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=5465s\">1:31:05</a>, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=5913s\">1:38:33</a>)</h2>\n<svg viewBox=\"0 0 640 358\" role=\"img\" aria-label=\"The micro pullback: surge → light pullback → first new high (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">The micro pullback: surge → light pullback → first new high</text><text x=\"14\" y=\"355\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"213.6\" y2=\"213.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"216.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"180.9\" y2=\"180.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"183.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"148.1\" y2=\"148.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"151.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"115.3\" y2=\"115.3\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"118.3\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"10\" x2=\"582\" y1=\"82.6\" y2=\"82.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"85.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.80</text><line x1=\"10\" x2=\"582\" y1=\"49.8\" y2=\"49.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"52.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"27.9\" x2=\"27.9\" y1=\"208.7\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"16.4\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"16.4\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"63.6\" x2=\"63.6\" y1=\"208.7\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"52.2\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--down)\"/><rect x=\"52.2\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"99.4\" x2=\"99.4\" y1=\"210.3\" y2=\"215.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"87.9\" y=\"213.6\" width=\"22.9\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"87.9\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"135.1\" x2=\"135.1\" y1=\"210.3\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"123.7\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"123.7\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"170.9\" x2=\"170.9\" y1=\"208.7\" y2=\"215.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"159.4\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--down)\"/><rect x=\"159.4\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"206.6\" x2=\"206.6\" y1=\"208.7\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"195.2\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"195.2\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"242.4\" x2=\"242.4\" y1=\"177.6\" y2=\"213.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"230.9\" y=\"182.5\" width=\"22.9\" height=\"29.5\" style=\"fill:var(--up)\"/><rect x=\"230.9\" y=\"250.9\" width=\"22.9\" height=\"31.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"278.1\" x2=\"278.1\" y1=\"139.9\" y2=\"185.8\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"266.7\" y=\"146.5\" width=\"22.9\" height=\"36.0\" style=\"fill:var(--up)\"/><rect x=\"266.7\" y=\"238.0\" width=\"22.9\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"313.9\" x2=\"313.9\" y1=\"112.1\" y2=\"149.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"302.4\" y=\"120.3\" width=\"22.9\" height=\"26.2\" style=\"fill:var(--up)\"/><rect x=\"302.4\" y=\"245.8\" width=\"22.9\" height=\"36.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"349.6\" x2=\"349.6\" y1=\"84.2\" y2=\"123.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"338.2\" y=\"103.9\" width=\"22.9\" height=\"16.4\" style=\"fill:var(--up)\"/><rect x=\"338.2\" y=\"253.5\" width=\"22.9\" height=\"28.5\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"385.4\" x2=\"385.4\" y1=\"100.6\" y2=\"117.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"373.9\" y=\"103.9\" width=\"22.9\" height=\"9.8\" style=\"fill:var(--down)\"/><rect x=\"373.9\" y=\"272.7\" width=\"22.9\" height=\"9.3\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"421.1\" x2=\"421.1\" y1=\"112.1\" y2=\"126.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"409.7\" y=\"113.7\" width=\"22.9\" height=\"8.2\" style=\"fill:var(--down)\"/><rect x=\"409.7\" y=\"274.8\" width=\"22.9\" height=\"7.2\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"456.9\" x2=\"456.9\" y1=\"117.0\" y2=\"125.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"445.4\" y=\"120.3\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"445.4\" y=\"276.3\" width=\"22.9\" height=\"5.7\" style=\"fill:var(--up);fill-opacity:0.85\"/><line x1=\"492.6\" x2=\"492.6\" y1=\"95.7\" y2=\"121.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"481.2\" y=\"100.6\" width=\"22.9\" height=\"19.7\" style=\"fill:var(--up)\"/><rect x=\"481.2\" y=\"256.1\" width=\"22.9\" height=\"25.9\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"528.4\" x2=\"528.4\" y1=\"71.1\" y2=\"103.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"516.9\" y=\"77.7\" width=\"22.9\" height=\"22.9\" style=\"fill:var(--up)\"/><rect x=\"516.9\" y=\"249.9\" width=\"22.9\" height=\"32.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"564.1\" x2=\"564.1\" y1=\"53.1\" y2=\"82.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"552.7\" y=\"61.3\" width=\"22.9\" height=\"16.4\" style=\"fill:var(--up)\"/><rect x=\"552.7\" y=\"258.7\" width=\"22.9\" height=\"23.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"27.9,212.5 63.6,212.8 99.4,212.9 135.1,212.9 170.9,212.9 206.6,212.8 242.4,200.8 278.1,181.7 313.9,167.2 349.6,156.3 385.4,153.8 421.1,152.5 456.9,151.5 492.6,146.0 528.4,137.9 564.1,131.6\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"569.1\" y=\"127.6\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><polyline points=\"27.9,212.0 63.6,212.3 99.4,212.6 135.1,212.5 170.9,212.7 206.6,212.5 242.4,206.5 278.1,194.5 313.9,179.7 349.6,164.5 385.4,154.4 421.1,147.9 456.9,142.3 492.6,134.0 528.4,122.7 564.1,110.4\" style=\"fill:none;stroke:#f5a524;stroke-width:1.6\"/><text x=\"569.1\" y=\"106.4\" style=\"fill:#f5a524;font:700 8px ui-monospace,monospace\">9EMA</text><line x1=\"10\" x2=\"582\" y1=\"316.0\" y2=\"316.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"588\" y=\"300\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"20.0\" y=\"316.0\" width=\"15.7\" height=\"0.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"55.8\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"91.5\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"127.3\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"163.0\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"198.8\" y=\"316.0\" width=\"15.7\" height=\"0.0\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"234.5\" y=\"314.7\" width=\"15.7\" height=\"1.3\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"270.3\" y=\"312.4\" width=\"15.7\" height=\"3.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"306.0\" y=\"310.0\" width=\"15.7\" height=\"6.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"341.8\" y=\"308.2\" width=\"15.7\" height=\"7.8\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"377.5\" y=\"307.9\" width=\"15.7\" height=\"8.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"413.3\" y=\"308.5\" width=\"15.7\" height=\"7.5\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"449.0\" y=\"309.3\" width=\"15.7\" height=\"6.7\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"484.8\" y=\"309.4\" width=\"15.7\" height=\"6.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"520.5\" y=\"309.0\" width=\"15.7\" height=\"7.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"556.3\" y=\"308.4\" width=\"15.7\" height=\"7.6\" style=\"fill:var(--up);fill-opacity:.45\"/><polyline points=\"27.9,316.0 63.6,316.1 99.4,316.2 135.1,316.1 170.9,316.2 206.6,316.1 242.4,314.5 278.1,311.3 313.9,307.4 349.6,303.6 385.4,301.3 421.1,300.0 456.9,299.2 492.6,297.6 528.4,295.4 564.1,293.0\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"27.9,316.0 63.6,316.0 99.4,316.0 135.1,316.1 170.9,316.1 206.6,316.1 242.4,315.8 278.1,314.9 313.9,313.4 349.6,311.4 385.4,309.4 421.1,307.5 456.9,305.9 492.6,304.2 528.4,302.5 564.1,300.6\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><circle cx=\"313.9\" cy=\"104.1\" r=\"3.5\" style=\"fill:var(--up)\"/><rect x=\"294.9\" y=\"86.1\" width=\"38\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"298.9\" y=\"96.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">SURGE</text><circle cx=\"421.1\" cy=\"134.8\" r=\"3.5\" style=\"fill:#f5a524\"/><rect x=\"375.1\" y=\"138.8\" width=\"92\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"379.1\" y=\"148.8\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">LIGHT PULLBACK</text><circle cx=\"492.6\" cy=\"87.7\" r=\"3.5\" style=\"fill:var(--up)\"/><rect x=\"473.6\" y=\"69.7\" width=\"38\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"477.6\" y=\"79.7\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">ENTRY</text><rect x=\"587\" y=\"6\" width=\"45\" height=\"22\" rx=\"5\" style=\"fill:var(--up)\"/><text x=\"609.5\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">YES</text></svg>\n<div class=\"tw\"><table><thead><tr><th>Ingredient</th><th>What to see</th><th>Ross's slide wording (paraphrased)</th></tr></thead><tbody><tr><td>1 · Surge</td><td>big green candles on high volume</td><td>high-volume green bars preferred</td></tr><tr><td>2 · Light pullback</td><td>1-3 small red candles on light volume</td><td>light-volume pullback preferred</td></tr><tr><td>3 · Two checks (L23)</td><td>1-min MACD positive · no heavy red volume</td><td>MACD open</td></tr><tr><td>4 · Entry</td><td>first candle to break the prior candle's high</td><td>enter as a green candle breaks the high of the previous red candle</td></tr><tr><td>5 · Stop</td><td>1¢ under the pullback low</td><td>stop at the low of the pullback</td></tr><tr><td>6 · Target</td><td>retest of the high of day; must be ≥ 2× the risk</td><td>take profit at 1 : 1, 1 : 2, 1 : 3</td></tr></tbody></table></div>\n<h2>3. Draw the lines, then size it</h2>\n<svg viewBox=\"0 0 640 298\" role=\"img\" aria-label=\"Zoomed in: the three lines (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Zoomed in: the three lines</text><text x=\"14\" y=\"295\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"210.8\" y2=\"210.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"213.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"170.4\" y2=\"170.4\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"173.4\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"129.9\" y2=\"129.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"132.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"10\" x2=\"582\" y1=\"89.5\" y2=\"89.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"92.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.80</text><line x1=\"10\" x2=\"582\" y1=\"49.1\" y2=\"49.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"52.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"41.8\" x2=\"41.8\" y1=\"160.3\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"21.4\" y=\"168.4\" width=\"40.7\" height=\"44.5\" style=\"fill:var(--up)\"/><rect x=\"21.4\" y=\"238.0\" width=\"40.7\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"105.3\" x2=\"105.3\" y1=\"125.9\" y2=\"172.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"85.0\" y=\"136.0\" width=\"40.7\" height=\"32.4\" style=\"fill:var(--up)\"/><rect x=\"85.0\" y=\"245.8\" width=\"40.7\" height=\"36.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"168.9\" x2=\"168.9\" y1=\"91.5\" y2=\"140.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"148.6\" y=\"115.8\" width=\"40.7\" height=\"20.2\" style=\"fill:var(--up)\"/><rect x=\"148.6\" y=\"253.5\" width=\"40.7\" height=\"28.5\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"232.4\" x2=\"232.4\" y1=\"111.7\" y2=\"132.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"212.1\" y=\"115.8\" width=\"40.7\" height=\"12.1\" style=\"fill:var(--down)\"/><rect x=\"212.1\" y=\"272.7\" width=\"40.7\" height=\"9.3\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"296.0\" x2=\"296.0\" y1=\"125.9\" y2=\"144.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"275.7\" y=\"127.9\" width=\"40.7\" height=\"10.1\" style=\"fill:var(--down)\"/><rect x=\"275.7\" y=\"274.8\" width=\"40.7\" height=\"7.2\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"359.6\" x2=\"359.6\" y1=\"132.0\" y2=\"142.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"339.2\" y=\"136.0\" width=\"40.7\" height=\"2.0\" style=\"fill:var(--up)\"/><rect x=\"339.2\" y=\"276.3\" width=\"40.7\" height=\"5.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"423.1\" x2=\"423.1\" y1=\"105.7\" y2=\"138.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"402.8\" y=\"111.7\" width=\"40.7\" height=\"24.3\" style=\"fill:var(--up)\"/><rect x=\"402.8\" y=\"256.1\" width=\"40.7\" height=\"25.9\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"486.7\" x2=\"486.7\" y1=\"75.3\" y2=\"115.8\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"466.3\" y=\"83.4\" width=\"40.7\" height=\"28.3\" style=\"fill:var(--up)\"/><rect x=\"466.3\" y=\"249.9\" width=\"40.7\" height=\"32.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"550.2\" x2=\"550.2\" y1=\"53.1\" y2=\"89.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"529.9\" y=\"63.2\" width=\"40.7\" height=\"20.2\" style=\"fill:var(--up)\"/><rect x=\"529.9\" y=\"258.7\" width=\"40.7\" height=\"23.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"41.8,181.8 105.3,165.1 168.9,152.2 232.4,150.0 296.0,149.1 359.6,148.6 423.1,143.6 486.7,134.8 550.2,127.5\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"555.2\" y=\"123.5\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><polyline points=\"41.8,168.4 105.3,161.9 168.9,152.7 232.4,147.7 296.0,145.8 359.6,143.8 423.1,137.4 486.7,126.6 550.2,113.9\" style=\"fill:none;stroke:#f5a524;stroke-width:1.6\"/><text x=\"555.2\" y=\"109.9\" style=\"fill:#f5a524;font:700 8px ui-monospace,monospace\">9EMA</text><line x1=\"10\" x2=\"582\" y1=\"146.1\" y2=\"146.1\" style=\"stroke:var(--down);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"12\" y=\"138.1\" width=\"62\" height=\"15\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"16\" y=\"149.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">STOP 4.52</text><line x1=\"10\" x2=\"582\" y1=\"129.9\" y2=\"129.9\" style=\"stroke:#f5a524;stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"12\" y=\"121.9\" width=\"56\" height=\"15\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"16\" y=\"132.9\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">BUY 4.60</text><line x1=\"10\" x2=\"582\" y1=\"97.6\" y2=\"97.6\" style=\"stroke:var(--up);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"12\" y=\"89.6\" width=\"68\" height=\"15\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"16\" y=\"100.6\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">2:1 = 4.76</text><circle cx=\"168.9\" cy=\"83.5\" r=\"3.5\" style=\"fill:var(--acc)\"/><rect x=\"140.9\" y=\"65.5\" width=\"56\" height=\"14\" rx=\"3\" style=\"fill:var(--acc)\"/><text x=\"144.9\" y=\"75.5\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">HOD 4.79</text></svg>\n<p><strong>Example (I):</strong> the last pullback candle's high is $4.59 → buy <strong>$4.60</strong>. Pullback low $4.53 → stop <strong>$4.52</strong>. Risk = 8¢. 2 : 1 = 8¢ × 2 = 16¢ → <strong>$4.76</strong>. High of day $4.79 is beyond it, so the target passes.</p>\n<div class=\"tw\"><table><thead><tr><th>Limit (take the smallest)</th><th>Math</th><th>Shares</th></tr></thead><tbody><tr><td>A · risk limit</td><td>$25 ÷ (8¢ stop + 5¢ hotkey slippage) = $25 ÷ $0.13</td><td>192</td></tr><tr><td>B · cash limit</td><td>$600 ÷ $4.60</td><td>130</td></tr><tr><td><strong>C · your Shift+1 hotkey</strong></td><td>set to 100</td><td><strong>100 ← use this</strong></td></tr></tbody></table></div>\n<div class=\"tw\"><table><thead><tr><th>Outcome at 100 shares</th><th>Price</th><th>$</th></tr></thead><tbody><tr><td>Stopped</td><td>$4.52</td><td>−$8 (about −$13 with 5¢ slippage)</td></tr><tr><td>2 : 1 reached (sell half with Shift+D)</td><td>$4.76</td><td>+$16 on the full position</td></tr><tr><td>High of day retest</td><td>$4.79</td><td>+$19 on the full position</td></tr></tbody></table></div>\n<blockquote><p>On a small account the <strong>cash limit often bites before the risk limit</strong>. At $4.60, $600 buys 130 shares at most, so your real risk is usually well under $25. That's fine: it's the price of starting small.</p></blockquote>\n<h2>4. Don't chase (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=5475s\">1:31:15</a>)</h2>\n<svg viewBox=\"0 0 640 298\" role=\"img\" aria-label=\"BAD: 13 greens in a row, no pullback → no nearby stop (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">BAD: 13 greens in a row, no pullback → no nearby stop</text><text x=\"14\" y=\"295\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"213.9\" y2=\"213.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"216.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"175.9\" y2=\"175.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"178.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.25</text><line x1=\"10\" x2=\"582\" y1=\"138.0\" y2=\"138.0\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"141.0\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.50</text><line x1=\"10\" x2=\"582\" y1=\"100.1\" y2=\"100.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"103.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.75</text><line x1=\"10\" x2=\"582\" y1=\"62.2\" y2=\"62.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"65.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"26.8\" x2=\"26.8\" y1=\"209.3\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"16.1\" y=\"212.3\" width=\"21.5\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"16.1\" y=\"277.5\" width=\"21.5\" height=\"4.5\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"60.5\" x2=\"60.5\" y1=\"209.3\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"49.7\" y=\"212.3\" width=\"21.5\" height=\"1.5\" style=\"fill:var(--down)\"/><rect x=\"49.7\" y=\"277.5\" width=\"21.5\" height=\"4.5\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"94.1\" x2=\"94.1\" y1=\"210.8\" y2=\"215.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"83.4\" y=\"213.9\" width=\"21.5\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"83.4\" y=\"277.5\" width=\"21.5\" height=\"4.5\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"127.8\" x2=\"127.8\" y1=\"210.8\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"117.0\" y=\"212.3\" width=\"21.5\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"117.0\" y=\"277.5\" width=\"21.5\" height=\"4.5\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"161.4\" x2=\"161.4\" y1=\"198.7\" y2=\"213.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"150.6\" y=\"201.7\" width=\"21.5\" height=\"10.6\" style=\"fill:var(--up)\"/><rect x=\"150.6\" y=\"265.1\" width=\"21.5\" height=\"16.9\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"195.1\" x2=\"195.1\" y1=\"186.6\" y2=\"203.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"184.3\" y=\"189.6\" width=\"21.5\" height=\"12.1\" style=\"fill:var(--up)\"/><rect x=\"184.3\" y=\"262.8\" width=\"21.5\" height=\"19.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"228.7\" x2=\"228.7\" y1=\"172.9\" y2=\"191.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"217.9\" y=\"175.9\" width=\"21.5\" height=\"13.6\" style=\"fill:var(--up)\"/><rect x=\"217.9\" y=\"260.6\" width=\"21.5\" height=\"21.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"262.4\" x2=\"262.4\" y1=\"162.3\" y2=\"177.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"251.6\" y=\"165.3\" width=\"21.5\" height=\"10.6\" style=\"fill:var(--up)\"/><rect x=\"251.6\" y=\"258.3\" width=\"21.5\" height=\"23.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"296.0\" x2=\"296.0\" y1=\"150.2\" y2=\"166.8\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"285.2\" y=\"153.2\" width=\"21.5\" height=\"12.1\" style=\"fill:var(--up)\"/><rect x=\"285.2\" y=\"256.1\" width=\"21.5\" height=\"25.9\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"329.6\" x2=\"329.6\" y1=\"136.5\" y2=\"154.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"318.9\" y=\"139.5\" width=\"21.5\" height=\"13.6\" style=\"fill:var(--up)\"/><rect x=\"318.9\" y=\"253.8\" width=\"21.5\" height=\"28.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"363.3\" x2=\"363.3\" y1=\"125.9\" y2=\"141.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"352.5\" y=\"128.9\" width=\"21.5\" height=\"10.6\" style=\"fill:var(--up)\"/><rect x=\"352.5\" y=\"251.5\" width=\"21.5\" height=\"30.5\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"396.9\" x2=\"396.9\" y1=\"113.8\" y2=\"130.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"386.2\" y=\"116.8\" width=\"21.5\" height=\"12.1\" style=\"fill:var(--up)\"/><rect x=\"386.2\" y=\"249.3\" width=\"21.5\" height=\"32.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"430.6\" x2=\"430.6\" y1=\"100.1\" y2=\"118.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"419.8\" y=\"103.2\" width=\"21.5\" height=\"13.6\" style=\"fill:var(--up)\"/><rect x=\"419.8\" y=\"247.0\" width=\"21.5\" height=\"35.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"464.2\" x2=\"464.2\" y1=\"89.5\" y2=\"104.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"453.5\" y=\"92.5\" width=\"21.5\" height=\"10.6\" style=\"fill:var(--up)\"/><rect x=\"453.5\" y=\"244.8\" width=\"21.5\" height=\"37.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"497.9\" x2=\"497.9\" y1=\"77.4\" y2=\"94.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"487.1\" y=\"80.4\" width=\"21.5\" height=\"12.1\" style=\"fill:var(--up)\"/><rect x=\"487.1\" y=\"242.5\" width=\"21.5\" height=\"39.5\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"531.5\" x2=\"531.5\" y1=\"63.7\" y2=\"81.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"520.8\" y=\"66.8\" width=\"21.5\" height=\"13.6\" style=\"fill:var(--up)\"/><rect x=\"520.8\" y=\"240.3\" width=\"21.5\" height=\"41.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"565.2\" x2=\"565.2\" y1=\"53.1\" y2=\"68.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"554.4\" y=\"56.1\" width=\"21.5\" height=\"10.6\" style=\"fill:var(--up)\"/><rect x=\"554.4\" y=\"238.0\" width=\"21.5\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><line x1=\"10\" x2=\"582\" y1=\"213.9\" y2=\"213.9\" style=\"stroke:var(--down);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"12\" y=\"205.9\" width=\"122\" height=\"15\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"16\" y=\"216.9\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">STOP WOULD BE ~4.00</text><circle cx=\"565.2\" cy=\"45.1\" r=\"3.5\" style=\"fill:#f5a524\"/><rect x=\"538.0\" y=\"27.1\" width=\"44\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"542.0\" y=\"37.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">CHASE?</text><rect x=\"578\" y=\"6\" width=\"54\" height=\"22\" rx=\"5\" style=\"fill:#f5a524\"/><text x=\"605.0\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">WAIT</text></svg>\n<p>(S) Thirteen green candles in a row feel like you're missing it. But there's no pullback, so the logical stop is way back where it started: ~$1 of risk for maybe 20¢ of reward. Ross: don't buy the extension; <strong>another train will come</strong>. On wide-range stocks he sometimes accepts a bit less than 2 : 1 (his $3.40 → $4.95 example); as a beginner, don't.</p>\n<h2>5. Only the 1st and 2nd pullback (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=5760s\">1:36:00</a>)</h2>\n<svg viewBox=\"0 0 640 358\" role=\"img\" aria-label=\"1st and 2nd pullback OK, 3rd = skip (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">1st and 2nd pullback OK, 3rd = skip</text><text x=\"14\" y=\"355\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"214.3\" y2=\"214.3\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"217.3\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"163.2\" y2=\"163.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"166.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"112.0\" y2=\"112.0\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"115.0\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"60.8\" y2=\"60.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"63.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"30.4\" x2=\"30.4\" y1=\"173.4\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"17.4\" y=\"178.5\" width=\"26.1\" height=\"35.8\" style=\"fill:var(--up)\"/><rect x=\"17.4\" y=\"245.3\" width=\"26.1\" height=\"36.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"71.3\" x2=\"71.3\" y1=\"129.9\" y2=\"183.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"58.2\" y=\"137.6\" width=\"26.1\" height=\"40.9\" style=\"fill:var(--up)\"/><rect x=\"58.2\" y=\"238.0\" width=\"26.1\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"112.1\" x2=\"112.1\" y1=\"132.4\" y2=\"155.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"99.1\" y=\"137.6\" width=\"26.1\" height=\"12.8\" style=\"fill:var(--down)\"/><rect x=\"99.1\" y=\"271.0\" width=\"26.1\" height=\"11.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"153.0\" x2=\"153.0\" y1=\"145.2\" y2=\"163.2\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"139.9\" y=\"150.4\" width=\"26.1\" height=\"7.7\" style=\"fill:var(--down)\"/><rect x=\"139.9\" y=\"273.2\" width=\"26.1\" height=\"8.8\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"193.9\" x2=\"193.9\" y1=\"122.2\" y2=\"160.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"180.8\" y=\"127.3\" width=\"26.1\" height=\"30.7\" style=\"fill:var(--up)\"/><rect x=\"180.8\" y=\"245.3\" width=\"26.1\" height=\"36.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"234.7\" x2=\"234.7\" y1=\"83.8\" y2=\"132.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"221.6\" y=\"91.5\" width=\"26.1\" height=\"35.8\" style=\"fill:var(--up)\"/><rect x=\"221.6\" y=\"241.7\" width=\"26.1\" height=\"40.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"275.6\" x2=\"275.6\" y1=\"86.4\" y2=\"109.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"262.5\" y=\"91.5\" width=\"26.1\" height=\"12.8\" style=\"fill:var(--down)\"/><rect x=\"262.5\" y=\"268.8\" width=\"26.1\" height=\"13.2\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"316.4\" x2=\"316.4\" y1=\"99.2\" y2=\"119.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"303.4\" y=\"104.3\" width=\"26.1\" height=\"10.2\" style=\"fill:var(--down)\"/><rect x=\"303.4\" y=\"271.7\" width=\"26.1\" height=\"10.3\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"357.3\" x2=\"357.3\" y1=\"81.3\" y2=\"117.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"344.2\" y=\"86.4\" width=\"26.1\" height=\"28.2\" style=\"fill:var(--up)\"/><rect x=\"344.2\" y=\"249.0\" width=\"26.1\" height=\"33.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"398.1\" x2=\"398.1\" y1=\"53.1\" y2=\"91.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"385.1\" y=\"60.8\" width=\"26.1\" height=\"25.6\" style=\"fill:var(--up)\"/><rect x=\"385.1\" y=\"252.7\" width=\"26.1\" height=\"29.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"439.0\" x2=\"439.0\" y1=\"55.7\" y2=\"88.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"425.9\" y=\"60.8\" width=\"26.1\" height=\"20.5\" style=\"fill:var(--down)\"/><rect x=\"425.9\" y=\"260.0\" width=\"26.1\" height=\"22.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"479.9\" x2=\"479.9\" y1=\"76.1\" y2=\"104.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"466.8\" y=\"81.3\" width=\"26.1\" height=\"15.4\" style=\"fill:var(--down)\"/><rect x=\"466.8\" y=\"262.9\" width=\"26.1\" height=\"19.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"520.7\" x2=\"520.7\" y1=\"73.6\" y2=\"101.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"507.6\" y=\"81.3\" width=\"26.1\" height=\"15.4\" style=\"fill:var(--up)\"/><rect x=\"507.6\" y=\"265.9\" width=\"26.1\" height=\"16.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"561.6\" x2=\"561.6\" y1=\"73.6\" y2=\"101.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"548.5\" y=\"81.3\" width=\"26.1\" height=\"12.8\" style=\"fill:var(--down)\"/><rect x=\"548.5\" y=\"260.0\" width=\"26.1\" height=\"22.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><line x1=\"10\" x2=\"582\" y1=\"316.0\" y2=\"316.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"588\" y=\"300\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"21.4\" y=\"316.0\" width=\"18.0\" height=\"0.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"62.3\" y=\"313.6\" width=\"18.0\" height=\"2.4\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"103.2\" y=\"313.0\" width=\"18.0\" height=\"3.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"144.0\" y=\"313.2\" width=\"18.0\" height=\"2.8\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"184.9\" y=\"311.8\" width=\"18.0\" height=\"4.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"225.7\" y=\"309.0\" width=\"18.0\" height=\"7.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"266.6\" y=\"308.4\" width=\"18.0\" height=\"7.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"307.4\" y=\"309.1\" width=\"18.0\" height=\"6.9\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"348.3\" y=\"308.4\" width=\"18.0\" height=\"7.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"389.2\" y=\"306.9\" width=\"18.0\" height=\"9.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"430.0\" y=\"307.8\" width=\"18.0\" height=\"8.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"470.9\" y=\"309.8\" width=\"18.0\" height=\"6.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"511.7\" y=\"310.6\" width=\"18.0\" height=\"5.4\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"552.6\" y=\"312.3\" width=\"18.0\" height=\"3.7\" style=\"fill:var(--up);fill-opacity:.45\"/><polyline points=\"30.4,316.0 71.3,313.0 112.1,311.7 153.0,311.2 193.9,308.7 234.7,304.2 275.6,301.7 316.4,300.7 357.3,298.0 398.1,294.3 439.0,293.1 479.9,293.5 520.7,293.0 561.6,293.8\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"30.4,316.0 71.3,315.4 112.1,314.7 153.0,314.0 193.9,312.9 234.7,311.2 275.6,309.3 316.4,307.6 357.3,305.6 398.1,303.4 439.0,301.3 479.9,299.8 520.7,298.4 561.6,297.5\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><circle cx=\"153.0\" cy=\"171.2\" r=\"3.5\" style=\"fill:var(--up)\"/><rect x=\"140.0\" y=\"175.2\" width=\"26\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"144.0\" y=\"185.2\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">1ST</text><circle cx=\"316.4\" cy=\"127.6\" r=\"3.5\" style=\"fill:var(--up)\"/><rect x=\"303.4\" y=\"131.6\" width=\"26\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"307.4\" y=\"141.6\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">2ND</text><circle cx=\"479.9\" cy=\"112.3\" r=\"3.5\" style=\"fill:var(--down)\"/><rect x=\"448.9\" y=\"116.3\" width=\"62\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"452.9\" y=\"126.3\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">3RD: SKIP</text></svg>\n<p>(S) By the 3rd and 4th pullback the move is older, more holders want out, and it fails more often. His analogy (from Annie Duke's <em>Thinking in Bets</em>): a pro poker player only plays the strong starting hands.</p>\n<h2>6. Other patterns, same idea (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=5273s\">1:27:53</a>)</h2>\n<svg viewBox=\"0 0 640 298\" role=\"img\" aria-label=\"Flat-top breakout: buy the first candle over the flat top (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Flat-top breakout: buy the first candle over the flat top</text><text x=\"14\" y=\"295\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"214.5\" y2=\"214.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"217.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"166.3\" y2=\"166.3\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"169.3\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"118.1\" y2=\"118.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"121.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"70.0\" y2=\"70.0\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"73.0\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"41.8\" x2=\"41.8\" y1=\"171.1\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"21.4\" y=\"175.9\" width=\"40.7\" height=\"38.5\" style=\"fill:var(--up)\"/><rect x=\"21.4\" y=\"248.2\" width=\"40.7\" height=\"33.8\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"105.3\" x2=\"105.3\" y1=\"125.4\" y2=\"180.8\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"85.0\" y=\"132.6\" width=\"40.7\" height=\"43.4\" style=\"fill:var(--up)\"/><rect x=\"85.0\" y=\"241.4\" width=\"40.7\" height=\"40.6\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"168.9\" x2=\"168.9\" y1=\"103.7\" y2=\"137.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"148.6\" y=\"118.1\" width=\"40.7\" height=\"14.5\" style=\"fill:var(--up)\"/><rect x=\"148.6\" y=\"254.9\" width=\"40.7\" height=\"27.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"232.4\" x2=\"232.4\" y1=\"103.7\" y2=\"137.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"212.1\" y=\"118.1\" width=\"40.7\" height=\"14.5\" style=\"fill:var(--down)\"/><rect x=\"212.1\" y=\"265.1\" width=\"40.7\" height=\"16.9\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"296.0\" x2=\"296.0\" y1=\"108.5\" y2=\"137.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"275.7\" y=\"120.5\" width=\"40.7\" height=\"12.0\" style=\"fill:var(--up)\"/><rect x=\"275.7\" y=\"267.1\" width=\"40.7\" height=\"14.9\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"359.6\" x2=\"359.6\" y1=\"106.1\" y2=\"139.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"339.2\" y=\"120.5\" width=\"40.7\" height=\"12.0\" style=\"fill:var(--down)\"/><rect x=\"339.2\" y=\"268.5\" width=\"40.7\" height=\"13.5\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"423.1\" x2=\"423.1\" y1=\"108.5\" y2=\"137.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"402.8\" y=\"120.5\" width=\"40.7\" height=\"12.0\" style=\"fill:var(--up)\"/><rect x=\"402.8\" y=\"267.1\" width=\"40.7\" height=\"14.9\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"486.7\" x2=\"486.7\" y1=\"77.2\" y2=\"123.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"466.3\" y=\"86.8\" width=\"40.7\" height=\"33.7\" style=\"fill:var(--up)\"/><rect x=\"466.3\" y=\"238.0\" width=\"40.7\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"550.2\" x2=\"550.2\" y1=\"53.1\" y2=\"91.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"529.9\" y=\"62.7\" width=\"40.7\" height=\"24.1\" style=\"fill:var(--up)\"/><rect x=\"529.9\" y=\"248.2\" width=\"40.7\" height=\"33.8\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><line x1=\"10\" x2=\"582\" y1=\"103.7\" y2=\"103.7\" style=\"stroke:#f5a524;stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"12\" y=\"95.7\" width=\"86\" height=\"15\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"16\" y=\"106.7\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">FLAT TOP 4.46</text><circle cx=\"486.7\" cy=\"69.2\" r=\"3.5\" style=\"fill:var(--up)\"/><rect x=\"467.7\" y=\"51.2\" width=\"38\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"471.7\" y=\"61.2\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">BREAK</text><rect x=\"533\" y=\"6\" width=\"99\" height=\"22\" rx=\"5\" style=\"fill:var(--up)\"/><text x=\"582.5\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">BUY BREAK</text></svg>\n<ul><li><strong>Flat-top breakout:</strong> several candles stall at the same high; buy the first candle that breaks it.</li><li><strong>After a selloff:</strong> buy the first candle to make a new high.</li><li><strong>Moving-average pullback:</strong> the 1st or 2nd 5-minute pullback to a moving average.</li><li><strong>ABCD:</strong> high, pullback, lower high, higher low; buy the break of the lower high (L16).</li></ul>\n<h2>7. Cap the losers, not the winners (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=5585s\">1:33:05</a>)</h2>\n<p>(S) \"I cap my losers, not my winners.\" The stop is fixed before you buy; the upside isn't (his example ran from $4 to $10). Sell part at 2 : 1, keep a piece until an exit signal says the move is over.</p>\n<h2>8. The six exit signals (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=5647s\">1:34:07</a>, #6 added at <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=9077s\">2:31:17</a>)</h2>\n<svg viewBox=\"0 0 640 358\" role=\"img\" aria-label=\"The exit signals stack up as the run ends (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">The exit signals stack up as the run ends</text><text x=\"14\" y=\"355\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"199.6\" y2=\"199.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"202.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"160.2\" y2=\"160.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"163.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.25</text><line x1=\"10\" x2=\"582\" y1=\"120.8\" y2=\"120.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"123.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.50</text><line x1=\"10\" x2=\"582\" y1=\"81.5\" y2=\"81.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"84.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.75</text><line x1=\"10\" x2=\"582\" y1=\"42.1\" y2=\"42.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"45.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"25.9\" x2=\"25.9\" y1=\"194.8\" y2=\"202.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"15.7\" y=\"198.0\" width=\"20.3\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"15.7\" y=\"278.8\" width=\"20.3\" height=\"3.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"57.7\" x2=\"57.7\" y1=\"194.8\" y2=\"202.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"47.5\" y=\"198.0\" width=\"20.3\" height=\"1.6\" style=\"fill:var(--down)\"/><rect x=\"47.5\" y=\"278.8\" width=\"20.3\" height=\"3.2\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"89.4\" x2=\"89.4\" y1=\"196.4\" y2=\"201.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"79.3\" y=\"199.6\" width=\"20.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"79.3\" y=\"278.8\" width=\"20.3\" height=\"3.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"121.2\" x2=\"121.2\" y1=\"196.4\" y2=\"202.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"111.1\" y=\"198.0\" width=\"20.3\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"111.1\" y=\"278.8\" width=\"20.3\" height=\"3.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"153.0\" x2=\"153.0\" y1=\"194.8\" y2=\"201.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"142.8\" y=\"198.0\" width=\"20.3\" height=\"1.6\" style=\"fill:var(--down)\"/><rect x=\"142.8\" y=\"278.8\" width=\"20.3\" height=\"3.2\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"184.8\" x2=\"184.8\" y1=\"194.8\" y2=\"202.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"174.6\" y=\"198.0\" width=\"20.3\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"174.6\" y=\"278.8\" width=\"20.3\" height=\"3.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"216.6\" x2=\"216.6\" y1=\"168.1\" y2=\"199.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"206.4\" y=\"172.8\" width=\"20.3\" height=\"25.2\" style=\"fill:var(--up)\"/><rect x=\"206.4\" y=\"262.0\" width=\"20.3\" height=\"20.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"248.3\" x2=\"248.3\" y1=\"135.0\" y2=\"175.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"238.2\" y=\"141.3\" width=\"20.3\" height=\"31.5\" style=\"fill:var(--up)\"/><rect x=\"238.2\" y=\"254.0\" width=\"20.3\" height=\"28.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"280.1\" x2=\"280.1\" y1=\"105.1\" y2=\"144.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"269.9\" y=\"113.0\" width=\"20.3\" height=\"28.3\" style=\"fill:var(--up)\"/><rect x=\"269.9\" y=\"252.0\" width=\"20.3\" height=\"30.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"311.9\" x2=\"311.9\" y1=\"84.6\" y2=\"116.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"301.7\" y=\"94.1\" width=\"20.3\" height=\"18.9\" style=\"fill:var(--up)\"/><rect x=\"301.7\" y=\"256.0\" width=\"20.3\" height=\"26.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"343.7\" x2=\"343.7\" y1=\"53.1\" y2=\"97.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"333.5\" y=\"87.8\" width=\"20.3\" height=\"6.3\" style=\"fill:var(--up)\"/><rect x=\"333.5\" y=\"254.0\" width=\"20.3\" height=\"28.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"375.4\" x2=\"375.4\" y1=\"84.6\" y2=\"127.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"365.3\" y=\"87.8\" width=\"20.3\" height=\"34.6\" style=\"fill:var(--down)\"/><rect x=\"365.3\" y=\"238.0\" width=\"20.3\" height=\"44.0\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"407.2\" x2=\"407.2\" y1=\"114.5\" y2=\"135.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"397.1\" y=\"122.4\" width=\"20.3\" height=\"7.9\" style=\"fill:var(--down)\"/><rect x=\"397.1\" y=\"262.0\" width=\"20.3\" height=\"20.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"439.0\" x2=\"439.0\" y1=\"125.6\" y2=\"153.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"428.8\" y=\"130.3\" width=\"20.3\" height=\"18.9\" style=\"fill:var(--down)\"/><rect x=\"428.8\" y=\"258.0\" width=\"20.3\" height=\"24.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"470.8\" x2=\"470.8\" y1=\"144.4\" y2=\"171.2\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"460.6\" y=\"149.2\" width=\"20.3\" height=\"15.7\" style=\"fill:var(--down)\"/><rect x=\"460.6\" y=\"260.0\" width=\"20.3\" height=\"22.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"502.6\" x2=\"502.6\" y1=\"160.2\" y2=\"193.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"492.4\" y=\"164.9\" width=\"20.3\" height=\"22.0\" style=\"fill:var(--down)\"/><rect x=\"492.4\" y=\"258.0\" width=\"20.3\" height=\"24.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"534.3\" x2=\"534.3\" y1=\"182.2\" y2=\"207.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"524.2\" y=\"187.0\" width=\"20.3\" height=\"15.7\" style=\"fill:var(--down)\"/><rect x=\"524.2\" y=\"264.0\" width=\"20.3\" height=\"18.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"566.1\" x2=\"566.1\" y1=\"198.0\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"555.9\" y=\"202.7\" width=\"20.3\" height=\"9.4\" style=\"fill:var(--down)\"/><rect x=\"555.9\" y=\"268.0\" width=\"20.3\" height=\"14.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"25.9,198.5 57.7,198.8 89.4,198.9 121.2,198.9 153.0,198.8 184.8,198.8 216.6,189.3 248.3,173.2 280.1,157.1 311.9,144.6 343.7,132.6 375.4,127.8 407.2,127.7 439.0,129.2 470.8,131.8 502.6,135.9 534.3,139.5 566.1,142.6\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"571.1\" y=\"138.6\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><polyline points=\"25.9,198.0 57.7,198.3 89.4,198.6 121.2,198.5 153.0,198.7 184.8,198.5 216.6,193.4 248.3,183.0 280.1,169.0 311.9,154.0 343.7,140.7 375.4,137.1 407.2,135.7 439.0,138.4 470.8,143.7 502.6,152.4 534.3,162.4 566.1,172.4\" style=\"fill:none;stroke:#f5a524;stroke-width:1.6\"/><text x=\"571.1\" y=\"168.4\" style=\"fill:#f5a524;font:700 8px ui-monospace,monospace\">9EMA</text><line x1=\"10\" x2=\"582\" y1=\"316.0\" y2=\"316.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"588\" y=\"300\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"18.9\" y=\"316.0\" width=\"14.0\" height=\"0.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"50.7\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"82.5\" y=\"316.0\" width=\"14.0\" height=\"0.2\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"114.2\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"146.0\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"177.8\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"209.6\" y=\"314.4\" width=\"14.0\" height=\"1.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"241.3\" y=\"311.3\" width=\"14.0\" height=\"4.7\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"273.1\" y=\"307.8\" width=\"14.0\" height=\"8.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"304.9\" y=\"304.8\" width=\"14.0\" height=\"11.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"336.7\" y=\"303.2\" width=\"14.0\" height=\"12.8\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"368.5\" y=\"305.2\" width=\"14.0\" height=\"10.8\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"400.2\" y=\"307.6\" width=\"14.0\" height=\"8.4\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"432.0\" y=\"311.0\" width=\"14.0\" height=\"5.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"463.8\" y=\"314.5\" width=\"14.0\" height=\"1.5\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"495.6\" y=\"316.0\" width=\"14.0\" height=\"2.4\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"527.3\" y=\"316.0\" width=\"14.0\" height=\"5.9\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"559.1\" y=\"316.0\" width=\"14.0\" height=\"8.5\" style=\"fill:var(--down);fill-opacity:.45\"/><polyline points=\"25.9,316.0 57.7,316.1 89.4,316.2 121.2,316.2 153.0,316.3 184.8,316.2 216.6,314.1 248.3,309.9 280.1,304.3 311.9,298.5 343.7,293.7 375.4,293.0 407.2,293.4 439.0,295.5 470.8,298.6 502.6,303.1 534.3,308.0 566.1,312.8\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"25.9,316.0 57.7,316.0 89.4,316.1 121.2,316.1 153.0,316.1 184.8,316.1 216.6,315.7 248.3,314.6 280.1,312.5 311.9,309.7 343.7,306.5 375.4,303.8 407.2,301.7 439.0,300.5 470.8,300.1 502.6,300.7 534.3,302.2 566.1,304.3\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><circle cx=\"343.7\" cy=\"45.1\" r=\"3.5\" style=\"fill:#f5a524\"/><rect x=\"309.7\" y=\"27.1\" width=\"68\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"313.7\" y=\"37.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">3 TOP TAIL</text><circle cx=\"375.4\" cy=\"135.1\" r=\"3.5\" style=\"fill:var(--down)\"/><rect x=\"329.4\" y=\"139.1\" width=\"92\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"333.4\" y=\"149.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">1 HIGH-VOL RED</text><circle cx=\"439.0\" cy=\"161.9\" r=\"3.5\" style=\"fill:var(--down)\"/><rect x=\"396.0\" y=\"165.9\" width=\"86\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"400.0\" y=\"175.9\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">4+5 VWAP/9EMA</text><circle cx=\"502.6\" cy=\"201.3\" r=\"3.5\" style=\"fill:var(--down)\"/><rect x=\"474.6\" y=\"205.3\" width=\"56\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"478.6\" y=\"215.3\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">2 MACD X</text><rect x=\"578\" y=\"6\" width=\"54\" height=\"22\" rx=\"5\" style=\"fill:var(--down)\"/><text x=\"605.0\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">SELL</text></svg>\n<div class=\"tw\"><table><thead><tr><th>#</th><th>Signal</th><th>What it looks like</th></tr></thead><tbody><tr><td>1</td><td>High-volume red candle</td><td>a red candle with one of the biggest volume bars of the move</td></tr><tr><td>2</td><td>MACD crossover</td><td>MACD line crosses below its signal on the 1-minute</td></tr><tr><td>3</td><td>Topping tail / doji</td><td>long upper wick at the top</td></tr><tr><td>4</td><td>Break of VWAP</td><td>1-minute close below VWAP</td></tr><tr><td>5</td><td>Break of the 9 EMA</td><td>1-minute close below the 9 EMA</td></tr><tr><td>6</td><td>Level 2 / tape</td><td>a big seller appears on the ask, or a burst of red prints on Time &amp; Sales</td></tr></tbody></table></div>\n<p><strong>Your exit plan (I, with your L21 hotkeys):</strong> stop hit → <strong>Shift+Z</strong> (all). 2 : 1 hit → <strong>Shift+D</strong> (half), stop to break-even on the rest. First exit signal → <strong>Shift+Z</strong> the rest. An exit signal before your target → get out anyway; the signal beats the plan. Cancel any resting stop before Shift+Z.</p>\n<h2>9. Practice</h2>\n<ol><li>On today's #1 gainer, find one micro pullback.</li><li>Draw buy (1¢ over the last pullback candle), stop (1¢ under the low) and the 2 : 1 line.</li><li>Do the three-limit share math and write the $ risk and $ reward.</li><li>Scroll forward: which exit signal fired first, and where would Shift+D and Shift+Z have filled?</li></ol>\n<p><em>Your numbers on this page:</em> your $600 cash account · $25 max risk per trade · −$75 day stop · 8:30-10:00 AM CT window · Shift+1 = buy 100 at Ask + 5¢ · Shift+D = sell 50% at Bid − 5¢ · Shift+Z = sell 100% at Bid − 5¢.</p>\n",
   "keyHtml": "<h1>Lesson L26 · Quiz and practice answer key</h1><ul>\n<li>Q1 <strong>B</strong>: $4.60 + 2 × 8¢ = $4.76.</li><li>Q2 <strong>B</strong>: wait for a pullback.</li><li>Q3 <strong>A</strong>: 1st and 2nd.</li><li>Q4 <strong>C</strong>: a new high of day is the goal, not an exit.</li><li>Q5 <strong>A</strong>.</li>\n<li>Q6 <strong>B</strong>: 130 shares ($600 ÷ $4.60).</li><li>Q7 <strong>C</strong>: get out; the signal beats the plan.</li><li>Q8 <strong>A</strong>: 1¢ under the pullback low.</li></ul>"
  },
  {
   "n": 27,
   "status": "ready",
   "title": "Ultimate Guide, Part 5: Orders, Hours, Halts, Level 2 & Max Loss",
   "short": "Ultimate Guide 5: Orders, Halts, Level 2 & Max Loss",
   "unitCode": "U5",
   "unit": "The Ultimate Day Trading Guide",
   "duration": "7:04",
   "video": "videos/lesson27.mp4",
   "poster": "assets/img/lesson27_poster.jpg",
   "thumb": "assets/img/lesson27_thumb.jpg",
   "seconds": 424.4,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 26.8,
     "label": "PART 1",
     "title": "Order types"
    },
    {
     "t": 77.8,
     "label": "PART 2",
     "title": "The clock, in Central time"
    },
    {
     "t": 135.9,
     "label": "PART 3",
     "title": "Halts"
    },
    {
     "t": 203.8,
     "label": "PART 4",
     "title": "Level 2 and the tape"
    },
    {
     "t": 299.7,
     "label": "PART 5",
     "title": "Step 7 · Max loss and target"
    },
    {
     "t": 334.8,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "Ross's steps 6 and 7 in Central time: market vs limit vs stop orders and when each works, his mental-stop approach vs our Webull stop, the trading clock converted to CT (and why your window starts after his sweet spot), premarket rules and one correction, LULD bands with worked examples, his halt-reopen story and our beginner rule, Level 2 and the tape, his hotkeys vs yours, and risk in cents per share.",
   "learn": [
    "Choose the right order type for premarket vs regular hours and convert Ross's ET clock to CT.",
    "Compute LULD halt bands and explain a halt reopen auction.",
    "Read Level 2 and Time & Sales, map hotkeys, and state any trade's risk in cents and dollars."
   ],
   "takeaways": [
    "Market and stop orders work 8:30 AM-3:00 PM CT only; limit orders work premarket through after-hours. Ross uses limits only.",
    "Premarket you are the stop. After 8:30 a Webull stop protects you; cancel it before Shift+Z.",
    "Ross's sweet spot 7-10 AM ET = 6-9 AM CT; his plan 8-10 ET = 7-9 CT. Your 8:30-10 CT window starts after most of it.",
    "LULD: over $3 → 10%, $0.75-3 → 20%, under $0.75 → 15¢; 15 s at the band → 5-minute pause. No LULD premarket, but news halts can happen.",
    "Never buy a reopen print as a beginner; wait for the first pullback that holds.",
    "Level 2 shows all buyers and sellers; a thin ask moves fast; a huge ask wall vetoes the setup. Green print = at the ask.",
    "Risk = (entry − stop) × shares. $4.60 × 100 is a $460 position but only $8 of risk at a $4.52 stop."
   ],
   "extras": [
    {
     "heading": "Order-type cheat sheet (CT)",
     "text": "Pick by the clock.",
     "steps": [
      {
       "title": "3:00-8:30 AM",
       "detail": "Limit + extended hours only. You are the stop."
      },
      {
       "title": "8:30 AM-3:00 PM",
       "detail": "Limit for entries; a Webull stop after entry if you use one."
      },
      {
       "title": "3:00-7:00 PM",
       "detail": "After-hours: limit + extended hours only."
      }
     ]
    },
    {
     "heading": "Level 2 / tape go-no-go",
     "text": "Before you press Shift+1.",
     "steps": [
      {
       "title": "Spread",
       "detail": "Tight enough that 5¢ slippage isn't half your stop."
      },
      {
       "title": "Ask wall?",
       "detail": "A huge seller at or just above your trigger = no trade."
      },
      {
       "title": "Tape",
       "detail": "Green bursts / big buy prints as price nears the trigger = go."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "At 7:15 AM CT (premarket), which order can you use?",
     "opts": [
      "Market order",
      "Limit order with extended hours",
      "Stop order"
     ],
     "ans": 1,
     "why": "Premarket = limit orders only."
    },
    {
     "q": "A $4.60 reference price, Tier 2. The upper LULD band is about…",
     "opts": [
      "$4.83",
      "$5.06",
      "$5.52"
     ],
     "ans": 1,
     "why": "Over $3 → 10%: $4.60 × 1.10."
    },
    {
     "q": "Perfect pullback, but a 250,000-share seller sits on the ask. You…",
     "opts": [
      "Buy: it's a perfect setup",
      "Pass: that seller caps it",
      "Buy double"
     ],
     "ans": 1,
     "why": "Ross: that chart won't do what you think."
    },
    {
     "q": "$3.00 × 1,000 shares with a $2.75 stop. Your risk is…",
     "opts": [
      "$3,000",
      "$250",
      "$25"
     ],
     "ans": 1,
     "why": "25¢ × 1,000. The position is not the risk."
    },
    {
     "q": "Ross's sweet spot is 7-10 AM ET. In your time that's…",
     "opts": [
      "8-11 AM CT",
      "6-9 AM CT",
      "7-10 AM CT"
     ],
     "ans": 1,
     "why": "CT = ET − 1 hour."
    },
    {
     "q": "A green print on Time & Sales means the trade happened…",
     "opts": [
      "At the ask",
      "At the bid",
      "After hours"
     ],
     "ans": 0,
     "why": "A buyer paid the sellers' price."
    },
    {
     "q": "Premarket, who is your stop?",
     "opts": [
      "Webull's stop order",
      "The exchange",
      "You (Shift+Z at your price)"
     ],
     "ans": 2,
     "why": "Stops don't trigger before 8:30 CT."
    },
    {
     "q": "A stock reopens from a halt 40¢ higher. As a beginner you…",
     "opts": [
      "Buy the reopen print",
      "Wait for the first pullback that holds",
      "Short it"
     ],
     "ans": 1,
     "why": "Reopens can gap either way (L16)."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L27 (Unit U5): Orders, hours, halts, Level 2, hotkeys, max loss and target (Ross's steps 6-7)</h1><p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET (CT = ET − 1 hour). Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Source studied: Ross Cameron's public YouTube training <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s\">The Ultimate Day Trading Guide (Full Training Chapters 1-10)</a> (3:06:12), studied word by word from the captions and frame by frame from the video; timestamps below link to the moment in his video. <strong>Every chart on this page is an original Stock School illustration drawn from made-up candles</strong> (labeled ILLUSTRATION), not a copy of his slides or screens. Not affiliated with or endorsed by Ross Cameron or Warrior Trading.</p>\n<h2>1. Capability</h2>\n<p>You can pick the right order type for the time of day, convert Ross's Eastern clock to yours, compute a LULD halt band, explain a halt reopen, read Level 2 and Time &amp; Sales the way he does, map his hotkeys to yours, and state any trade's risk in cents per share and dollars.</p>\n<h2>2. Order types (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=6077s\">1:41:17</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>Order</th><th>Works (CT)</th><th>Notes</th></tr></thead><tbody><tr><td>Market</td><td>8:30 AM-3:00 PM only</td><td>any price; Ross never uses it</td></tr><tr><td><strong>Limit</strong></td><td>premarket through after-hours</td><td>your price or better; needs extended hours outside 8:30-3:00</td></tr><tr><td>Stop</td><td>8:30 AM-3:00 PM only</td><td>triggers on price, then sends an order</td></tr><tr><td>EXT / extended hours</td><td>3:00-8:30 AM and 3:00-7:00 PM CT</td><td>thinkorswim: EXT · Webull: DAY + extended hours on</td></tr><tr><td>DAY</td><td>regular session</td><td>expires at the close</td></tr></tbody></table></div>\n<p><strong>Example book (recreated):</strong> bid $8.91 × ask $9.03, a few hundred shares at each price above. A market buy fills at $9.03 or worse ($9.11, $9.20…). A limit at $9.08 fills up to $9.08 or not at all.</p>\n<h3>Stops: two schools (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=6182s\">1:43:02</a>, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=7089s\">1:58:09</a>)</h3>\n<div class=\"tw\"><table><thead><tr><th></th><th>Ross</th><th>Stock School (L21)</th></tr></thead><tbody><tr><td>Method</td><td>mental stop + sell hotkey (limit at bid − 5¢)</td><td>Webull stop after 8:30 CT + hotkeys</td></tr><tr><td>Why</td><td>he believes resting stops get \"hunted\" (his claim)</td><td>protects you if you freeze or disconnect</td></tr><tr><td>Premarket</td><td>you are the stop</td><td>you are the stop (stops don't trigger before 8:30 CT)</td></tr><tr><td>Must do</td><td>—</td><td>cancel a resting stop before Shift+Z, or you can double-sell</td></tr></tbody></table></div>\n<h2>3. The clock in your time (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=6290s\">1:44:50</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>CT (you)</th><th>ET (Ross says)</th><th>What happens</th></tr></thead><tbody><tr><td>3:00 AM</td><td>4:00 AM</td><td>premarket opens; thin; limit orders only</td></tr><tr><td>6:00 AM</td><td>7:00 AM</td><td>volume arrives; most retail brokers open; <strong>Ross's sweet spot starts</strong></td></tr><tr><td>7:00 AM</td><td>8:00 AM</td><td>his simple-plan window starts</td></tr><tr><td><strong>8:30 AM</strong></td><td>9:30 AM</td><td>the bell; LULD pauses, stops and market orders work; <strong>your window starts</strong></td></tr><tr><td>9:00 AM</td><td>10:00 AM</td><td>Ross's sweet spot and simple-plan window end</td></tr><tr><td><strong>10:00 AM</strong></td><td>11:00 AM</td><td><strong>your window ends</strong></td></tr><tr><td>3:00 PM</td><td>4:00 PM</td><td>close; after-hours to 7:00 PM CT</td></tr></tbody></table></div>\n<blockquote><p><strong>Flag (I):</strong> your 8:30-10:00 CT window is 9:30-11:00 ET — it starts in the last half hour of Ross's 7-10 ET sweet spot and after his whole 8-10 ET simple-plan window opened. Many of his cleanest moves happen premarket (6:00-8:30 CT). Your rule isn't changed here; if you ever want to test an earlier start, do it on paper first, with limit orders and you as the stop.</p></blockquote>\n<h3>Premarket vs regular hours</h3>\n<div class=\"tw\"><table><thead><tr><th></th><th>Premarket (3:00-8:30 CT)</th><th>Regular (8:30 AM-3:00 PM CT)</th></tr></thead><tbody><tr><td>Orders</td><td>limit only</td><td>all types</td></tr><tr><td>Stops</td><td>don't trigger</td><td>work</td></tr><tr><td>LULD pauses</td><td>none</td><td>yes</td></tr><tr><td>Options</td><td>no</td><td>yes</td></tr><tr><td>Book</td><td>thinner, wider spreads</td><td>deepest at the open</td></tr></tbody></table></div>\n<p>(S) Ross likes premarket because moves are cleaner (no LULD halts, just green candles) and most news hits then. <strong>Correction (V):</strong> he says \"no halts\" premarket; there are no LULD pauses, but news/regulatory halts can happen at any time (L07).</p>\n<h2>4. Halts (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=6578s\">1:49:38</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>Reference price (5-min average)</th><th>Band (Tier 2, most small caps)</th><th>Example</th></tr></thead><tbody><tr><td>under $0.75</td><td>15¢ (or 75%, whichever is less)</td><td>$0.50 → about $0.65</td></tr><tr><td>$0.75-$3.00</td><td>20%</td><td>Ross: $1.25 × 1.20 = <strong>$1.50</strong></td></tr><tr><td>over $3.00</td><td>10%</td><td>$4.60 × 1.10 ≈ <strong>$5.06</strong> up · $4.14 down</td></tr></tbody></table></div>\n<p>Price stuck at the band for 15 seconds → a 5-minute trading pause (can be extended). Reopen = an auction at the listing exchange. (V) This matches L07, which also covers the 3:35-4:00 ET doubling and the end of the opening doubling in 2020.</p>\n<h3>His halt story, retold (S, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=6834s\">1:53:54</a>)</h3>\n<ol><li>A stock squeezed to its band and halted at $3.70.</li><li>During the halt buyers kept raising bids ($4.00, $4.25, $4.55…) and sellers pulled out.</li><li>Level 2 showed an indicated reopen price around $4.65.</li><li>It reopened near $4.65; he reported buying about $4.97; it ran to $6.40 and halted again.</li></ol>\n<blockquote><p>That's an advanced trade; a reopen can gap down just as easily. <strong>Stock School beginner rule (L16): never buy the reopen print.</strong> Wait for the first pullback that holds.</p></blockquote>\n<h2>5. Level 2 and the tape (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=7178s\">1:59:38</a>–<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=7594s\">2:06:34</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>Bid (buyers)</th><th>Size (×100)</th><th>Ask (sellers)</th><th>Size (×100)</th></tr></thead><tbody><tr><td>$8.91</td><td>12</td><td>$9.03</td><td>3</td></tr><tr><td>$8.90</td><td>25</td><td>$9.04</td><td>2</td></tr><tr><td>$8.88</td><td>8</td><td>$9.11</td><td>1</td></tr><tr><td>$8.85</td><td>40</td><td>$9.17</td><td>4</td></tr><tr><td>$8.80</td><td>15</td><td>$9.47</td><td>6</td></tr></tbody></table></div>\n<ul><li><strong>Level 1</strong> = best bid and ask. <strong>Level 2</strong> = the whole line of buyers and sellers. Spread here: $9.03 − $8.91 = 12¢.</li><li>A thin ask (a few hundred shares per price) means a 10,000-share buy could lift it to $9.47: that's why these stocks move fast, both ways.</li><li><strong>Time &amp; Sales:</strong> green = traded at the ask (buyer paid up) · red = at the bid (seller dumped) · white = in between.</li><li>(S) Ross keeps his eye on the ask, watches for bursts of green and big prints, and often buys right after a big buy print (\"I don't like to be first\").</li><li><strong>The veto:</strong> a perfect pullback with a 250,000-share seller on the ask — \"that chart will never do what you think\".</li></ul>\n<h2>6. Hotkeys (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=7620s\">2:07:00</a>–<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=7971s\">2:12:51</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>Action</th><th>Ross (his slide/keys)</th><th>You (L21, Webull Desktop on the Mac)</th></tr></thead><tbody><tr><td>Buy</td><td>Shift+1: buy at Ask + 5¢ (he sizes 1,000 shares)</td><td><strong>Shift+1</strong>: buy 100 at Ask + 5¢, extended hours on</td></tr><tr><td>Sell half</td><td>Ctrl+Z: ½ at Bid − 5¢</td><td><strong>Shift+D</strong>: 50% at Bid − 5¢</td></tr><tr><td>Sell all</td><td>Ctrl+X</td><td><strong>Shift+Z</strong>: 100% at Bid − 5¢</td></tr><tr><td>Sell a quarter</td><td>Ctrl+C</td><td>optional</td></tr><tr><td>Cancel all orders</td><td>Ctrl+Q</td><td><strong>consider adding one</strong></td></tr></tbody></table></div>\n<p>(S) Turn off order confirmations so one key = one order; he labels keys with sticky notes; he builds into size with 2-3 clicks (starter → half → full). In his Webull demo he used Ask + 10¢; his slide says Ask + 5¢ (yours).</p>\n<h3>Putting it together (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=8013s\">2:13:33</a>)</h3>\n<svg viewBox=\"0 0 640 358\" role=\"img\" aria-label=\"Pre-type the price at the prior candle high; punch it on the break (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Pre-type the price at the prior candle high; punch it on the break</text><text x=\"14\" y=\"355\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"213.6\" y2=\"213.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"216.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"180.9\" y2=\"180.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"183.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"148.1\" y2=\"148.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"151.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"115.3\" y2=\"115.3\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"118.3\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"10\" x2=\"582\" y1=\"82.6\" y2=\"82.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"85.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.80</text><line x1=\"10\" x2=\"582\" y1=\"49.8\" y2=\"49.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"52.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"27.9\" x2=\"27.9\" y1=\"208.7\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"16.4\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"16.4\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"63.6\" x2=\"63.6\" y1=\"208.7\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"52.2\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--down)\"/><rect x=\"52.2\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"99.4\" x2=\"99.4\" y1=\"210.3\" y2=\"215.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"87.9\" y=\"213.6\" width=\"22.9\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"87.9\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"135.1\" x2=\"135.1\" y1=\"210.3\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"123.7\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"123.7\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"170.9\" x2=\"170.9\" y1=\"208.7\" y2=\"215.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"159.4\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--down)\"/><rect x=\"159.4\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"206.6\" x2=\"206.6\" y1=\"208.7\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"195.2\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"195.2\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"242.4\" x2=\"242.4\" y1=\"177.6\" y2=\"213.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"230.9\" y=\"182.5\" width=\"22.9\" height=\"29.5\" style=\"fill:var(--up)\"/><rect x=\"230.9\" y=\"250.9\" width=\"22.9\" height=\"31.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"278.1\" x2=\"278.1\" y1=\"139.9\" y2=\"185.8\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"266.7\" y=\"146.5\" width=\"22.9\" height=\"36.0\" style=\"fill:var(--up)\"/><rect x=\"266.7\" y=\"238.0\" width=\"22.9\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"313.9\" x2=\"313.9\" y1=\"112.1\" y2=\"149.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"302.4\" y=\"120.3\" width=\"22.9\" height=\"26.2\" style=\"fill:var(--up)\"/><rect x=\"302.4\" y=\"245.8\" width=\"22.9\" height=\"36.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"349.6\" x2=\"349.6\" y1=\"84.2\" y2=\"123.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"338.2\" y=\"103.9\" width=\"22.9\" height=\"16.4\" style=\"fill:var(--up)\"/><rect x=\"338.2\" y=\"253.5\" width=\"22.9\" height=\"28.5\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"385.4\" x2=\"385.4\" y1=\"100.6\" y2=\"117.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"373.9\" y=\"103.9\" width=\"22.9\" height=\"9.8\" style=\"fill:var(--down)\"/><rect x=\"373.9\" y=\"272.7\" width=\"22.9\" height=\"9.3\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"421.1\" x2=\"421.1\" y1=\"112.1\" y2=\"126.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"409.7\" y=\"113.7\" width=\"22.9\" height=\"8.2\" style=\"fill:var(--down)\"/><rect x=\"409.7\" y=\"274.8\" width=\"22.9\" height=\"7.2\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"456.9\" x2=\"456.9\" y1=\"117.0\" y2=\"125.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"445.4\" y=\"120.3\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"445.4\" y=\"276.3\" width=\"22.9\" height=\"5.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"492.6\" x2=\"492.6\" y1=\"95.7\" y2=\"121.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"481.2\" y=\"100.6\" width=\"22.9\" height=\"19.7\" style=\"fill:var(--up)\"/><rect x=\"481.2\" y=\"256.1\" width=\"22.9\" height=\"25.9\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"528.4\" x2=\"528.4\" y1=\"71.1\" y2=\"103.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"516.9\" y=\"77.7\" width=\"22.9\" height=\"22.9\" style=\"fill:var(--up)\"/><rect x=\"516.9\" y=\"249.9\" width=\"22.9\" height=\"32.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"564.1\" x2=\"564.1\" y1=\"53.1\" y2=\"82.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"552.7\" y=\"61.3\" width=\"22.9\" height=\"16.4\" style=\"fill:var(--up)\"/><rect x=\"552.7\" y=\"258.7\" width=\"22.9\" height=\"23.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"27.9,212.5 63.6,212.8 99.4,212.9 135.1,212.9 170.9,212.9 206.6,212.8 242.4,200.8 278.1,181.7 313.9,167.2 349.6,156.3 385.4,153.8 421.1,152.5 456.9,151.5 492.6,146.0 528.4,137.9 564.1,131.6\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"569.1\" y=\"127.6\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><line x1=\"10\" x2=\"582\" y1=\"316.0\" y2=\"316.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"588\" y=\"300\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"20.0\" y=\"316.0\" width=\"15.7\" height=\"0.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"55.8\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"91.5\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"127.3\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"163.0\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"198.8\" y=\"316.0\" width=\"15.7\" height=\"0.0\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"234.5\" y=\"314.7\" width=\"15.7\" height=\"1.3\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"270.3\" y=\"312.4\" width=\"15.7\" height=\"3.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"306.0\" y=\"310.0\" width=\"15.7\" height=\"6.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"341.8\" y=\"308.2\" width=\"15.7\" height=\"7.8\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"377.5\" y=\"307.9\" width=\"15.7\" height=\"8.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"413.3\" y=\"308.5\" width=\"15.7\" height=\"7.5\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"449.0\" y=\"309.3\" width=\"15.7\" height=\"6.7\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"484.8\" y=\"309.4\" width=\"15.7\" height=\"6.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"520.5\" y=\"309.0\" width=\"15.7\" height=\"7.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"556.3\" y=\"308.4\" width=\"15.7\" height=\"7.6\" style=\"fill:var(--up);fill-opacity:.45\"/><polyline points=\"27.9,316.0 63.6,316.1 99.4,316.2 135.1,316.1 170.9,316.2 206.6,316.1 242.4,314.5 278.1,311.3 313.9,307.4 349.6,303.6 385.4,301.3 421.1,300.0 456.9,299.2 492.6,297.6 528.4,295.4 564.1,293.0\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"27.9,316.0 63.6,316.0 99.4,316.0 135.1,316.1 170.9,316.1 206.6,316.1 242.4,315.8 278.1,314.9 313.9,313.4 349.6,311.4 385.4,309.4 421.1,307.5 456.9,305.9 492.6,304.2 528.4,302.5 564.1,300.6\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><line x1=\"10\" x2=\"582\" y1=\"117.0\" y2=\"117.0\" style=\"stroke:#f5a524;stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"12\" y=\"109.0\" width=\"98\" height=\"15\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"16\" y=\"120.0\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">PRIOR HIGH 4.59</text><circle cx=\"456.9\" cy=\"133.2\" r=\"3.5\" style=\"fill:#f5a524\"/><rect x=\"428.9\" y=\"137.2\" width=\"56\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"432.9\" y=\"147.2\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">WATCH L2</text><circle cx=\"492.6\" cy=\"87.7\" r=\"3.5\" style=\"fill:var(--up)\"/><rect x=\"464.6\" y=\"69.7\" width=\"56\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"468.6\" y=\"79.7\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">PUNCH IT</text></svg>\n<p>Know the prior candle's high while the pullback forms ($4.59), have the hotkey ready, watch Level 2 thin out as price approaches it, and punch it on the break.</p>\n<h2>7. Step 7 · Max loss and target (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=8203s\">2:16:43</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th></th><th>Position</th><th>Stop</th><th>Risk</th><th>2 : 1 target</th></tr></thead><tbody><tr><td>Ross's whiteboard</td><td>$3.00 × 1,000 = $3,000</td><td>$2.75</td><td>25¢ × 1,000 = <strong>$250</strong></td><td>$3.50 (+$500)</td></tr><tr><td><strong>You</strong></td><td>$4.60 × 100 = $460</td><td>$4.52</td><td>8¢ × 100 = <strong>$8</strong></td><td>$4.76 (+$16)</td></tr></tbody></table></div>\n<ul><li>The position size is not the risk. Risk = (entry − stop) × shares. Think in <strong>cents per share</strong>.</li><li>A max loss per trade <strong>and</strong> per day is mandatory. Yours: $25 per trade, −$75 per day.</li><li>(S) In phase 1 (sim) trade as much as you can; the daily max-loss rules bite once you prepare for real money (L28).</li></ul>\n<h2>8. Practice</h2>\n<ol><li>Tomorrow 6:00-6:15 AM CT, on paper: watch the #1 gainer's Level 2 and Time &amp; Sales. Count green bursts and note any big ask wall.</li><li>Compute its LULD bands from the 8:30 price.</li><li>Write on a sticky note by the keyboard: $25 / trade · −$75 / day · cancel stops before Shift+Z.</li></ol>\n<p><em>Your numbers on this page:</em> your $600 cash account · $25 max risk per trade · −$75 day stop · 8:30-10:00 AM CT window · Shift+1 = buy 100 at Ask + 5¢ · Shift+D = sell 50% at Bid − 5¢ · Shift+Z = sell 100% at Bid − 5¢.</p>\n",
   "keyHtml": "<h1>Lesson L27 · Quiz and practice answer key</h1><ul>\n<li>Q1 <strong>B</strong>: limit with extended hours.</li><li>Q2 <strong>B</strong>: $4.60 × 1.10 ≈ $5.06.</li><li>Q3 <strong>B</strong>: pass.</li><li>Q4 <strong>B</strong>: $250.</li><li>Q5 <strong>B</strong>: 6-9 AM CT.</li>\n<li>Q6 <strong>A</strong>: at the ask — a buyer paid up.</li><li>Q7 <strong>C</strong>: you; stops don't trigger premarket.</li><li>Q8 <strong>B</strong>: never buy the reopen print as a beginner.</li></ul>"
  },
  {
   "n": 28,
   "status": "ready",
   "title": "Ultimate Guide, Part 6: Trading Plan, Proof, Scaling Up & Taxes",
   "short": "Ultimate Guide 6: Plan, Proof, Scaling & Taxes",
   "unitCode": "U6",
   "unit": "The Ultimate Day Trading Guide",
   "duration": "7:23",
   "video": "videos/lesson28.mp4",
   "poster": "assets/img/lesson28_poster.jpg",
   "thumb": "assets/img/lesson28_thumb.jpg",
   "seconds": 443.9,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 28.4,
     "label": "PART 1",
     "title": "Step 8 · The trading plan"
    },
    {
     "t": 127.7,
     "label": "PART 2",
     "title": "The 3 phases and the 10-day proof"
    },
    {
     "t": 174.8,
     "label": "PART 3",
     "title": "Step 9 · Scaling up"
    },
    {
     "t": 227.6,
     "label": "PART 4",
     "title": "Step 10 · Taxes (ask a CPA)"
    },
    {
     "t": 295.2,
     "label": "PART 5",
     "title": "Beginner mistakes"
    },
    {
     "t": 322.3,
     "label": "TEST",
     "title": "Final yes/no test"
    },
    {
     "t": 348,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "Ross's steps 8-10 and his bonus, simpler: his simple trading plan converted to CT and compared line by line with your rules, sizing up and down during the day, the guardrails, the three phases and the 10-day proof of concept, the scaling ladder and the ¼-size setback rule, his four tax strategies with 2026 numbers, the seven discipline tips, and his final yes/no test.",
   "learn": [
    "Write a one-page plan in Ross's format and size up and down during the day.",
    "Run the 10-day proof of concept and scale on a schedule.",
    "Explain his four tax strategies with 2026 figures, and the two reasons traders fail."
   ],
   "takeaways": [
    "Ross's beginner plan: leader, front side, 7-9 AM CT, $1-10, float < 10M, up 25%+, news, RVOL 10×, top 3, first pullback with MACD positive, +$25 goal / −$25 max loss, 50 → 100 shares.",
    "Start each day at half size; full size only from a cushion; 3 strikes = done; near the goal, size down.",
    "Guardrails: max loss, 3 losses, give back half after crossing a level, abandon failing stocks, honest market/mood check.",
    "Phase 2 = 1 trade a day for 10 days. Pass = 6+ winners, net profit, avg win ≥ avg loss.",
    "Scale 100 → 150 → 200 → 250 → 300 shares, 10 days each; first setback → ¼ size until 50% recouped.",
    "Taxes (ask a CPA): Act 60, Roth IRA ($7,500 in 2026), trader tax status + MTM, LLC + solo 401(k) ($72,000 in 2026).",
    "Traders fail from no strategy or no discipline. If it's not a hard yes, it's a no."
   ],
   "extras": [
    {
     "heading": "Phase 2 tracker (10 trading days)",
     "text": "One paper trade a day, journaled.",
     "steps": [
      {
       "title": "Each day",
       "detail": "Date · symbol · two checks · entry/stop/target · result $ · followed the plan? Y/N."
      },
      {
       "title": "After day 10",
       "detail": "Winners ___ /10 · net $ ___ · avg win $ ___ vs avg loss $ ___."
      },
      {
       "title": "Pass",
       "detail": "6+ winners, net profit, avg win ≥ avg loss → Phase 3 (real money, same size)."
      },
      {
       "title": "Fail",
       "detail": "4+ losers → more sim. 60%+ but net negative → shrink the losers."
      }
     ]
    },
    {
     "heading": "Daily guardrail card",
     "text": "Stick it by the keyboard.",
     "steps": [
      {
       "title": "Trade 1 = 50 shares",
       "detail": "Full size (100) only after +$10."
      },
      {
       "title": "3 strikes",
       "detail": "Three losses = done."
      },
      {
       "title": "Give back half",
       "detail": "Up $40+, back to +$20 = done."
      },
      {
       "title": "Max loss",
       "detail": "−$25 per trade, −$75 per day (Ross's beginner day stop: −$25)."
      },
      {
       "title": "Near the goal",
       "detail": "Size down."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "In Ross's simple plan, the first trade of the day is at…",
     "opts": [
      "Full size",
      "50 shares, until up $10+",
      "Double size"
     ],
     "ans": 1,
     "why": "Earn the right to full size (100)."
    },
    {
     "q": "Phase II 'proof of concept' is…",
     "opts": [
      "As many trades as possible",
      "1 trade a day for 10 days",
      "10 trades on day 1"
     ],
     "ans": 1,
     "why": "Tight guardrails build a track record."
    },
    {
     "q": "Phase II passes with…",
     "opts": [
      "6+ winners, net profit, avg win ≥ avg loss",
      "One big winner",
      "Zero losers"
     ],
     "ans": 0,
     "why": "4+ losers → more sim time."
    },
    {
     "q": "After a big setback, Ross trades ¼ size until…",
     "opts": [
      "The next morning",
      "He's made back 50% of the loss",
      "He's made back 200%"
     ],
     "ans": 1,
     "why": "Then size back up. Beginners do the opposite."
    },
    {
     "q": "Without mark-to-market, net trading losses offset other income up to…",
     "opts": [
      "$3,000 a year",
      "$30,000 a year",
      "No limit"
     ],
     "ans": 0,
     "why": "The rest carries forward (L11). Ask a CPA."
    },
    {
     "q": "You were up $44, now you're up $22. Guardrail says…",
     "opts": [
      "Trade bigger to get it back",
      "Stop for the day",
      "Keep going, still green"
     ],
     "ans": 1,
     "why": "Gave back half after crossing your level."
    },
    {
     "q": "The 2026 Roth IRA contribution limit (under 50) is…",
     "opts": [
      "$1,000",
      "$6,500",
      "$7,500"
     ],
     "ans": 2,
     "why": "IRS IR-2025-111; Ross quoted the 2024 $7,000."
    },
    {
     "q": "You're $5 from your $25 goal. Ross's sizing rule says…",
     "opts": [
      "Size down to protect it",
      "Size up to finish fast",
      "Switch stocks"
     ],
     "ans": 0,
     "why": "Protect the green day."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L28 (Unit U6): Trading plan, proof of concept, scaling up, taxes and beginner mistakes (Ross's steps 8-10 + bonus)</h1><p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. Times are Central (CT) unless marked ET (CT = ET − 1 hour). Labels: <strong>V</strong> = verified from a primary source or our own data; <strong>I</strong> = our inference or arithmetic; <strong>S</strong> = Ross's self-reported or class material (unaudited), restated in our own words. Source studied: Ross Cameron's public YouTube training <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s\">The Ultimate Day Trading Guide (Full Training Chapters 1-10)</a> (3:06:12), studied word by word from the captions and frame by frame from the video; timestamps below link to the moment in his video. <strong>Every chart on this page is an original Stock School illustration drawn from made-up candles</strong> (labeled ILLUSTRATION), not a copy of his slides or screens. Not affiliated with or endorsed by Ross Cameron or Warrior Trading.</p>\n<h2>1. Capability</h2>\n<p>You can write a one-page trading plan in Ross's format with your own numbers, size up and down during the day, run his 10-day proof of concept and judge it honestly, scale up on a schedule, explain his four tax strategies with 2026 figures, and pass his final yes/no test.</p>\n<h2>2. Step 8 · The simple trading plan (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=8592s\">2:23:12</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>Part</th><th>Ross's slide (converted to CT)</th><th>Your current rules</th><th>Difference</th></tr></thead><tbody><tr><td>Strategy</td><td>momentum on the leading % gainers, front side</td><td>trade the leader</td><td>same</td></tr><tr><td>Time</td><td>8-10 AM ET = <strong>7-9 AM CT</strong></td><td><strong>8:30-10:00 AM CT</strong></td><td>his starts 90 min earlier</td></tr><tr><td>Stocks</td><td>$1-10 · float under 10M · up 25%+ · news · RVOL 10× · top 3 gainers</td><td>$2+ · L19 pillars ($2-20, 10%+, 5×, float < 20M, news)</td><td>his is stricter</td></tr><tr><td>Setup</td><td>first pullback (bull flag) with MACD positive</td><td>micro pullback + two checks (L23, L26)</td><td>same</td></tr><tr><td>Day limits</td><td>goal <strong>+$25</strong> · max loss <strong>−$25</strong></td><td>−$25 per trade · <strong>−$75</strong> per day</td><td>his day stop is 3× tighter</td></tr><tr><td>Shares</td><td>50 until up $10+, then 100 max</td><td>100 (Shift+1)</td><td>he starts at half</td></tr></tbody></table></div>\n<blockquote><p><strong>Flag (I):</strong> Ross's own beginner plan stops the whole day at −$25 — the same as your <em>per-trade</em> max. Your −$75 day stop is three of his. That's your call; just know his version is tighter. Nothing in your rules was changed.</p></blockquote>\n<h3>Sizing during the day (whiteboard, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=8666s\">2:24:26</a>)</h3>\n<div class=\"tw\"><table><thead><tr><th>Situation</th><th>Size</th><th>Why</th></tr></thead><tbody><tr><td>Trade 1</td><td>½ or ¼ size: 50 shares (a 20¢ move ≈ ±$10)</td><td>no cushion yet</td></tr><tr><td>Won trade 1 (cushion ≥ $10)</td><td>full size: 100</td><td>playing with the cushion</td></tr><tr><td>Lost trade 1</td><td>stay at 50</td><td>never \"make it back\" bigger</td></tr><tr><td>3 losers (≈ −$25-30)</td><td>done for the day</td><td>three strikes</td></tr><tr><td>Back under +$10</td><td>back to 50</td><td>cushion gone</td></tr><tr><td>Near the goal</td><td>size <strong>down</strong></td><td>protect the green day</td></tr></tbody></table></div>\n<h3>Guardrails (his slide, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=8914s\">2:28:34</a>)</h3>\n<ol><li>Stop at max loss.</li><li>Stop after 3 losses in a row.</li><li>Stop if you give back half of the day after crossing a level (example: up $40+, back to +$20 → done).</li><li>Be aggressive on the front side; abandon the stock when it fails to keep going up.</li><li>Honest check: is the market hot or cold today? Am I calm?</li><li>Hold a piece until the final exit signal.</li><li>\"Survive till you thrive. Small green days are GOOD.\"</li></ol>\n<h2>3. The three phases and the 10-day proof (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=8956s\">2:29:16</a>, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=9140s\">2:32:20</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>Phase</th><th>Where</th><th>Rule</th></tr></thead><tbody><tr><td>1 · Experience</td><td>simulator</td><td>trade as much as you can; learn platform, pattern, keys</td></tr><tr><td>2 · Proof of concept</td><td>simulator with real-money rules</td><td><strong>1 trade a day for 10 days</strong>, tight guardrails</td></tr><tr><td>3 · Real money</td><td>real account, small size (100 shares or less)</td><td>repeat the same 10 days</td></tr></tbody></table></div>\n<div class=\"tw\"><table><thead><tr><th>Phase 2 result</th><th>Looks like</th><th>Do</th></tr></thead><tbody><tr><td>PASS</td><td>6+ winners of 10 (60%) · net profit · average win ≥ average loss</td><td>move on</td></tr><tr><td>FAIL: accuracy</td><td>4+ losers</td><td>more sim time, then another 10 days</td></tr><tr><td>FAIL: P/L ratio</td><td>60%+ winners but net negative</td><td>losses too big or winners sold too soon: review every loser</td></tr><tr><td>His note</td><td>green on at least 5 of 10 days can be OK if the P/L ratio is good</td><td>6-7 of 10 is ideal</td></tr></tbody></table></div>\n<h2>4. Step 9 · Scaling up (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=9351s\">2:35:51</a>)</h2>\n<div class=\"tw\"><table><thead><tr><th>Step (10 trading days each)</th><th>Shares</th><th>Risk at an 8¢ stop</th><th>Cash needed at $4.60</th></tr></thead><tbody><tr><td>now</td><td>100</td><td>$8</td><td>$460 ✓</td></tr><tr><td>next</td><td>150</td><td>$12</td><td>$690 (more than $600)</td></tr><tr><td></td><td>200</td><td>$16</td><td>$920</td></tr><tr><td></td><td>250</td><td>$20</td><td>$1,150</td></tr><tr><td></td><td>300</td><td>$24</td><td>$1,380</td></tr></tbody></table></div>\n<ul><li>One trade a day while the size grows. After your first drawdown and recovery to new highs: cap at 2 trades a day for weeks, then 3.</li><li><strong>At the first setback</strong> (his slide, <a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=9548s\">2:39:08</a>): cut to ¼ size right away and trade small until you've made back at least 50% of the loss; then size back up. Most beginners do the opposite.</li><li>Hot market (clean leaders, follow-through): press a little. Cold market (fake breakouts): ease off.</li><li>(I) For you, cash is the second limit: at $4.60, 150 shares needs $690. Grow the account with the record, or trade cheaper stocks.</li></ul>\n<h2>5. Step 10 · Taxes (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=9660s\">2:41:00</a>) — educational only, ask a CPA</h2>\n<p>(S) His slide: most day traders overpay because of short-term gains taxed as income, disallowed wash sales, the $3k loss cap, no retirement contributions from trading profits, and no expense deductions. His four strategies, with <strong>2026 figures (V, IRS IR-2025-111)</strong> replacing the 2024 ones he quoted:</p>\n<div class=\"tw\"><table><thead><tr><th>Strategy</th><th>What it is</th><th>2026 numbers / notes</th></tr></thead><tbody><tr><td>1 · Puerto Rico (Act 60)</td><td>bona fide residents can get a 100% exemption on capital gains</td><td>you must actually live there</td></tr><tr><td>2 · Roth IRA</td><td>trade inside a Roth: growth and qualified withdrawals (after 59½) are tax-free</td><td>contribution limit <strong>$7,500</strong> ($8,600 at 50+); direct contributions phase out at <strong>$153k-168k</strong> single, <strong>$242k-252k</strong> joint (Ross quoted $7,000 and $146k/$230k for 2024). Small Roths trade like cash accounts</td></tr><tr><td>3 · Trader tax status + mark-to-market</td><td>qualify as a trader (IRS Topic 429: seek profit from daily moves, substantial activity, continuity) → deduct expenses; elect MTM under §475(f)</td><td>no wash sales, no $3k cap, gains taxed as ordinary income. Election for 2027 is due Apr 15 2027 (L11)</td></tr><tr><td>4 · LLC / S-corp</td><td>a business structure using TTS + MTM</td><td>solo 401(k) up to <strong>$72,000</strong> total in 2026 (he quoted $69,000 for 2024); health premiums</td></tr></tbody></table></div>\n<div class=\"tw\"><table><thead><tr><th>His whiteboard example</th><th>Without MTM</th><th>With MTM (qualified trader)</th></tr></thead><tbody><tr><td>Made $100k, $30k of losses disallowed as wash sales</td><td>taxed that year as if $130k</td><td>wash sales don't apply</td></tr><tr><td>$50k W-2, −$15k trading, −$5k costs</td><td>only $3k usable → taxed on $47k</td><td>losses and costs deductible → $30k</td></tr><tr><td>$200k W-2, −$200k trading</td><td>$3k a year for decades</td><td>offsets that year</td></tr></tbody></table></div>\n<h2>6. Beginner mistakes (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=10880s\">3:01:20</a>)</h2>\n<p>(S) Traders fail for two reasons: <strong>no strategy</strong> (chasing tips from TV or social media) or <strong>no discipline</strong>. Seven discipline tips:</p>\n<ol><li>Keep share size well inside your loss comfort level.</li><li>Follow your max-loss rules strictly.</li><li>Do something that trains discipline: exercise, meditation.</li><li>Journal every trade and track your metrics.</li><li>Write down what makes you emotional.</li><li>Make a trigger list and stop trading the moment one happens.</li><li>Don't compare yourself to others.</li></ol>\n<h2>7. Final test, the way Ross ends (<a target=\"_blank\" rel=\"noopener\" href=\"https://www.youtube.com/watch?v=oxob0x0Xz7s&t=10937s\">3:02:17</a>)</h2>\n<p>Cover the answer badges and decide first.</p>\n<div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;align-items:start\"><svg viewBox=\"0 0 640 358\" role=\"img\" aria-label=\"Final test 1 (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Final test 1</text><text x=\"14\" y=\"355\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"212.5\" y2=\"212.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"215.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"168.9\" y2=\"168.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"171.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"125.2\" y2=\"125.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"128.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"81.5\" y2=\"81.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"84.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"27.9\" x2=\"27.9\" y1=\"206.0\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"16.4\" y=\"210.3\" width=\"22.9\" height=\"2.2\" style=\"fill:var(--up)\"/><rect x=\"16.4\" y=\"278.3\" width=\"22.9\" height=\"3.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"63.6\" x2=\"63.6\" y1=\"206.0\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"52.2\" y=\"210.3\" width=\"22.9\" height=\"2.2\" style=\"fill:var(--down)\"/><rect x=\"52.2\" y=\"278.3\" width=\"22.9\" height=\"3.7\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"99.4\" x2=\"99.4\" y1=\"208.2\" y2=\"214.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"87.9\" y=\"212.5\" width=\"22.9\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"87.9\" y=\"278.3\" width=\"22.9\" height=\"3.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"135.1\" x2=\"135.1\" y1=\"208.2\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"123.7\" y=\"210.3\" width=\"22.9\" height=\"2.2\" style=\"fill:var(--up)\"/><rect x=\"123.7\" y=\"278.3\" width=\"22.9\" height=\"3.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"170.9\" x2=\"170.9\" y1=\"206.0\" y2=\"214.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"159.4\" y=\"210.3\" width=\"22.9\" height=\"2.2\" style=\"fill:var(--down)\"/><rect x=\"159.4\" y=\"278.3\" width=\"22.9\" height=\"3.7\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"206.6\" x2=\"206.6\" y1=\"206.0\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"195.2\" y=\"210.3\" width=\"22.9\" height=\"2.2\" style=\"fill:var(--up)\"/><rect x=\"195.2\" y=\"278.3\" width=\"22.9\" height=\"3.7\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"242.4\" x2=\"242.4\" y1=\"164.5\" y2=\"212.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"230.9\" y=\"171.0\" width=\"22.9\" height=\"39.3\" style=\"fill:var(--up)\"/><rect x=\"230.9\" y=\"254.2\" width=\"22.9\" height=\"27.8\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"278.1\" x2=\"278.1\" y1=\"114.3\" y2=\"175.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"266.7\" y=\"123.0\" width=\"22.9\" height=\"48.0\" style=\"fill:var(--up)\"/><rect x=\"266.7\" y=\"242.6\" width=\"22.9\" height=\"39.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"313.9\" x2=\"313.9\" y1=\"77.1\" y2=\"127.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"302.4\" y=\"88.0\" width=\"22.9\" height=\"34.9\" style=\"fill:var(--up)\"/><rect x=\"302.4\" y=\"249.6\" width=\"22.9\" height=\"32.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"349.6\" x2=\"349.6\" y1=\"53.1\" y2=\"92.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"338.2\" y=\"70.6\" width=\"22.9\" height=\"17.5\" style=\"fill:var(--up)\"/><rect x=\"338.2\" y=\"256.5\" width=\"22.9\" height=\"25.5\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"385.4\" x2=\"385.4\" y1=\"66.2\" y2=\"112.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"373.9\" y=\"70.6\" width=\"22.9\" height=\"34.9\" style=\"fill:var(--down)\"/><rect x=\"373.9\" y=\"238.0\" width=\"22.9\" height=\"44.0\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"421.1\" x2=\"421.1\" y1=\"99.0\" y2=\"140.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"409.7\" y=\"105.5\" width=\"22.9\" height=\"26.2\" style=\"fill:var(--down)\"/><rect x=\"409.7\" y=\"244.9\" width=\"22.9\" height=\"37.1\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"456.9\" x2=\"456.9\" y1=\"118.6\" y2=\"136.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"445.4\" y=\"125.2\" width=\"22.9\" height=\"6.6\" style=\"fill:var(--up)\"/><rect x=\"445.4\" y=\"270.4\" width=\"22.9\" height=\"11.6\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"492.6\" x2=\"492.6\" y1=\"118.6\" y2=\"162.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"481.2\" y=\"125.2\" width=\"22.9\" height=\"30.6\" style=\"fill:var(--down)\"/><rect x=\"481.2\" y=\"247.3\" width=\"22.9\" height=\"34.7\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"528.4\" x2=\"528.4\" y1=\"149.2\" y2=\"175.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"516.9\" y=\"155.7\" width=\"22.9\" height=\"13.1\" style=\"fill:var(--down)\"/><rect x=\"516.9\" y=\"263.5\" width=\"22.9\" height=\"18.5\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"564.1\" x2=\"564.1\" y1=\"155.7\" y2=\"175.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"552.7\" y=\"162.3\" width=\"22.9\" height=\"6.6\" style=\"fill:var(--up)\"/><rect x=\"552.7\" y=\"272.7\" width=\"22.9\" height=\"9.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><line x1=\"10\" x2=\"582\" y1=\"316.0\" y2=\"316.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"588\" y=\"300\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"20.0\" y=\"316.0\" width=\"15.7\" height=\"0.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"55.8\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"91.5\" y=\"316.0\" width=\"15.7\" height=\"0.2\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"127.3\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"163.0\" y=\"316.0\" width=\"15.7\" height=\"0.2\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"198.8\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"234.5\" y=\"313.8\" width=\"15.7\" height=\"2.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"270.3\" y=\"309.9\" width=\"15.7\" height=\"6.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"306.0\" y=\"305.9\" width=\"15.7\" height=\"10.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"341.8\" y=\"302.9\" width=\"15.7\" height=\"13.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"377.5\" y=\"303.8\" width=\"15.7\" height=\"12.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"413.3\" y=\"306.5\" width=\"15.7\" height=\"9.5\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"449.0\" y=\"308.4\" width=\"15.7\" height=\"7.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"484.8\" y=\"311.9\" width=\"15.7\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"520.5\" y=\"315.1\" width=\"15.7\" height=\"0.9\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"556.3\" y=\"316.0\" width=\"15.7\" height=\"1.0\" style=\"fill:var(--down);fill-opacity:.45\"/><polyline points=\"27.9,316.0 63.6,316.2 99.4,316.3 135.1,316.2 170.9,316.3 206.6,316.2 242.4,313.5 278.1,308.0 313.9,301.4 349.6,295.2 385.4,293.0 421.1,293.3 456.9,293.4 492.6,295.8 528.4,298.8 564.1,301.0\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"27.9,316.0 63.6,316.0 99.4,316.1 135.1,316.1 170.9,316.1 206.6,316.2 242.4,315.6 278.1,314.1 313.9,311.6 349.6,308.3 385.4,305.2 421.1,302.9 456.9,301.0 492.6,299.9 528.4,299.7 564.1,300.0\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><rect x=\"596\" y=\"6\" width=\"36\" height=\"22\" rx=\"5\" style=\"fill:var(--down)\"/><text x=\"614.0\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">NO</text></svg><svg viewBox=\"0 0 640 358\" role=\"img\" aria-label=\"Final test 2 (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Final test 2</text><text x=\"14\" y=\"355\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"211.9\" y2=\"211.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"214.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"161.5\" y2=\"161.5\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"164.5\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"111.1\" y2=\"111.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"114.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"60.7\" y2=\"60.7\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"63.7\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"25.9\" x2=\"25.9\" y1=\"204.3\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"15.7\" y=\"209.3\" width=\"20.3\" height=\"2.5\" style=\"fill:var(--up)\"/><rect x=\"15.7\" y=\"277.6\" width=\"20.3\" height=\"4.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"57.7\" x2=\"57.7\" y1=\"204.3\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"47.5\" y=\"209.3\" width=\"20.3\" height=\"2.5\" style=\"fill:var(--down)\"/><rect x=\"47.5\" y=\"277.6\" width=\"20.3\" height=\"4.4\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"89.4\" x2=\"89.4\" y1=\"206.8\" y2=\"214.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"79.3\" y=\"211.9\" width=\"20.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"79.3\" y=\"277.6\" width=\"20.3\" height=\"4.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"121.2\" x2=\"121.2\" y1=\"206.8\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"111.1\" y=\"209.3\" width=\"20.3\" height=\"2.5\" style=\"fill:var(--up)\"/><rect x=\"111.1\" y=\"277.6\" width=\"20.3\" height=\"4.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"153.0\" x2=\"153.0\" y1=\"204.3\" y2=\"214.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"142.8\" y=\"209.3\" width=\"20.3\" height=\"2.5\" style=\"fill:var(--down)\"/><rect x=\"142.8\" y=\"277.6\" width=\"20.3\" height=\"4.4\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"184.8\" x2=\"184.8\" y1=\"204.3\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"174.6\" y=\"209.3\" width=\"20.3\" height=\"2.5\" style=\"fill:var(--up)\"/><rect x=\"174.6\" y=\"277.6\" width=\"20.3\" height=\"4.4\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"216.6\" x2=\"216.6\" y1=\"151.4\" y2=\"211.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"206.4\" y=\"158.9\" width=\"20.3\" height=\"50.4\" style=\"fill:var(--up)\"/><rect x=\"206.4\" y=\"249.0\" width=\"20.3\" height=\"33.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"248.3\" x2=\"248.3\" y1=\"93.4\" y2=\"164.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"238.2\" y=\"103.5\" width=\"20.3\" height=\"55.4\" style=\"fill:var(--up)\"/><rect x=\"238.2\" y=\"238.0\" width=\"20.3\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"280.1\" x2=\"280.1\" y1=\"53.1\" y2=\"108.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"269.9\" y=\"68.2\" width=\"20.3\" height=\"35.3\" style=\"fill:var(--up)\"/><rect x=\"269.9\" y=\"249.0\" width=\"20.3\" height=\"33.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"311.9\" x2=\"311.9\" y1=\"60.7\" y2=\"88.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"301.7\" y=\"68.2\" width=\"20.3\" height=\"15.1\" style=\"fill:var(--down)\"/><rect x=\"301.7\" y=\"265.5\" width=\"20.3\" height=\"16.5\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"343.7\" x2=\"343.7\" y1=\"75.8\" y2=\"111.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"333.5\" y=\"83.3\" width=\"20.3\" height=\"20.2\" style=\"fill:var(--down)\"/><rect x=\"333.5\" y=\"265.5\" width=\"20.3\" height=\"16.5\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"375.4\" x2=\"375.4\" y1=\"95.9\" y2=\"128.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"365.3\" y=\"103.5\" width=\"20.3\" height=\"17.6\" style=\"fill:var(--down)\"/><rect x=\"365.3\" y=\"266.6\" width=\"20.3\" height=\"15.4\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"407.2\" x2=\"407.2\" y1=\"116.1\" y2=\"148.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"397.1\" y=\"121.1\" width=\"20.3\" height=\"20.2\" style=\"fill:var(--down)\"/><rect x=\"397.1\" y=\"265.5\" width=\"20.3\" height=\"16.5\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"439.0\" x2=\"439.0\" y1=\"136.3\" y2=\"164.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"428.8\" y=\"141.3\" width=\"20.3\" height=\"15.1\" style=\"fill:var(--down)\"/><rect x=\"428.8\" y=\"268.2\" width=\"20.3\" height=\"13.8\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"470.8\" x2=\"470.8\" y1=\"151.4\" y2=\"174.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"460.6\" y=\"156.4\" width=\"20.3\" height=\"12.6\" style=\"fill:var(--down)\"/><rect x=\"460.6\" y=\"269.9\" width=\"20.3\" height=\"12.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"502.6\" x2=\"502.6\" y1=\"164.0\" y2=\"184.1\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"492.4\" y=\"169.0\" width=\"20.3\" height=\"10.1\" style=\"fill:var(--down)\"/><rect x=\"492.4\" y=\"271.0\" width=\"20.3\" height=\"11.0\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"534.3\" x2=\"534.3\" y1=\"161.5\" y2=\"184.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"524.2\" y=\"166.5\" width=\"20.3\" height=\"12.6\" style=\"fill:var(--up)\"/><rect x=\"524.2\" y=\"268.8\" width=\"20.3\" height=\"13.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"566.1\" x2=\"566.1\" y1=\"151.4\" y2=\"171.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"555.9\" y=\"156.4\" width=\"20.3\" height=\"10.1\" style=\"fill:var(--up)\"/><rect x=\"555.9\" y=\"271.0\" width=\"20.3\" height=\"11.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><line x1=\"10\" x2=\"582\" y1=\"316.0\" y2=\"316.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"588\" y=\"300\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"18.9\" y=\"316.0\" width=\"14.0\" height=\"0.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"50.7\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"82.5\" y=\"316.0\" width=\"14.0\" height=\"0.2\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"114.2\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"146.0\" y=\"316.0\" width=\"14.0\" height=\"0.2\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"177.8\" y=\"316.0\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"209.6\" y=\"313.3\" width=\"14.0\" height=\"2.7\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"241.3\" y=\"308.8\" width=\"14.0\" height=\"7.2\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"273.1\" y=\"304.5\" width=\"14.0\" height=\"11.5\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"304.9\" y=\"303.3\" width=\"14.0\" height=\"12.7\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"336.7\" y=\"304.3\" width=\"14.0\" height=\"11.7\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"368.5\" y=\"306.6\" width=\"14.0\" height=\"9.4\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"400.2\" y=\"309.7\" width=\"14.0\" height=\"6.3\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"432.0\" y=\"313.0\" width=\"14.0\" height=\"3.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"463.8\" y=\"315.9\" width=\"14.0\" height=\"0.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"495.6\" y=\"316.0\" width=\"14.0\" height=\"2.5\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"527.3\" y=\"316.0\" width=\"14.0\" height=\"3.5\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"559.1\" y=\"316.0\" width=\"14.0\" height=\"3.5\" style=\"fill:var(--down);fill-opacity:.45\"/><polyline points=\"25.9,316.0 57.7,316.2 89.4,316.3 121.2,316.2 153.0,316.3 184.8,316.3 216.6,312.8 248.3,306.5 280.1,299.4 311.9,294.9 343.7,293.1 375.4,293.0 407.2,294.6 439.0,297.0 470.8,300.0 502.6,303.2 534.3,305.0 566.1,305.9\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"25.9,316.0 57.7,316.0 89.4,316.1 121.2,316.1 153.0,316.2 184.8,316.2 216.6,315.5 248.3,313.7 280.1,310.8 311.9,307.7 343.7,304.7 375.4,302.4 407.2,300.8 439.0,300.1 470.8,300.1 502.6,300.7 534.3,301.5 566.1,302.4\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><rect x=\"596\" y=\"6\" width=\"36\" height=\"22\" rx=\"5\" style=\"fill:var(--down)\"/><text x=\"614.0\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">NO</text></svg></div>\n<svg viewBox=\"0 0 640 358\" role=\"img\" aria-label=\"Final test 3 (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Final test 3</text><text x=\"14\" y=\"355\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"582\" y1=\"213.6\" y2=\"213.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"216.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"582\" y1=\"180.9\" y2=\"180.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"183.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"582\" y1=\"148.1\" y2=\"148.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"151.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"582\" y1=\"115.3\" y2=\"115.3\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"118.3\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"10\" x2=\"582\" y1=\"82.6\" y2=\"82.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"85.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.80</text><line x1=\"10\" x2=\"582\" y1=\"49.8\" y2=\"49.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"588\" y=\"52.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"27.9\" x2=\"27.9\" y1=\"208.7\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"16.4\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"16.4\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"63.6\" x2=\"63.6\" y1=\"208.7\" y2=\"216.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"52.2\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--down)\"/><rect x=\"52.2\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"99.4\" x2=\"99.4\" y1=\"210.3\" y2=\"215.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"87.9\" y=\"213.6\" width=\"22.9\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"87.9\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"135.1\" x2=\"135.1\" y1=\"210.3\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"123.7\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"123.7\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"170.9\" x2=\"170.9\" y1=\"208.7\" y2=\"215.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"159.4\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--down)\"/><rect x=\"159.4\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--down);fill-opacity:0.35\"/><line x1=\"206.6\" x2=\"206.6\" y1=\"208.7\" y2=\"216.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"195.2\" y=\"212.0\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"195.2\" y=\"277.9\" width=\"22.9\" height=\"4.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"242.4\" x2=\"242.4\" y1=\"177.6\" y2=\"213.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"230.9\" y=\"182.5\" width=\"22.9\" height=\"29.5\" style=\"fill:var(--up)\"/><rect x=\"230.9\" y=\"250.9\" width=\"22.9\" height=\"31.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"278.1\" x2=\"278.1\" y1=\"139.9\" y2=\"185.8\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"266.7\" y=\"146.5\" width=\"22.9\" height=\"36.0\" style=\"fill:var(--up)\"/><rect x=\"266.7\" y=\"238.0\" width=\"22.9\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"313.9\" x2=\"313.9\" y1=\"112.1\" y2=\"149.7\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"302.4\" y=\"120.3\" width=\"22.9\" height=\"26.2\" style=\"fill:var(--up)\"/><rect x=\"302.4\" y=\"245.8\" width=\"22.9\" height=\"36.2\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"349.6\" x2=\"349.6\" y1=\"84.2\" y2=\"123.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"338.2\" y=\"103.9\" width=\"22.9\" height=\"16.4\" style=\"fill:var(--up)\"/><rect x=\"338.2\" y=\"253.5\" width=\"22.9\" height=\"28.5\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"385.4\" x2=\"385.4\" y1=\"100.6\" y2=\"117.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"373.9\" y=\"103.9\" width=\"22.9\" height=\"9.8\" style=\"fill:var(--down)\"/><rect x=\"373.9\" y=\"272.7\" width=\"22.9\" height=\"9.3\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"421.1\" x2=\"421.1\" y1=\"112.1\" y2=\"126.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"409.7\" y=\"113.7\" width=\"22.9\" height=\"8.2\" style=\"fill:var(--down)\"/><rect x=\"409.7\" y=\"274.8\" width=\"22.9\" height=\"7.2\" style=\"fill:var(--down);fill-opacity:0.85\"/><line x1=\"456.9\" x2=\"456.9\" y1=\"117.0\" y2=\"125.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"445.4\" y=\"120.3\" width=\"22.9\" height=\"1.6\" style=\"fill:var(--up)\"/><rect x=\"445.4\" y=\"276.3\" width=\"22.9\" height=\"5.7\" style=\"fill:var(--up);fill-opacity:0.85\"/><line x1=\"492.6\" x2=\"492.6\" y1=\"95.7\" y2=\"121.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"481.2\" y=\"100.6\" width=\"22.9\" height=\"19.7\" style=\"fill:var(--up)\"/><rect x=\"481.2\" y=\"256.1\" width=\"22.9\" height=\"25.9\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"528.4\" x2=\"528.4\" y1=\"71.1\" y2=\"103.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"516.9\" y=\"77.7\" width=\"22.9\" height=\"22.9\" style=\"fill:var(--up)\"/><rect x=\"516.9\" y=\"249.9\" width=\"22.9\" height=\"32.1\" style=\"fill:var(--up);fill-opacity:0.35\"/><line x1=\"564.1\" x2=\"564.1\" y1=\"53.1\" y2=\"82.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"552.7\" y=\"61.3\" width=\"22.9\" height=\"16.4\" style=\"fill:var(--up)\"/><rect x=\"552.7\" y=\"258.7\" width=\"22.9\" height=\"23.3\" style=\"fill:var(--up);fill-opacity:0.35\"/><text x=\"588\" y=\"280\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><line x1=\"10\" x2=\"582\" y1=\"316.0\" y2=\"316.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"588\" y=\"300\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"20.0\" y=\"316.0\" width=\"15.7\" height=\"0.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"55.8\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"91.5\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"127.3\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"163.0\" y=\"316.0\" width=\"15.7\" height=\"0.1\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"198.8\" y=\"316.0\" width=\"15.7\" height=\"0.0\" style=\"fill:var(--down);fill-opacity:.45\"/><rect x=\"234.5\" y=\"314.7\" width=\"15.7\" height=\"1.3\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"270.3\" y=\"312.4\" width=\"15.7\" height=\"3.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"306.0\" y=\"310.0\" width=\"15.7\" height=\"6.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"341.8\" y=\"308.2\" width=\"15.7\" height=\"7.8\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"377.5\" y=\"307.9\" width=\"15.7\" height=\"8.1\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"413.3\" y=\"308.5\" width=\"15.7\" height=\"7.5\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"449.0\" y=\"309.3\" width=\"15.7\" height=\"6.7\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"484.8\" y=\"309.4\" width=\"15.7\" height=\"6.6\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"520.5\" y=\"309.0\" width=\"15.7\" height=\"7.0\" style=\"fill:var(--up);fill-opacity:.45\"/><rect x=\"556.3\" y=\"308.4\" width=\"15.7\" height=\"7.6\" style=\"fill:var(--up);fill-opacity:.45\"/><polyline points=\"27.9,316.0 63.6,316.1 99.4,316.2 135.1,316.1 170.9,316.2 206.6,316.1 242.4,314.5 278.1,311.3 313.9,307.4 349.6,303.6 385.4,301.3 421.1,300.0 456.9,299.2 492.6,297.6 528.4,295.4 564.1,293.0\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"27.9,316.0 63.6,316.0 99.4,316.0 135.1,316.1 170.9,316.1 206.6,316.1 242.4,315.8 278.1,314.9 313.9,313.4 349.6,311.4 385.4,309.4 421.1,307.5 456.9,305.9 492.6,304.2 528.4,302.5 564.1,300.6\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><circle cx=\"492.6\" cy=\"87.7\" r=\"3.5\" style=\"fill:var(--up)\"/><rect x=\"473.6\" y=\"69.7\" width=\"38\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"477.6\" y=\"79.7\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">ENTRY</text><rect x=\"587\" y=\"6\" width=\"45\" height=\"22\" rx=\"5\" style=\"fill:var(--up)\"/><text x=\"609.5\" y=\"22\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 13px system-ui,sans-serif\">YES</text></svg>\n<p>1: MACD still positive but heavy red volume → <strong>NO</strong>. 2: a bounce after the MACD crossed down → <strong>NO</strong>. 3: light pullback, MACD positive → <strong>YES</strong>, buy the first new high. (S) In his final quiz several charts were \"no\" for high-volume selling, one was \"maybe, small size\" for topping tails (\"if it's not a hard yes, it's a no\"), and the hard yeses had an open MACD with strong buying volume.</p>\n<h2>8. Your one-page plan (copy it)</h2>\n<div class=\"tw\"><table><thead><tr><th>Line</th><th>Fill in</th></tr></thead><tbody><tr><td>Strategy</td><td>momentum, the #1 leading gainer, front side only</td></tr><tr><td>Time (CT)</td><td>8:30-10:00 AM (your rule) — watch 6:00-8:30 on paper</td></tr><tr><td>Stock</td><td>price ___ · up ___% · RVOL ___× · float under ___ · fresh news · #1</td></tr><tr><td>Setup</td><td>micro pullback, 1st or 2nd only, two checks yes</td></tr><tr><td>Entry / stop / target</td><td>first new high · 1¢ under pullback low · ≥ 2 : 1 to high of day</td></tr><tr><td>Shares</td><td>smallest of $25 ÷ (stop + 5¢), $600 ÷ price, 100</td></tr><tr><td>Day limits</td><td>goal ___ · max loss ___ · 3 strikes · give back half → stop</td></tr><tr><td>Exits</td><td>Shift+D at 2 : 1 · Shift+Z on stop or first exit signal</td></tr><tr><td>Phase</td><td>Phase 2: 1 trade a day × 10 days, journaled</td></tr></tbody></table></div>\n<p><em>Your numbers on this page:</em> your $600 cash account · $25 max risk per trade · −$75 day stop · 8:30-10:00 AM CT window · Shift+1 = buy 100 at Ask + 5¢ · Shift+D = sell 50% at Bid − 5¢ · Shift+Z = sell 100% at Bid − 5¢.</p>\n",
   "keyHtml": "<h1>Lesson L28 · Quiz and practice answer key</h1><ul>\n<li>Q1 <strong>B</strong>: 50 shares until up $10+.</li><li>Q2 <strong>B</strong>: 1 trade a day for 10 days.</li><li>Q3 <strong>A</strong>.</li><li>Q4 <strong>B</strong>: until 50% is recouped.</li><li>Q5 <strong>A</strong>: $3,000.</li>\n<li>Q6 <strong>B</strong>: stop for the day (gave back half).</li><li>Q7 <strong>C</strong>: $7,500 in 2026.</li><li>Q8 <strong>A</strong>: size down to protect the goal.</li><li>Final test: 1 NO, 2 NO, 3 YES.</li></ul>"
  },
  {
   "n": 29,
   "status": "ready",
   "title": "Volume + MACD: Good vs. Bad Buy & Sell Examples",
   "short": "Volume + MACD: Good vs. Bad",
   "unitCode": "U7",
   "unit": "The Ultimate Day Trading Guide",
   "duration": "4:43",
   "video": "videos/lesson29.mp4",
   "poster": "assets/img/lesson29_poster.jpg",
   "thumb": "assets/img/lesson29_thumb.jpg",
   "seconds": 283.1,
   "chapters": [
    {
     "t": 0,
     "label": "INTRO",
     "title": "Cold open and welcome"
    },
    {
     "t": 19.5,
     "label": "PART 1",
     "title": "Volume = fuel right now"
    },
    {
     "t": 50.9,
     "label": "PART 2",
     "title": "MACD = momentum speed"
    },
    {
     "t": 105.5,
     "label": "PART 3",
     "title": "Good example: when to buy"
    },
    {
     "t": 151.9,
     "label": "PART 4",
     "title": "Bad example: the bounce trap"
    },
    {
     "t": 177.5,
     "label": "PART 5",
     "title": "When to sell"
    },
    {
     "t": 216.2,
     "label": "QUIZ",
     "title": "Five-question quiz"
    }
   ],
   "videoAbout": "Volume (fuel right now) and MACD (momentum speed) read together on a 1-minute chart: the four volume pictures, the blue vs. orange lines, the four histogram colors, a step-by-step good buy above VWAP with your $600 / $25 sizing, the weak-volume bounce trap, and the two sell moments, followed by a five-question visual quiz.",
   "learn": [
    "Read volume bars: tall green buyers, tiny red pullbacks, tall red dumping, climax spikes.",
    "Read the MACD lines and the four histogram colors (dark/light green, dark/light red).",
    "Buy only when price, volume and MACD agree, avoid the weak-volume bounce trap, and sell into strength or on the first red close as MACD fades."
   ],
   "takeaways": [
    "Volume = fuel right now: tall green on breakouts, tiny red on healthy pullbacks, tall red = dumping, giant spike + upper wick at the top = climax (sell).",
    "MACD: blue above orange and spreading = bullish; blue curling into or crossing below orange = exit longs.",
    "4 histogram colors: dark green = speeding up · light green = slowing (warning) · dark red = sellers speeding up · light red = selling slowing (watch, don't buy early).",
    "Good buy: light pullback on tiny red volume above VWAP, MACD open, then first green over the pullback high with tall green volume and dark green MACD.",
    "Buy $4.51, stop $4.39 → 12¢ risk → 2 : 1 = $4.75; 100 shares risk about $12.",
    "Bad: green bounce after a heavy red dump, tiny volume, MACD red → fails and flushes VWAP.",
    "Sell: into strength on a topping wick + giant volume spike or at 2 : 1; full exit on the first red close as MACD fades and blue curls toward orange."
   ],
   "extras": [
    {
     "heading": "Volume + MACD pre-buy card",
     "text": "All three must agree.",
     "steps": [
      {
       "title": "Price",
       "detail": "Pullback holds above VWAP · buy the first green over the pullback high."
      },
      {
       "title": "Volume",
       "detail": "Tiny red on the pullback · tall green on the breakout."
      },
      {
       "title": "MACD",
       "detail": "Blue above orange · dark green histogram on the breakout."
      },
      {
       "title": "Lines",
       "detail": "Stop 1¢ under pullback low · target ≥ 2 : 1 · shares within $25 risk."
      }
     ]
    },
    {
     "heading": "MACD histogram colors",
     "text": "Dark = growing, light = shrinking.",
     "steps": [
      {
       "title": "Dark green",
       "detail": "Above zero, growing: speeding up. Go."
      },
      {
       "title": "Light green",
       "detail": "Above zero, shrinking: slowing. Warning."
      },
      {
       "title": "Dark red",
       "detail": "Below zero, growing: sellers speeding up. No longs."
      },
      {
       "title": "Light red",
       "detail": "Below zero, shrinking: selling slowing. Watch, don't buy early."
      }
     ]
    }
   ],
   "quiz": [
    {
     "q": "Tall green volume bars on green candles mean…",
     "opts": [
      "Sellers are dumping",
      "Real buyers are stepping up",
      "Nothing, ignore volume"
     ],
     "ans": 1,
     "why": "Big green volume = buyers lifting the ask. Fuel for a breakout."
    },
    {
     "q": "MACD histogram bars are light green. That means…",
     "opts": [
      "Speeding up: go",
      "Still positive, but slowing",
      "Sellers in control"
     ],
     "ans": 1,
     "why": "Light green = above zero but shrinking. A warning, not a fresh buy."
    },
    {
     "q": "3 green bounce candles, tiny volume, MACD blue below orange. You…",
     "opts": [
      "Buy the bounce",
      "Don't buy: weak-volume trap",
      "Buy double size"
     ],
     "ans": 1,
     "why": "No real buyers + MACD red = it fails and flushes through VWAP."
    },
    {
     "q": "Giant volume spike at the top with a long upper wick. You…",
     "opts": [
      "Buy the breakout",
      "Sell into strength",
      "Add more"
     ],
     "ans": 1,
     "why": "Climax / exhaustion: take profit into the spike."
    },
    {
     "q": "Buy $4.51, stop $4.39. The 2 : 1 target is…",
     "opts": [
      "$4.63",
      "$4.75",
      "$4.87"
     ],
     "ans": 1,
     "why": "12¢ risk × 2 = 24¢ → $4.51 + $0.24 = $4.75."
    },
    {
     "q": "Light red MACD histogram bars mean…",
     "opts": [
      "Buy now, it turned",
      "Sellers speeding up",
      "Selling is slowing: watch, don't buy early"
     ],
     "ans": 2,
     "why": "Below zero but shrinking. Wait for confirmation."
    },
    {
     "q": "You're holding and the first red candle closes while MACD bars fade to light green and blue curls toward orange. You…",
     "opts": [
      "Full exit",
      "Add to the position",
      "Hold and hope"
     ],
     "ans": 0,
     "why": "Momentum is dying: get out."
    },
    {
     "q": "Tall red volume bars on red candles mean…",
     "opts": [
      "Healthy pullback",
      "Heavy dumping: sellers in control",
      "Breakout coming"
     ],
     "ans": 1,
     "why": "Don't buy into heavy red selling."
    }
   ],
   "notesHtml": "<h1>Stock School · Lesson L29: Volume + MACD — Good vs. Bad Buy &amp; Sell Examples</h1><p>Educational only, not advice. Paper first, and a stop on every trade. No profit promises. <strong>Every chart on this page is an original Stock School illustration drawn from made-up candles</strong> (labeled ILLUSTRATION), not real market data.</p>\n<h2>1. Capability</h2>\n<p>You can look under the candles and read <strong>volume</strong> (fuel right now) and the <strong>MACD</strong> (momentum speed) together, tell a good buy from a weak-volume bounce trap, and spot both sell moments: selling into strength, and the full exit.</p>\n<h2>2. Volume = fuel right now</h2>\n<svg viewBox=\"0 0 640 398\" role=\"img\" aria-label=\"Volume: tall green = buyers · tiny red = light pullback · giant spike + wick = climax (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">Volume: tall green = buyers · tiny red = light pullback · giant spike + wick = climax</text><text x=\"14\" y=\"394\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"570\" y1=\"207.6\" y2=\"207.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"210.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"570\" y1=\"153.7\" y2=\"153.7\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"156.7\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.50</text><line x1=\"10\" x2=\"570\" y1=\"99.8\" y2=\"99.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"102.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"10\" x2=\"570\" y1=\"45.9\" y2=\"45.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"48.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.50</text><line x1=\"21.2\" x2=\"21.2\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"14.0\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"14.0\" y=\"267.8\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"43.6\" x2=\"43.6\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"36.4\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--down)\"/><rect x=\"36.4\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"66.0\" x2=\"66.0\" y1=\"202.2\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"58.8\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"58.8\" y=\"267.8\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"88.4\" x2=\"88.4\" y1=\"203.3\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"81.2\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"81.2\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"110.8\" x2=\"110.8\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"103.6\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--down)\"/><rect x=\"103.6\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"133.2\" x2=\"133.2\" y1=\"202.2\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"126.0\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"126.0\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"155.6\" x2=\"155.6\" y1=\"187.1\" y2=\"205.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"148.4\" y=\"189.3\" width=\"14.3\" height=\"15.1\" style=\"fill:var(--up)\"/><rect x=\"148.4\" y=\"253.5\" width=\"14.3\" height=\"16.5\" style=\"fill:var(--up);fill-opacity:0.9\"/><line x1=\"178.0\" x2=\"178.0\" y1=\"168.8\" y2=\"190.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"170.8\" y=\"172.0\" width=\"14.3\" height=\"17.2\" style=\"fill:var(--up)\"/><rect x=\"170.8\" y=\"247.3\" width=\"14.3\" height=\"22.7\" style=\"fill:var(--up);fill-opacity:0.9\"/><line x1=\"200.4\" x2=\"200.4\" y1=\"153.7\" y2=\"174.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"193.2\" y=\"156.9\" width=\"14.3\" height=\"15.1\" style=\"fill:var(--up)\"/><rect x=\"193.2\" y=\"249.8\" width=\"14.3\" height=\"20.2\" style=\"fill:var(--up);fill-opacity:0.9\"/><line x1=\"222.8\" x2=\"222.8\" y1=\"142.9\" y2=\"158.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"215.6\" y=\"148.3\" width=\"14.3\" height=\"8.6\" style=\"fill:var(--up)\"/><rect x=\"215.6\" y=\"253.5\" width=\"14.3\" height=\"16.5\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"245.2\" x2=\"245.2\" y1=\"147.2\" y2=\"155.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"238.0\" y=\"148.3\" width=\"14.3\" height=\"6.5\" style=\"fill:var(--down)\"/><rect x=\"238.0\" y=\"263.4\" width=\"14.3\" height=\"6.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"267.6\" x2=\"267.6\" y1=\"153.7\" y2=\"162.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"260.4\" y=\"154.8\" width=\"14.3\" height=\"5.4\" style=\"fill:var(--down)\"/><rect x=\"260.4\" y=\"265.6\" width=\"14.3\" height=\"4.4\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"290.0\" x2=\"290.0\" y1=\"153.7\" y2=\"164.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"282.8\" y=\"160.2\" width=\"14.3\" height=\"3.2\" style=\"fill:var(--down)\"/><rect x=\"282.8\" y=\"266.7\" width=\"14.3\" height=\"3.3\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"312.4\" x2=\"312.4\" y1=\"147.2\" y2=\"164.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"305.2\" y=\"149.4\" width=\"14.3\" height=\"14.0\" style=\"fill:var(--up)\"/><rect x=\"305.2\" y=\"248.7\" width=\"14.3\" height=\"21.3\" style=\"fill:var(--up);fill-opacity:0.9\"/><line x1=\"334.8\" x2=\"334.8\" y1=\"136.5\" y2=\"150.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"327.6\" y=\"139.7\" width=\"14.3\" height=\"9.7\" style=\"fill:var(--up)\"/><rect x=\"327.6\" y=\"248.0\" width=\"14.3\" height=\"22.0\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"357.2\" x2=\"357.2\" y1=\"123.5\" y2=\"141.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"350.0\" y=\"126.8\" width=\"14.3\" height=\"12.9\" style=\"fill:var(--up)\"/><rect x=\"350.0\" y=\"248.7\" width=\"14.3\" height=\"21.3\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"379.6\" x2=\"379.6\" y1=\"110.6\" y2=\"128.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"372.4\" y=\"113.8\" width=\"14.3\" height=\"12.9\" style=\"fill:var(--up)\"/><rect x=\"372.4\" y=\"249.8\" width=\"14.3\" height=\"20.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"402.0\" x2=\"402.0\" y1=\"99.8\" y2=\"116.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"394.8\" y=\"103.1\" width=\"14.3\" height=\"10.8\" style=\"fill:var(--up)\"/><rect x=\"394.8\" y=\"250.9\" width=\"14.3\" height=\"19.1\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"424.4\" x2=\"424.4\" y1=\"90.1\" y2=\"105.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"417.2\" y=\"94.4\" width=\"14.3\" height=\"8.6\" style=\"fill:var(--up)\"/><rect x=\"417.2\" y=\"251.7\" width=\"14.3\" height=\"18.3\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"446.8\" x2=\"446.8\" y1=\"84.7\" y2=\"96.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"439.6\" y=\"89.1\" width=\"14.3\" height=\"5.4\" style=\"fill:var(--up)\"/><rect x=\"439.6\" y=\"250.9\" width=\"14.3\" height=\"19.1\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"469.2\" x2=\"469.2\" y1=\"52.4\" y2=\"90.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"462.0\" y=\"86.9\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up)\"/><rect x=\"462.0\" y=\"226.0\" width=\"14.3\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.9\"/><line x1=\"491.6\" x2=\"491.6\" y1=\"84.7\" y2=\"99.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"484.4\" y=\"86.9\" width=\"14.3\" height=\"10.8\" style=\"fill:var(--down)\"/><rect x=\"484.4\" y=\"256.1\" width=\"14.3\" height=\"13.9\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"514.0\" x2=\"514.0\" y1=\"95.5\" y2=\"112.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"506.8\" y=\"97.7\" width=\"14.3\" height=\"11.9\" style=\"fill:var(--down)\"/><rect x=\"506.8\" y=\"249.8\" width=\"14.3\" height=\"20.2\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"536.4\" x2=\"536.4\" y1=\"107.4\" y2=\"122.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"529.2\" y=\"109.5\" width=\"14.3\" height=\"9.7\" style=\"fill:var(--down)\"/><rect x=\"529.2\" y=\"254.6\" width=\"14.3\" height=\"15.4\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"558.8\" x2=\"558.8\" y1=\"117.1\" y2=\"128.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"551.6\" y=\"119.2\" width=\"14.3\" height=\"6.5\" style=\"fill:var(--down)\"/><rect x=\"551.6\" y=\"259.0\" width=\"14.3\" height=\"11.0\" style=\"fill:var(--down);fill-opacity:0.4\"/><text x=\"576\" y=\"268\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"21.2,204.7 43.6,204.9 66.0,204.7 88.4,204.7 110.8,204.8 133.2,204.7 155.6,198.4 178.0,188.9 200.4,181.2 222.8,175.2 245.2,173.7 267.6,173.0 290.0,172.6 312.4,169.3 334.8,165.2 357.2,160.8 379.6,156.2 402.0,151.5 424.4,147.0 446.8,142.6 469.2,132.5 491.6,130.7 514.0,129.1 536.4,128.5 558.8,128.4\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"563.8\" y=\"124.4\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><line x1=\"10\" x2=\"570\" y1=\"350.0\" y2=\"350.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"576\" y=\"330\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"15.6\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"38.0\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"60.4\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"82.8\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"105.2\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"127.6\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"150.0\" y=\"349.1\" width=\"11.2\" height=\"1.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"172.4\" y=\"347.5\" width=\"11.2\" height=\"2.5\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"194.8\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"217.2\" y=\"344.2\" width=\"11.2\" height=\"5.8\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"239.6\" y=\"344.1\" width=\"11.2\" height=\"5.9\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"262.0\" y=\"344.7\" width=\"11.2\" height=\"5.3\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"284.4\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"306.8\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"329.2\" y=\"345.3\" width=\"11.2\" height=\"4.7\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"351.6\" y=\"344.6\" width=\"11.2\" height=\"5.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"374.0\" y=\"343.8\" width=\"11.2\" height=\"6.2\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"396.4\" y=\"343.0\" width=\"11.2\" height=\"7.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"418.8\" y=\"342.5\" width=\"11.2\" height=\"7.5\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"441.2\" y=\"342.4\" width=\"11.2\" height=\"7.6\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"463.6\" y=\"342.8\" width=\"11.2\" height=\"7.2\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"486.0\" y=\"344.2\" width=\"11.2\" height=\"5.8\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"508.4\" y=\"346.4\" width=\"11.2\" height=\"3.6\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"530.8\" y=\"348.7\" width=\"11.2\" height=\"1.3\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"553.2\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><polyline points=\"21.2,350.0 43.6,350.1 66.0,350.1 88.4,350.0 110.8,350.1 133.2,350.1 155.6,348.9 178.0,346.6 200.4,343.7 222.8,340.9 245.2,339.2 267.6,338.5 290.0,338.3 312.4,337.2 334.8,335.7 357.2,333.7 379.6,331.3 402.0,328.8 424.4,326.5 446.8,324.5 469.2,323.0 491.6,323.0 514.0,324.2 536.4,326.2 558.8,328.6\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"21.2,350.0 43.6,350.0 66.0,350.0 88.4,350.0 110.8,350.0 133.2,350.1 155.6,349.8 178.0,349.2 200.4,348.1 222.8,346.7 245.2,345.2 267.6,343.8 290.0,342.7 312.4,341.6 334.8,340.4 357.2,339.1 379.6,337.5 402.0,335.8 424.4,333.9 446.8,332.0 469.2,330.2 491.6,328.8 514.0,327.9 536.4,327.5 558.8,327.8\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><circle cx=\"469.2\" cy=\"45.4\" r=\"3\" style=\"fill:var(--down)\"/><rect x=\"431.7\" y=\"28.4\" width=\"75.0\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"435.7\" y=\"38.4\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">TOPPING WICK</text><rect x=\"223.9\" y=\"272.0\" width=\"87.4\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"227.9\" y=\"282.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">TINY RED = LIGHT</text><line x1=\"267.6\" x2=\"267.6\" y1=\"272.0\" y2=\"267.6\" style=\"stroke:#f5a524;stroke-width:1.2\"/><rect x=\"415.6\" y=\"272.0\" width=\"107.2\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"419.6\" y=\"282.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">GIANT SPIKE = CLIMAX</text><line x1=\"469.2\" x2=\"469.2\" y1=\"272.0\" y2=\"228.0\" style=\"stroke:var(--down);stroke-width:1.2\"/></svg>\n<div class=\"tw\"><table><thead><tr><th>What you see</th><th>What it means</th><th>What to do</th></tr></thead><tbody><tr><td>Tall green bars on green candles</td><td>real buyers stepping up and lifting the ask</td><td>what you want on a breakout</td></tr><tr><td>Tiny red bars on a pullback</td><td>light profit-taking, not panic selling</td><td>healthy dip; buy the first green that breaks the pullback high</td></tr><tr><td>Tall red bars on red candles</td><td>heavy dumping; sellers in control</td><td>don't buy, even if it bounces a few cents</td></tr><tr><td>Giant volume spike at the top + long upper wick</td><td>climax / exhaustion: everyone chased in, big sellers unloaded</td><td><strong>sell signal, not a buy</strong></td></tr></tbody></table></div>\n<h2>3. MACD (12, 26, 9) = momentum speed and direction</h2>\n<svg viewBox=\"0 0 640 398\" role=\"img\" aria-label=\"MACD (12, 26, 9): blue = MACD, orange = signal, 4-color histogram (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">MACD (12, 26, 9): blue = MACD, orange = signal, 4-color histogram</text><text x=\"14\" y=\"394\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"570\" y1=\"207.6\" y2=\"207.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"210.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"570\" y1=\"153.7\" y2=\"153.7\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"156.7\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.50</text><line x1=\"10\" x2=\"570\" y1=\"99.8\" y2=\"99.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"102.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"10\" x2=\"570\" y1=\"45.9\" y2=\"45.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"48.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.50</text><line x1=\"21.2\" x2=\"21.2\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"14.0\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"14.0\" y=\"267.8\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"43.6\" x2=\"43.6\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"36.4\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--down)\"/><rect x=\"36.4\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"66.0\" x2=\"66.0\" y1=\"202.2\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"58.8\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"58.8\" y=\"267.8\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"88.4\" x2=\"88.4\" y1=\"203.3\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"81.2\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"81.2\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"110.8\" x2=\"110.8\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"103.6\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--down)\"/><rect x=\"103.6\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"133.2\" x2=\"133.2\" y1=\"202.2\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"126.0\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"126.0\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"155.6\" x2=\"155.6\" y1=\"187.1\" y2=\"205.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"148.4\" y=\"189.3\" width=\"14.3\" height=\"15.1\" style=\"fill:var(--up)\"/><rect x=\"148.4\" y=\"253.5\" width=\"14.3\" height=\"16.5\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"178.0\" x2=\"178.0\" y1=\"168.8\" y2=\"190.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"170.8\" y=\"172.0\" width=\"14.3\" height=\"17.2\" style=\"fill:var(--up)\"/><rect x=\"170.8\" y=\"247.3\" width=\"14.3\" height=\"22.7\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"200.4\" x2=\"200.4\" y1=\"153.7\" y2=\"174.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"193.2\" y=\"156.9\" width=\"14.3\" height=\"15.1\" style=\"fill:var(--up)\"/><rect x=\"193.2\" y=\"249.8\" width=\"14.3\" height=\"20.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"222.8\" x2=\"222.8\" y1=\"142.9\" y2=\"158.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"215.6\" y=\"148.3\" width=\"14.3\" height=\"8.6\" style=\"fill:var(--up)\"/><rect x=\"215.6\" y=\"253.5\" width=\"14.3\" height=\"16.5\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"245.2\" x2=\"245.2\" y1=\"147.2\" y2=\"155.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"238.0\" y=\"148.3\" width=\"14.3\" height=\"6.5\" style=\"fill:var(--down)\"/><rect x=\"238.0\" y=\"263.4\" width=\"14.3\" height=\"6.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"267.6\" x2=\"267.6\" y1=\"153.7\" y2=\"162.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"260.4\" y=\"154.8\" width=\"14.3\" height=\"5.4\" style=\"fill:var(--down)\"/><rect x=\"260.4\" y=\"265.6\" width=\"14.3\" height=\"4.4\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"290.0\" x2=\"290.0\" y1=\"153.7\" y2=\"164.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"282.8\" y=\"160.2\" width=\"14.3\" height=\"3.2\" style=\"fill:var(--down)\"/><rect x=\"282.8\" y=\"266.7\" width=\"14.3\" height=\"3.3\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"312.4\" x2=\"312.4\" y1=\"147.2\" y2=\"164.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"305.2\" y=\"149.4\" width=\"14.3\" height=\"14.0\" style=\"fill:var(--up)\"/><rect x=\"305.2\" y=\"248.7\" width=\"14.3\" height=\"21.3\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"334.8\" x2=\"334.8\" y1=\"136.5\" y2=\"150.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"327.6\" y=\"139.7\" width=\"14.3\" height=\"9.7\" style=\"fill:var(--up)\"/><rect x=\"327.6\" y=\"248.0\" width=\"14.3\" height=\"22.0\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"357.2\" x2=\"357.2\" y1=\"123.5\" y2=\"141.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"350.0\" y=\"126.8\" width=\"14.3\" height=\"12.9\" style=\"fill:var(--up)\"/><rect x=\"350.0\" y=\"248.7\" width=\"14.3\" height=\"21.3\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"379.6\" x2=\"379.6\" y1=\"110.6\" y2=\"128.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"372.4\" y=\"113.8\" width=\"14.3\" height=\"12.9\" style=\"fill:var(--up)\"/><rect x=\"372.4\" y=\"249.8\" width=\"14.3\" height=\"20.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"402.0\" x2=\"402.0\" y1=\"99.8\" y2=\"116.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"394.8\" y=\"103.1\" width=\"14.3\" height=\"10.8\" style=\"fill:var(--up)\"/><rect x=\"394.8\" y=\"250.9\" width=\"14.3\" height=\"19.1\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"424.4\" x2=\"424.4\" y1=\"90.1\" y2=\"105.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"417.2\" y=\"94.4\" width=\"14.3\" height=\"8.6\" style=\"fill:var(--up)\"/><rect x=\"417.2\" y=\"251.7\" width=\"14.3\" height=\"18.3\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"446.8\" x2=\"446.8\" y1=\"84.7\" y2=\"96.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"439.6\" y=\"89.1\" width=\"14.3\" height=\"5.4\" style=\"fill:var(--up)\"/><rect x=\"439.6\" y=\"250.9\" width=\"14.3\" height=\"19.1\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"469.2\" x2=\"469.2\" y1=\"52.4\" y2=\"90.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"462.0\" y=\"86.9\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up)\"/><rect x=\"462.0\" y=\"226.0\" width=\"14.3\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"491.6\" x2=\"491.6\" y1=\"84.7\" y2=\"99.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"484.4\" y=\"86.9\" width=\"14.3\" height=\"10.8\" style=\"fill:var(--down)\"/><rect x=\"484.4\" y=\"256.1\" width=\"14.3\" height=\"13.9\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"514.0\" x2=\"514.0\" y1=\"95.5\" y2=\"112.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"506.8\" y=\"97.7\" width=\"14.3\" height=\"11.9\" style=\"fill:var(--down)\"/><rect x=\"506.8\" y=\"249.8\" width=\"14.3\" height=\"20.2\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"536.4\" x2=\"536.4\" y1=\"107.4\" y2=\"122.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"529.2\" y=\"109.5\" width=\"14.3\" height=\"9.7\" style=\"fill:var(--down)\"/><rect x=\"529.2\" y=\"254.6\" width=\"14.3\" height=\"15.4\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"558.8\" x2=\"558.8\" y1=\"117.1\" y2=\"128.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"551.6\" y=\"119.2\" width=\"14.3\" height=\"6.5\" style=\"fill:var(--down)\"/><rect x=\"551.6\" y=\"259.0\" width=\"14.3\" height=\"11.0\" style=\"fill:var(--down);fill-opacity:0.4\"/><text x=\"576\" y=\"268\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"21.2,204.7 43.6,204.9 66.0,204.7 88.4,204.7 110.8,204.8 133.2,204.7 155.6,198.4 178.0,188.9 200.4,181.2 222.8,175.2 245.2,173.7 267.6,173.0 290.0,172.6 312.4,169.3 334.8,165.2 357.2,160.8 379.6,156.2 402.0,151.5 424.4,147.0 446.8,142.6 469.2,132.5 491.6,130.7 514.0,129.1 536.4,128.5 558.8,128.4\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"563.8\" y=\"124.4\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><line x1=\"10\" x2=\"570\" y1=\"350.0\" y2=\"350.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"576\" y=\"330\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"15.6\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"38.0\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"60.4\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"82.8\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"105.2\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"127.6\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"150.0\" y=\"349.1\" width=\"11.2\" height=\"1.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"172.4\" y=\"347.5\" width=\"11.2\" height=\"2.5\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"194.8\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"217.2\" y=\"344.2\" width=\"11.2\" height=\"5.8\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"239.6\" y=\"344.1\" width=\"11.2\" height=\"5.9\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"262.0\" y=\"344.7\" width=\"11.2\" height=\"5.3\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"284.4\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"306.8\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"329.2\" y=\"345.3\" width=\"11.2\" height=\"4.7\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"351.6\" y=\"344.6\" width=\"11.2\" height=\"5.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"374.0\" y=\"343.8\" width=\"11.2\" height=\"6.2\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"396.4\" y=\"343.0\" width=\"11.2\" height=\"7.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"418.8\" y=\"342.5\" width=\"11.2\" height=\"7.5\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"441.2\" y=\"342.4\" width=\"11.2\" height=\"7.6\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"463.6\" y=\"342.8\" width=\"11.2\" height=\"7.2\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"486.0\" y=\"344.2\" width=\"11.2\" height=\"5.8\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"508.4\" y=\"346.4\" width=\"11.2\" height=\"3.6\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"530.8\" y=\"348.7\" width=\"11.2\" height=\"1.3\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"553.2\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><polyline points=\"21.2,350.0 43.6,350.1 66.0,350.1 88.4,350.0 110.8,350.1 133.2,350.1 155.6,348.9 178.0,346.6 200.4,343.7 222.8,340.9 245.2,339.2 267.6,338.5 290.0,338.3 312.4,337.2 334.8,335.7 357.2,333.7 379.6,331.3 402.0,328.8 424.4,326.5 446.8,324.5 469.2,323.0 491.6,323.0 514.0,324.2 536.4,326.2 558.8,328.6\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"21.2,350.0 43.6,350.0 66.0,350.0 88.4,350.0 110.8,350.0 133.2,350.1 155.6,349.8 178.0,349.2 200.4,348.1 222.8,346.7 245.2,345.2 267.6,343.8 290.0,342.7 312.4,341.6 334.8,340.4 357.2,339.1 379.6,337.5 402.0,335.8 424.4,333.9 446.8,332.0 469.2,330.2 491.6,328.8 514.0,327.9 536.4,327.5 558.8,327.8\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><rect x=\"136.9\" y=\"288.0\" width=\"127.0\" height=\"14\" rx=\"3\" style=\"fill:var(--acc)\"/><text x=\"140.9\" y=\"298.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">BLUE ABOVE ORANGE = OPEN</text><line x1=\"200.4\" x2=\"200.4\" y1=\"302.0\" y2=\"343.7\" style=\"stroke:var(--acc);stroke-width:1.2\"/><circle cx=\"200.4\" cy=\"343.7\" r=\"2.5\" style=\"fill:var(--acc)\"/><rect x=\"433.0\" y=\"288.0\" width=\"117.1\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"437.0\" y=\"298.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">BLUE CURLS INTO ORANGE</text><line x1=\"491.6\" x2=\"491.6\" y1=\"302.0\" y2=\"323.0\" style=\"stroke:var(--down);stroke-width:1.2\"/><circle cx=\"491.6\" cy=\"323.0\" r=\"2.5\" style=\"fill:var(--down)\"/></svg>\n<ul><li><strong>Blue line (MACD) above the orange line (signal), spreading apart:</strong> momentum is bullish. Green light to look for entries.</li>\n<li><strong>Blue curling toward or crossing below orange:</strong> momentum is dying. Stop buying and exit longs.</li></ul>\n<div class=\"tw\"><table><thead><tr><th>Histogram color</th><th>Meaning</th><th>Read it as</th></tr></thead><tbody><tr><td><span style=\"color:#0e9f6e\"><strong>Dark green</strong></span></td><td>above zero and growing</td><td>speeding up · GO</td></tr><tr><td><span style=\"color:#5fd6a4\"><strong>Light green</strong></span></td><td>above zero but shrinking</td><td>still positive, slowing · WARNING</td></tr><tr><td><span style=\"color:#c2253f\"><strong>Dark red</strong></span></td><td>below zero and growing</td><td>sellers speeding up · NO LONGS</td></tr><tr><td><span style=\"color:#e58a98\"><strong>Light red</strong></span></td><td>below zero but shrinking</td><td>selling slowing · WATCH, don't buy early</td></tr></tbody></table></div>\n<blockquote><p><strong>Easy way to remember it:</strong> Volume is how much gas is going into the engine right now. MACD is whether the car is speeding up or slowing down. On a breakout you want both green together.</p></blockquote>\n<h2>4. GOOD example: when to buy</h2>\n<svg viewBox=\"0 0 640 398\" role=\"img\" aria-label=\"GOOD: light pullback above VWAP → first green breaks $4.50 on tall green volume (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">GOOD: light pullback above VWAP → first green breaks $4.50 on tall green volume</text><text x=\"14\" y=\"394\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"570\" y1=\"207.6\" y2=\"207.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"210.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"570\" y1=\"153.7\" y2=\"153.7\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"156.7\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.50</text><line x1=\"10\" x2=\"570\" y1=\"99.8\" y2=\"99.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"102.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"10\" x2=\"570\" y1=\"45.9\" y2=\"45.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"48.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.50</text><line x1=\"21.2\" x2=\"21.2\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"14.0\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"14.0\" y=\"267.8\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"43.6\" x2=\"43.6\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"36.4\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--down)\"/><rect x=\"36.4\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"66.0\" x2=\"66.0\" y1=\"202.2\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"58.8\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"58.8\" y=\"267.8\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"88.4\" x2=\"88.4\" y1=\"203.3\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"81.2\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"81.2\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"110.8\" x2=\"110.8\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"103.6\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--down)\"/><rect x=\"103.6\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"133.2\" x2=\"133.2\" y1=\"202.2\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"126.0\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"126.0\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"155.6\" x2=\"155.6\" y1=\"187.1\" y2=\"205.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"148.4\" y=\"189.3\" width=\"14.3\" height=\"15.1\" style=\"fill:var(--up)\"/><rect x=\"148.4\" y=\"253.5\" width=\"14.3\" height=\"16.5\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"178.0\" x2=\"178.0\" y1=\"168.8\" y2=\"190.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"170.8\" y=\"172.0\" width=\"14.3\" height=\"17.2\" style=\"fill:var(--up)\"/><rect x=\"170.8\" y=\"247.3\" width=\"14.3\" height=\"22.7\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"200.4\" x2=\"200.4\" y1=\"153.7\" y2=\"174.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"193.2\" y=\"156.9\" width=\"14.3\" height=\"15.1\" style=\"fill:var(--up)\"/><rect x=\"193.2\" y=\"249.8\" width=\"14.3\" height=\"20.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"222.8\" x2=\"222.8\" y1=\"142.9\" y2=\"158.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"215.6\" y=\"148.3\" width=\"14.3\" height=\"8.6\" style=\"fill:var(--up)\"/><rect x=\"215.6\" y=\"253.5\" width=\"14.3\" height=\"16.5\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"245.2\" x2=\"245.2\" y1=\"147.2\" y2=\"155.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"238.0\" y=\"148.3\" width=\"14.3\" height=\"6.5\" style=\"fill:var(--down)\"/><rect x=\"238.0\" y=\"263.4\" width=\"14.3\" height=\"6.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"267.6\" x2=\"267.6\" y1=\"153.7\" y2=\"162.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"260.4\" y=\"154.8\" width=\"14.3\" height=\"5.4\" style=\"fill:var(--down)\"/><rect x=\"260.4\" y=\"265.6\" width=\"14.3\" height=\"4.4\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"290.0\" x2=\"290.0\" y1=\"153.7\" y2=\"164.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"282.8\" y=\"160.2\" width=\"14.3\" height=\"3.2\" style=\"fill:var(--down)\"/><rect x=\"282.8\" y=\"266.7\" width=\"14.3\" height=\"3.3\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"312.4\" x2=\"312.4\" y1=\"147.2\" y2=\"164.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"305.2\" y=\"149.4\" width=\"14.3\" height=\"14.0\" style=\"fill:var(--up)\"/><rect x=\"305.2\" y=\"248.7\" width=\"14.3\" height=\"21.3\" style=\"fill:var(--up);fill-opacity:0.9\"/><line x1=\"334.8\" x2=\"334.8\" y1=\"136.5\" y2=\"150.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"327.6\" y=\"139.7\" width=\"14.3\" height=\"9.7\" style=\"fill:var(--up)\"/><rect x=\"327.6\" y=\"248.0\" width=\"14.3\" height=\"22.0\" style=\"fill:var(--up);fill-opacity:0.9\"/><text x=\"576\" y=\"268\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"21.2,204.7 43.6,204.9 66.0,204.7 88.4,204.7 110.8,204.8 133.2,204.7 155.6,198.4 178.0,188.9 200.4,181.2 222.8,175.2 245.2,173.7 267.6,173.0 290.0,172.6 312.4,169.3 334.8,165.2\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"339.8\" y=\"161.2\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><line x1=\"10\" x2=\"570\" y1=\"350.0\" y2=\"350.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"576\" y=\"330\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"15.6\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"38.0\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"60.4\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"82.8\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"105.2\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"127.6\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"150.0\" y=\"349.1\" width=\"11.2\" height=\"1.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"172.4\" y=\"347.5\" width=\"11.2\" height=\"2.5\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"194.8\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"217.2\" y=\"344.2\" width=\"11.2\" height=\"5.8\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"239.6\" y=\"344.1\" width=\"11.2\" height=\"5.9\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"262.0\" y=\"344.7\" width=\"11.2\" height=\"5.3\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"284.4\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"306.8\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"329.2\" y=\"345.3\" width=\"11.2\" height=\"4.7\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><polyline points=\"21.2,350.0 43.6,350.1 66.0,350.1 88.4,350.0 110.8,350.1 133.2,350.1 155.6,348.9 178.0,346.6 200.4,343.7 222.8,340.9 245.2,339.2 267.6,338.5 290.0,338.3 312.4,337.2 334.8,335.7\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"21.2,350.0 43.6,350.0 66.0,350.0 88.4,350.0 110.8,350.0 133.2,350.1 155.6,349.8 178.0,349.2 200.4,348.1 222.8,346.7 245.2,345.2 267.6,343.8 290.0,342.7 312.4,341.6 334.8,340.4\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><line x1=\"10\" x2=\"570\" y1=\"152.6\" y2=\"152.6\" style=\"stroke:var(--up);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"573\" y=\"145.6\" width=\"56\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"577\" y=\"155.6\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">BUY 4.51</text><line x1=\"10\" x2=\"570\" y1=\"165.6\" y2=\"165.6\" style=\"stroke:var(--down);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"573\" y=\"161.6\" width=\"62\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"577\" y=\"171.6\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">STOP 4.39</text><line x1=\"10\" x2=\"570\" y1=\"126.8\" y2=\"126.8\" style=\"stroke:var(--acc);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"573\" y=\"119.8\" width=\"68\" height=\"14\" rx=\"3\" style=\"fill:var(--acc)\"/><text x=\"577\" y=\"129.8\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">2:1 = 4.75</text><circle cx=\"312.4\" cy=\"171.5\" r=\"3\" style=\"fill:var(--up)\"/><rect x=\"294.4\" y=\"174.5\" width=\"35.9\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"298.4\" y=\"184.5\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">ENTRY</text><rect x=\"206.6\" y=\"272.0\" width=\"122.1\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"210.6\" y=\"282.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">PULLBACK · TINY RED VOL</text><line x1=\"267.6\" x2=\"267.6\" y1=\"272.0\" y2=\"267.6\" style=\"stroke:#f5a524;stroke-width:1.2\"/><rect x=\"273.7\" y=\"288.0\" width=\"77.4\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"277.7\" y=\"298.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">TALL GREEN VOL</text><line x1=\"312.4\" x2=\"312.4\" y1=\"272.0\" y2=\"250.7\" style=\"stroke:var(--up);stroke-width:1.2\"/><rect x=\"206.6\" y=\"288.0\" width=\"122.1\" height=\"14\" rx=\"3\" style=\"fill:var(--acc)\"/><text x=\"210.6\" y=\"298.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">MACD OPEN · LIGHT GREEN</text><line x1=\"267.6\" x2=\"267.6\" y1=\"302.0\" y2=\"338.5\" style=\"stroke:var(--acc);stroke-width:1.2\"/><circle cx=\"267.6\" cy=\"338.5\" r=\"2.5\" style=\"fill:var(--acc)\"/><rect x=\"268.7\" y=\"304.0\" width=\"87.4\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"272.7\" y=\"314.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">DARK GREEN AGAIN</text><line x1=\"312.4\" x2=\"312.4\" y1=\"318.0\" y2=\"318.0\" style=\"stroke:var(--up);stroke-width:1\"/><line x1=\"312.4\" x2=\"312.4\" y1=\"302.0\" y2=\"337.2\" style=\"stroke:var(--up);stroke-width:1.2\"/><circle cx=\"312.4\" cy=\"337.2\" r=\"2.5\" style=\"fill:var(--up)\"/><rect x=\"14\" y=\"26\" width=\"45\" height=\"20\" rx=\"5\" style=\"fill:var(--up)\"/><text x=\"36.5\" y=\"40\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 12px system-ui,sans-serif\">BUY</text></svg>\n<ol><li><strong>Surge:</strong> big green candles on tall green volume, above VWAP.</li><li><strong>Light pullback:</strong> three small red candles on <em>tiny</em> red volume, still above VWAP. MACD stays open (blue above orange); the histogram only turns light green: a pause, not a breakdown.</li><li><strong>Entry:</strong> the first green candle breaks the pullback high ($4.50) → buy about <strong>$4.51</strong>. Stop 1¢ under the pullback low ($4.40) → <strong>$4.39</strong>.</li><li><strong>Confirmation underneath:</strong> a tall green volume bar on the breakout candle, and the MACD histogram turns <strong>dark green</strong> again.</li><li><strong>Size:</strong> 12¢ risk → 2 : 1 target 24¢ higher = <strong>$4.75</strong>. 100 shares (Shift+1) risk about $12, under your $25 max.</li></ol>\n<div class=\"tw\"><table><thead><tr><th>Outcome at 100 shares</th><th>Price</th><th>$</th></tr></thead><tbody><tr><td>Stopped</td><td>$4.39</td><td>−$12 (about −$17 with 5¢ slippage)</td></tr><tr><td>2 : 1 reached (sell half with Shift+D)</td><td>$4.75</td><td>+$24 on the full position</td></tr></tbody></table></div>\n<h2>5. BAD example: the weak-volume bounce trap</h2>\n<svg viewBox=\"0 0 640 398\" role=\"img\" aria-label=\"BAD: heavy red dump → weak green bounce (tiny volume, MACD red) → flush through VWAP (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">BAD: heavy red dump → weak green bounce (tiny volume, MACD red) → flush through VWAP</text><text x=\"14\" y=\"394\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"570\" y1=\"207.6\" y2=\"207.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"210.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">3.80</text><line x1=\"10\" x2=\"570\" y1=\"166.8\" y2=\"166.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"169.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"570\" y1=\"125.9\" y2=\"125.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"128.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"570\" y1=\"85.1\" y2=\"85.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"88.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"570\" y1=\"44.2\" y2=\"44.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"47.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"20.4\" x2=\"20.4\" y1=\"142.3\" y2=\"177.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"13.7\" y=\"146.3\" width=\"13.3\" height=\"24.5\" style=\"fill:var(--down)\"/><rect x=\"13.7\" y=\"251.5\" width=\"13.3\" height=\"18.5\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"41.1\" x2=\"41.1\" y1=\"166.8\" y2=\"197.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"34.5\" y=\"170.8\" width=\"13.3\" height=\"20.4\" style=\"fill:var(--down)\"/><rect x=\"34.5\" y=\"253.8\" width=\"13.3\" height=\"16.2\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"61.9\" x2=\"61.9\" y1=\"187.2\" y2=\"207.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"55.2\" y=\"191.3\" width=\"13.3\" height=\"12.3\" style=\"fill:var(--down)\"/><rect x=\"55.2\" y=\"258.4\" width=\"13.3\" height=\"11.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"82.6\" x2=\"82.6\" y1=\"189.2\" y2=\"207.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"76.0\" y=\"193.3\" width=\"13.3\" height=\"10.2\" style=\"fill:var(--up)\"/><rect x=\"76.0\" y=\"263.1\" width=\"13.3\" height=\"6.9\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"103.3\" x2=\"103.3\" y1=\"189.2\" y2=\"203.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"96.7\" y=\"193.3\" width=\"13.3\" height=\"6.1\" style=\"fill:var(--down)\"/><rect x=\"96.7\" y=\"264.4\" width=\"13.3\" height=\"5.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"124.1\" x2=\"124.1\" y1=\"193.3\" y2=\"203.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"117.4\" y=\"197.4\" width=\"13.3\" height=\"2.0\" style=\"fill:var(--up)\"/><rect x=\"117.4\" y=\"266.3\" width=\"13.3\" height=\"3.7\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"144.8\" x2=\"144.8\" y1=\"193.3\" y2=\"203.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"138.2\" y=\"197.4\" width=\"13.3\" height=\"2.0\" style=\"fill:var(--down)\"/><rect x=\"138.2\" y=\"267.2\" width=\"13.3\" height=\"2.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"165.6\" x2=\"165.6\" y1=\"195.3\" y2=\"203.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"158.9\" y=\"197.4\" width=\"13.3\" height=\"2.0\" style=\"fill:var(--up)\"/><rect x=\"158.9\" y=\"267.2\" width=\"13.3\" height=\"2.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"186.3\" x2=\"186.3\" y1=\"146.3\" y2=\"199.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"179.7\" y=\"152.5\" width=\"13.3\" height=\"44.9\" style=\"fill:var(--up)\"/><rect x=\"179.7\" y=\"249.2\" width=\"13.3\" height=\"20.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"207.0\" x2=\"207.0\" y1=\"91.2\" y2=\"156.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"200.4\" y=\"99.4\" width=\"13.3\" height=\"53.1\" style=\"fill:var(--up)\"/><rect x=\"200.4\" y=\"242.2\" width=\"13.3\" height=\"27.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"227.8\" x2=\"227.8\" y1=\"52.4\" y2=\"103.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"221.1\" y=\"62.6\" width=\"13.3\" height=\"36.8\" style=\"fill:var(--up)\"/><rect x=\"221.1\" y=\"245.9\" width=\"13.3\" height=\"24.1\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"248.5\" x2=\"248.5\" y1=\"58.5\" y2=\"91.2\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"241.9\" y=\"62.6\" width=\"13.3\" height=\"24.5\" style=\"fill:var(--down)\"/><rect x=\"241.9\" y=\"226.0\" width=\"13.3\" height=\"44.0\" style=\"fill:var(--down);fill-opacity:0.9\"/><line x1=\"269.3\" x2=\"269.3\" y1=\"83.0\" y2=\"113.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"262.6\" y=\"87.1\" width=\"13.3\" height=\"20.4\" style=\"fill:var(--down)\"/><rect x=\"262.6\" y=\"230.6\" width=\"13.3\" height=\"39.4\" style=\"fill:var(--down);fill-opacity:0.9\"/><line x1=\"290.0\" x2=\"290.0\" y1=\"103.5\" y2=\"128.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"283.4\" y=\"107.5\" width=\"13.3\" height=\"16.3\" style=\"fill:var(--down)\"/><rect x=\"283.4\" y=\"241.3\" width=\"13.3\" height=\"28.7\" style=\"fill:var(--down);fill-opacity:0.9\"/><line x1=\"310.7\" x2=\"310.7\" y1=\"119.8\" y2=\"138.2\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"304.1\" y=\"123.9\" width=\"13.3\" height=\"10.2\" style=\"fill:var(--down)\"/><rect x=\"304.1\" y=\"251.5\" width=\"13.3\" height=\"18.5\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"331.5\" x2=\"331.5\" y1=\"130.0\" y2=\"146.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"324.8\" y=\"134.1\" width=\"13.3\" height=\"8.2\" style=\"fill:var(--down)\"/><rect x=\"324.8\" y=\"257.0\" width=\"13.3\" height=\"13.0\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"352.2\" x2=\"352.2\" y1=\"138.2\" y2=\"152.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"345.6\" y=\"142.3\" width=\"13.3\" height=\"6.1\" style=\"fill:var(--down)\"/><rect x=\"345.6\" y=\"260.7\" width=\"13.3\" height=\"9.3\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"373.0\" x2=\"373.0\" y1=\"144.3\" y2=\"156.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"366.3\" y=\"148.4\" width=\"13.3\" height=\"4.1\" style=\"fill:var(--down)\"/><rect x=\"366.3\" y=\"263.1\" width=\"13.3\" height=\"6.9\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"393.7\" x2=\"393.7\" y1=\"150.4\" y2=\"160.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"387.1\" y=\"152.5\" width=\"13.3\" height=\"4.1\" style=\"fill:var(--down)\"/><rect x=\"387.1\" y=\"264.4\" width=\"13.3\" height=\"5.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"414.4\" x2=\"414.4\" y1=\"152.5\" y2=\"162.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"407.8\" y=\"156.5\" width=\"13.3\" height=\"2.0\" style=\"fill:var(--down)\"/><rect x=\"407.8\" y=\"265.4\" width=\"13.3\" height=\"4.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"435.2\" x2=\"435.2\" y1=\"146.3\" y2=\"160.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"428.5\" y=\"148.4\" width=\"13.3\" height=\"10.2\" style=\"fill:var(--up)\"/><rect x=\"428.5\" y=\"264.4\" width=\"13.3\" height=\"5.6\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"455.9\" x2=\"455.9\" y1=\"134.1\" y2=\"150.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"449.3\" y=\"138.2\" width=\"13.3\" height=\"10.2\" style=\"fill:var(--up)\"/><rect x=\"449.3\" y=\"265.4\" width=\"13.3\" height=\"4.6\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"476.7\" x2=\"476.7\" y1=\"121.8\" y2=\"140.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"470.0\" y=\"128.0\" width=\"13.3\" height=\"10.2\" style=\"fill:var(--up)\"/><rect x=\"470.0\" y=\"265.8\" width=\"13.3\" height=\"4.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"497.4\" x2=\"497.4\" y1=\"123.9\" y2=\"142.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"490.8\" y=\"128.0\" width=\"13.3\" height=\"10.2\" style=\"fill:var(--down)\"/><rect x=\"490.8\" y=\"255.2\" width=\"13.3\" height=\"14.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"518.1\" x2=\"518.1\" y1=\"134.1\" y2=\"162.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"511.5\" y=\"138.2\" width=\"13.3\" height=\"18.4\" style=\"fill:var(--down)\"/><rect x=\"511.5\" y=\"241.3\" width=\"13.3\" height=\"28.7\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"538.9\" x2=\"538.9\" y1=\"152.5\" y2=\"181.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"532.3\" y=\"156.5\" width=\"13.3\" height=\"18.4\" style=\"fill:var(--down)\"/><rect x=\"532.3\" y=\"245.9\" width=\"13.3\" height=\"24.1\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"559.6\" x2=\"559.6\" y1=\"170.8\" y2=\"193.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"553.0\" y=\"174.9\" width=\"13.3\" height=\"12.3\" style=\"fill:var(--down)\"/><rect x=\"553.0\" y=\"253.3\" width=\"13.3\" height=\"16.7\" style=\"fill:var(--down);fill-opacity:0.4\"/><text x=\"576\" y=\"268\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"20.4,163.3 41.1,173.5 61.9,180.0 82.6,182.2 103.3,183.6 124.1,184.5 144.8,185.1 165.6,185.6 186.3,181.0 207.0,165.5 227.8,149.6 248.5,132.8 269.3,127.3 290.0,126.3 310.7,126.6 331.5,127.2 352.2,127.8 373.0,128.3 393.7,128.8 414.4,129.3 435.2,129.7 455.9,129.8 476.7,129.8 497.4,130.0 518.1,131.7 538.9,134.0 559.6,136.0\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"564.6\" y=\"132.0\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><line x1=\"10\" x2=\"570\" y1=\"350.0\" y2=\"350.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"576\" y=\"330\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"15.2\" y=\"350.0\" width=\"10.4\" height=\"1.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"35.9\" y=\"350.0\" width=\"10.4\" height=\"2.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"56.7\" y=\"350.0\" width=\"10.4\" height=\"4.3\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"77.4\" y=\"350.0\" width=\"10.4\" height=\"4.5\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"98.1\" y=\"350.0\" width=\"10.4\" height=\"5.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"118.9\" y=\"350.0\" width=\"10.4\" height=\"4.8\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"139.6\" y=\"350.0\" width=\"10.4\" height=\"4.6\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"160.4\" y=\"350.0\" width=\"10.4\" height=\"4.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"181.1\" y=\"348.9\" width=\"10.4\" height=\"1.1\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"201.9\" y=\"340.6\" width=\"10.4\" height=\"9.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"222.6\" y=\"332.2\" width=\"10.4\" height=\"17.8\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"243.3\" y=\"330.3\" width=\"10.4\" height=\"19.7\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"264.1\" y=\"332.2\" width=\"10.4\" height=\"17.8\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"284.8\" y=\"335.9\" width=\"10.4\" height=\"14.1\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"305.6\" y=\"340.1\" width=\"10.4\" height=\"9.9\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"326.3\" y=\"344.2\" width=\"10.4\" height=\"5.8\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"347.0\" y=\"347.8\" width=\"10.4\" height=\"2.2\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"367.8\" y=\"350.0\" width=\"10.4\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"388.5\" y=\"350.0\" width=\"10.4\" height=\"3.1\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"409.3\" y=\"350.0\" width=\"10.4\" height=\"4.8\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"430.0\" y=\"350.0\" width=\"10.4\" height=\"4.7\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"450.7\" y=\"350.0\" width=\"10.4\" height=\"3.5\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"471.5\" y=\"350.0\" width=\"10.4\" height=\"1.8\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"492.2\" y=\"350.0\" width=\"10.4\" height=\"1.7\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"513.0\" y=\"350.0\" width=\"10.4\" height=\"3.4\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"533.7\" y=\"350.0\" width=\"10.4\" height=\"6.2\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"554.4\" y=\"350.0\" width=\"10.4\" height=\"8.9\" style=\"fill:#c2253f;fill-opacity:.95\"/><polyline points=\"20.4,350.0 41.1,352.5 61.9,355.9 82.6,357.3 103.3,359.0 124.1,360.0 144.8,360.9 165.6,361.3 186.3,355.9 207.0,345.2 227.8,332.4 248.5,325.6 269.3,323.0 290.0,323.3 310.7,325.0 331.5,327.7 352.2,330.7 373.0,333.9 393.7,337.0 414.4,339.8 435.2,340.9 455.9,340.7 476.7,339.3 497.4,339.6 518.1,342.2 538.9,346.6 559.6,351.5\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"20.4,350.0 41.1,350.5 61.9,351.6 82.6,352.7 103.3,354.0 124.1,355.2 144.8,356.3 165.6,357.3 186.3,357.0 207.0,354.7 227.8,350.2 248.5,345.3 269.3,340.8 290.0,337.3 310.7,334.9 331.5,333.4 352.2,332.9 373.0,333.1 393.7,333.9 414.4,335.1 435.2,336.2 455.9,337.1 476.7,337.6 497.4,338.0 518.1,338.8 538.9,340.4 559.6,342.6\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><circle cx=\"455.9\" cy=\"127.1\" r=\"3\" style=\"fill:#f5a524\"/><rect x=\"410.1\" y=\"110.1\" width=\"91.7\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"414.1\" y=\"120.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">TEMPTING BOUNCE</text><circle cx=\"518.1\" cy=\"169.7\" r=\"3\" style=\"fill:var(--down)\"/><rect x=\"450.4\" y=\"172.7\" width=\"119.6\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"454.4\" y=\"182.7\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">FAILS · FLUSHES VWAP</text><rect x=\"220.6\" y=\"272.0\" width=\"97.3\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"224.6\" y=\"282.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">TALL RED = DUMPING</text><line x1=\"269.3\" x2=\"269.3\" y1=\"272.0\" y2=\"232.6\" style=\"stroke:var(--down);stroke-width:1.2\"/><rect x=\"424.6\" y=\"272.0\" width=\"62.6\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"428.6\" y=\"282.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">TINY VOLUME</text><line x1=\"455.9\" x2=\"455.9\" y1=\"272.0\" y2=\"267.4\" style=\"stroke:#f5a524;stroke-width:1.2\"/><rect x=\"385.0\" y=\"288.0\" width=\"141.9\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"389.0\" y=\"298.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">MACD RED: BLUE BELOW ORANGE</text><line x1=\"455.9\" x2=\"455.9\" y1=\"302.0\" y2=\"340.7\" style=\"stroke:var(--down);stroke-width:1.2\"/><circle cx=\"455.9\" cy=\"340.7\" r=\"2.5\" style=\"fill:var(--down)\"/><rect x=\"14\" y=\"26\" width=\"72\" height=\"20\" rx=\"5\" style=\"fill:var(--down)\"/><text x=\"50.0\" y=\"40\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 12px system-ui,sans-serif\">NO BUY</text></svg>\n<ol><li>Price pops, then <strong>dumps on tall red volume</strong>. Sellers are in control.</li><li>Three green candles bounce. Tempting!</li><li>But look down: <strong>tiny volume</strong> (no real buyers) and <strong>MACD red</strong> (blue below orange).</li><li>It fails under the high and <strong>flushes through VWAP</strong>. Green candles alone are not a buy.</li></ol>\n<div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;align-items:start\"><svg viewBox=\"0 0 640 398\" role=\"img\" aria-label=\"GOOD: light pullback above VWAP → first green breaks $4.50 on tall green volume (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">GOOD: light pullback above VWAP → first green breaks $4.50 on tall green volume</text><text x=\"14\" y=\"394\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"570\" y1=\"207.6\" y2=\"207.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"210.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"570\" y1=\"153.7\" y2=\"153.7\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"156.7\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.50</text><line x1=\"10\" x2=\"570\" y1=\"99.8\" y2=\"99.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"102.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"10\" x2=\"570\" y1=\"45.9\" y2=\"45.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"48.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.50</text><line x1=\"21.2\" x2=\"21.2\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"14.0\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"14.0\" y=\"267.8\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"43.6\" x2=\"43.6\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"36.4\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--down)\"/><rect x=\"36.4\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"66.0\" x2=\"66.0\" y1=\"202.2\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"58.8\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"58.8\" y=\"267.8\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"88.4\" x2=\"88.4\" y1=\"203.3\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"81.2\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"81.2\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"110.8\" x2=\"110.8\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"103.6\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--down)\"/><rect x=\"103.6\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"133.2\" x2=\"133.2\" y1=\"202.2\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"126.0\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"126.0\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"155.6\" x2=\"155.6\" y1=\"187.1\" y2=\"205.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"148.4\" y=\"189.3\" width=\"14.3\" height=\"15.1\" style=\"fill:var(--up)\"/><rect x=\"148.4\" y=\"253.5\" width=\"14.3\" height=\"16.5\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"178.0\" x2=\"178.0\" y1=\"168.8\" y2=\"190.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"170.8\" y=\"172.0\" width=\"14.3\" height=\"17.2\" style=\"fill:var(--up)\"/><rect x=\"170.8\" y=\"247.3\" width=\"14.3\" height=\"22.7\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"200.4\" x2=\"200.4\" y1=\"153.7\" y2=\"174.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"193.2\" y=\"156.9\" width=\"14.3\" height=\"15.1\" style=\"fill:var(--up)\"/><rect x=\"193.2\" y=\"249.8\" width=\"14.3\" height=\"20.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"222.8\" x2=\"222.8\" y1=\"142.9\" y2=\"158.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"215.6\" y=\"148.3\" width=\"14.3\" height=\"8.6\" style=\"fill:var(--up)\"/><rect x=\"215.6\" y=\"253.5\" width=\"14.3\" height=\"16.5\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"245.2\" x2=\"245.2\" y1=\"147.2\" y2=\"155.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"238.0\" y=\"148.3\" width=\"14.3\" height=\"6.5\" style=\"fill:var(--down)\"/><rect x=\"238.0\" y=\"263.4\" width=\"14.3\" height=\"6.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"267.6\" x2=\"267.6\" y1=\"153.7\" y2=\"162.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"260.4\" y=\"154.8\" width=\"14.3\" height=\"5.4\" style=\"fill:var(--down)\"/><rect x=\"260.4\" y=\"265.6\" width=\"14.3\" height=\"4.4\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"290.0\" x2=\"290.0\" y1=\"153.7\" y2=\"164.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"282.8\" y=\"160.2\" width=\"14.3\" height=\"3.2\" style=\"fill:var(--down)\"/><rect x=\"282.8\" y=\"266.7\" width=\"14.3\" height=\"3.3\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"312.4\" x2=\"312.4\" y1=\"147.2\" y2=\"164.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"305.2\" y=\"149.4\" width=\"14.3\" height=\"14.0\" style=\"fill:var(--up)\"/><rect x=\"305.2\" y=\"248.7\" width=\"14.3\" height=\"21.3\" style=\"fill:var(--up);fill-opacity:0.9\"/><line x1=\"334.8\" x2=\"334.8\" y1=\"136.5\" y2=\"150.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"327.6\" y=\"139.7\" width=\"14.3\" height=\"9.7\" style=\"fill:var(--up)\"/><rect x=\"327.6\" y=\"248.0\" width=\"14.3\" height=\"22.0\" style=\"fill:var(--up);fill-opacity:0.9\"/><text x=\"576\" y=\"268\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"21.2,204.7 43.6,204.9 66.0,204.7 88.4,204.7 110.8,204.8 133.2,204.7 155.6,198.4 178.0,188.9 200.4,181.2 222.8,175.2 245.2,173.7 267.6,173.0 290.0,172.6 312.4,169.3 334.8,165.2\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"339.8\" y=\"161.2\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><line x1=\"10\" x2=\"570\" y1=\"350.0\" y2=\"350.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"576\" y=\"330\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"15.6\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"38.0\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"60.4\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"82.8\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"105.2\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"127.6\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"150.0\" y=\"349.1\" width=\"11.2\" height=\"1.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"172.4\" y=\"347.5\" width=\"11.2\" height=\"2.5\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"194.8\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"217.2\" y=\"344.2\" width=\"11.2\" height=\"5.8\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"239.6\" y=\"344.1\" width=\"11.2\" height=\"5.9\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"262.0\" y=\"344.7\" width=\"11.2\" height=\"5.3\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"284.4\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"306.8\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"329.2\" y=\"345.3\" width=\"11.2\" height=\"4.7\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><polyline points=\"21.2,350.0 43.6,350.1 66.0,350.1 88.4,350.0 110.8,350.1 133.2,350.1 155.6,348.9 178.0,346.6 200.4,343.7 222.8,340.9 245.2,339.2 267.6,338.5 290.0,338.3 312.4,337.2 334.8,335.7\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"21.2,350.0 43.6,350.0 66.0,350.0 88.4,350.0 110.8,350.0 133.2,350.1 155.6,349.8 178.0,349.2 200.4,348.1 222.8,346.7 245.2,345.2 267.6,343.8 290.0,342.7 312.4,341.6 334.8,340.4\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><line x1=\"10\" x2=\"570\" y1=\"152.6\" y2=\"152.6\" style=\"stroke:var(--up);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"573\" y=\"145.6\" width=\"56\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"577\" y=\"155.6\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">BUY 4.51</text><line x1=\"10\" x2=\"570\" y1=\"165.6\" y2=\"165.6\" style=\"stroke:var(--down);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"573\" y=\"161.6\" width=\"62\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"577\" y=\"171.6\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">STOP 4.39</text><line x1=\"10\" x2=\"570\" y1=\"126.8\" y2=\"126.8\" style=\"stroke:var(--acc);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"573\" y=\"119.8\" width=\"68\" height=\"14\" rx=\"3\" style=\"fill:var(--acc)\"/><text x=\"577\" y=\"129.8\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">2:1 = 4.75</text><circle cx=\"312.4\" cy=\"171.5\" r=\"3\" style=\"fill:var(--up)\"/><rect x=\"294.4\" y=\"174.5\" width=\"35.9\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"298.4\" y=\"184.5\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">ENTRY</text><rect x=\"206.6\" y=\"272.0\" width=\"122.1\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"210.6\" y=\"282.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">PULLBACK · TINY RED VOL</text><line x1=\"267.6\" x2=\"267.6\" y1=\"272.0\" y2=\"267.6\" style=\"stroke:#f5a524;stroke-width:1.2\"/><rect x=\"273.7\" y=\"288.0\" width=\"77.4\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"277.7\" y=\"298.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">TALL GREEN VOL</text><line x1=\"312.4\" x2=\"312.4\" y1=\"272.0\" y2=\"250.7\" style=\"stroke:var(--up);stroke-width:1.2\"/><rect x=\"206.6\" y=\"288.0\" width=\"122.1\" height=\"14\" rx=\"3\" style=\"fill:var(--acc)\"/><text x=\"210.6\" y=\"298.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">MACD OPEN · LIGHT GREEN</text><line x1=\"267.6\" x2=\"267.6\" y1=\"302.0\" y2=\"338.5\" style=\"stroke:var(--acc);stroke-width:1.2\"/><circle cx=\"267.6\" cy=\"338.5\" r=\"2.5\" style=\"fill:var(--acc)\"/><rect x=\"268.7\" y=\"304.0\" width=\"87.4\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"272.7\" y=\"314.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">DARK GREEN AGAIN</text><line x1=\"312.4\" x2=\"312.4\" y1=\"318.0\" y2=\"318.0\" style=\"stroke:var(--up);stroke-width:1\"/><line x1=\"312.4\" x2=\"312.4\" y1=\"302.0\" y2=\"337.2\" style=\"stroke:var(--up);stroke-width:1.2\"/><circle cx=\"312.4\" cy=\"337.2\" r=\"2.5\" style=\"fill:var(--up)\"/><rect x=\"14\" y=\"26\" width=\"45\" height=\"20\" rx=\"5\" style=\"fill:var(--up)\"/><text x=\"36.5\" y=\"40\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 12px system-ui,sans-serif\">BUY</text></svg><svg viewBox=\"0 0 640 398\" role=\"img\" aria-label=\"BAD: heavy red dump → weak green bounce (tiny volume, MACD red) → flush through VWAP (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">BAD: heavy red dump → weak green bounce (tiny volume, MACD red) → flush through VWAP</text><text x=\"14\" y=\"394\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"570\" y1=\"207.6\" y2=\"207.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"210.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">3.80</text><line x1=\"10\" x2=\"570\" y1=\"166.8\" y2=\"166.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"169.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"570\" y1=\"125.9\" y2=\"125.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"128.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.20</text><line x1=\"10\" x2=\"570\" y1=\"85.1\" y2=\"85.1\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"88.1\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.40</text><line x1=\"10\" x2=\"570\" y1=\"44.2\" y2=\"44.2\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"47.2\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.60</text><line x1=\"20.4\" x2=\"20.4\" y1=\"142.3\" y2=\"177.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"13.7\" y=\"146.3\" width=\"13.3\" height=\"24.5\" style=\"fill:var(--down)\"/><rect x=\"13.7\" y=\"251.5\" width=\"13.3\" height=\"18.5\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"41.1\" x2=\"41.1\" y1=\"166.8\" y2=\"197.4\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"34.5\" y=\"170.8\" width=\"13.3\" height=\"20.4\" style=\"fill:var(--down)\"/><rect x=\"34.5\" y=\"253.8\" width=\"13.3\" height=\"16.2\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"61.9\" x2=\"61.9\" y1=\"187.2\" y2=\"207.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"55.2\" y=\"191.3\" width=\"13.3\" height=\"12.3\" style=\"fill:var(--down)\"/><rect x=\"55.2\" y=\"258.4\" width=\"13.3\" height=\"11.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"82.6\" x2=\"82.6\" y1=\"189.2\" y2=\"207.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"76.0\" y=\"193.3\" width=\"13.3\" height=\"10.2\" style=\"fill:var(--up)\"/><rect x=\"76.0\" y=\"263.1\" width=\"13.3\" height=\"6.9\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"103.3\" x2=\"103.3\" y1=\"189.2\" y2=\"203.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"96.7\" y=\"193.3\" width=\"13.3\" height=\"6.1\" style=\"fill:var(--down)\"/><rect x=\"96.7\" y=\"264.4\" width=\"13.3\" height=\"5.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"124.1\" x2=\"124.1\" y1=\"193.3\" y2=\"203.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"117.4\" y=\"197.4\" width=\"13.3\" height=\"2.0\" style=\"fill:var(--up)\"/><rect x=\"117.4\" y=\"266.3\" width=\"13.3\" height=\"3.7\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"144.8\" x2=\"144.8\" y1=\"193.3\" y2=\"203.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"138.2\" y=\"197.4\" width=\"13.3\" height=\"2.0\" style=\"fill:var(--down)\"/><rect x=\"138.2\" y=\"267.2\" width=\"13.3\" height=\"2.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"165.6\" x2=\"165.6\" y1=\"195.3\" y2=\"203.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"158.9\" y=\"197.4\" width=\"13.3\" height=\"2.0\" style=\"fill:var(--up)\"/><rect x=\"158.9\" y=\"267.2\" width=\"13.3\" height=\"2.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"186.3\" x2=\"186.3\" y1=\"146.3\" y2=\"199.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"179.7\" y=\"152.5\" width=\"13.3\" height=\"44.9\" style=\"fill:var(--up)\"/><rect x=\"179.7\" y=\"249.2\" width=\"13.3\" height=\"20.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"207.0\" x2=\"207.0\" y1=\"91.2\" y2=\"156.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"200.4\" y=\"99.4\" width=\"13.3\" height=\"53.1\" style=\"fill:var(--up)\"/><rect x=\"200.4\" y=\"242.2\" width=\"13.3\" height=\"27.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"227.8\" x2=\"227.8\" y1=\"52.4\" y2=\"103.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"221.1\" y=\"62.6\" width=\"13.3\" height=\"36.8\" style=\"fill:var(--up)\"/><rect x=\"221.1\" y=\"245.9\" width=\"13.3\" height=\"24.1\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"248.5\" x2=\"248.5\" y1=\"58.5\" y2=\"91.2\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"241.9\" y=\"62.6\" width=\"13.3\" height=\"24.5\" style=\"fill:var(--down)\"/><rect x=\"241.9\" y=\"226.0\" width=\"13.3\" height=\"44.0\" style=\"fill:var(--down);fill-opacity:0.9\"/><line x1=\"269.3\" x2=\"269.3\" y1=\"83.0\" y2=\"113.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"262.6\" y=\"87.1\" width=\"13.3\" height=\"20.4\" style=\"fill:var(--down)\"/><rect x=\"262.6\" y=\"230.6\" width=\"13.3\" height=\"39.4\" style=\"fill:var(--down);fill-opacity:0.9\"/><line x1=\"290.0\" x2=\"290.0\" y1=\"103.5\" y2=\"128.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"283.4\" y=\"107.5\" width=\"13.3\" height=\"16.3\" style=\"fill:var(--down)\"/><rect x=\"283.4\" y=\"241.3\" width=\"13.3\" height=\"28.7\" style=\"fill:var(--down);fill-opacity:0.9\"/><line x1=\"310.7\" x2=\"310.7\" y1=\"119.8\" y2=\"138.2\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"304.1\" y=\"123.9\" width=\"13.3\" height=\"10.2\" style=\"fill:var(--down)\"/><rect x=\"304.1\" y=\"251.5\" width=\"13.3\" height=\"18.5\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"331.5\" x2=\"331.5\" y1=\"130.0\" y2=\"146.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"324.8\" y=\"134.1\" width=\"13.3\" height=\"8.2\" style=\"fill:var(--down)\"/><rect x=\"324.8\" y=\"257.0\" width=\"13.3\" height=\"13.0\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"352.2\" x2=\"352.2\" y1=\"138.2\" y2=\"152.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"345.6\" y=\"142.3\" width=\"13.3\" height=\"6.1\" style=\"fill:var(--down)\"/><rect x=\"345.6\" y=\"260.7\" width=\"13.3\" height=\"9.3\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"373.0\" x2=\"373.0\" y1=\"144.3\" y2=\"156.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"366.3\" y=\"148.4\" width=\"13.3\" height=\"4.1\" style=\"fill:var(--down)\"/><rect x=\"366.3\" y=\"263.1\" width=\"13.3\" height=\"6.9\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"393.7\" x2=\"393.7\" y1=\"150.4\" y2=\"160.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"387.1\" y=\"152.5\" width=\"13.3\" height=\"4.1\" style=\"fill:var(--down)\"/><rect x=\"387.1\" y=\"264.4\" width=\"13.3\" height=\"5.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"414.4\" x2=\"414.4\" y1=\"152.5\" y2=\"162.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"407.8\" y=\"156.5\" width=\"13.3\" height=\"2.0\" style=\"fill:var(--down)\"/><rect x=\"407.8\" y=\"265.4\" width=\"13.3\" height=\"4.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"435.2\" x2=\"435.2\" y1=\"146.3\" y2=\"160.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"428.5\" y=\"148.4\" width=\"13.3\" height=\"10.2\" style=\"fill:var(--up)\"/><rect x=\"428.5\" y=\"264.4\" width=\"13.3\" height=\"5.6\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"455.9\" x2=\"455.9\" y1=\"134.1\" y2=\"150.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"449.3\" y=\"138.2\" width=\"13.3\" height=\"10.2\" style=\"fill:var(--up)\"/><rect x=\"449.3\" y=\"265.4\" width=\"13.3\" height=\"4.6\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"476.7\" x2=\"476.7\" y1=\"121.8\" y2=\"140.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"470.0\" y=\"128.0\" width=\"13.3\" height=\"10.2\" style=\"fill:var(--up)\"/><rect x=\"470.0\" y=\"265.8\" width=\"13.3\" height=\"4.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"497.4\" x2=\"497.4\" y1=\"123.9\" y2=\"142.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"490.8\" y=\"128.0\" width=\"13.3\" height=\"10.2\" style=\"fill:var(--down)\"/><rect x=\"490.8\" y=\"255.2\" width=\"13.3\" height=\"14.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"518.1\" x2=\"518.1\" y1=\"134.1\" y2=\"162.7\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"511.5\" y=\"138.2\" width=\"13.3\" height=\"18.4\" style=\"fill:var(--down)\"/><rect x=\"511.5\" y=\"241.3\" width=\"13.3\" height=\"28.7\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"538.9\" x2=\"538.9\" y1=\"152.5\" y2=\"181.0\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"532.3\" y=\"156.5\" width=\"13.3\" height=\"18.4\" style=\"fill:var(--down)\"/><rect x=\"532.3\" y=\"245.9\" width=\"13.3\" height=\"24.1\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"559.6\" x2=\"559.6\" y1=\"170.8\" y2=\"193.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"553.0\" y=\"174.9\" width=\"13.3\" height=\"12.3\" style=\"fill:var(--down)\"/><rect x=\"553.0\" y=\"253.3\" width=\"13.3\" height=\"16.7\" style=\"fill:var(--down);fill-opacity:0.4\"/><text x=\"576\" y=\"268\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"20.4,163.3 41.1,173.5 61.9,180.0 82.6,182.2 103.3,183.6 124.1,184.5 144.8,185.1 165.6,185.6 186.3,181.0 207.0,165.5 227.8,149.6 248.5,132.8 269.3,127.3 290.0,126.3 310.7,126.6 331.5,127.2 352.2,127.8 373.0,128.3 393.7,128.8 414.4,129.3 435.2,129.7 455.9,129.8 476.7,129.8 497.4,130.0 518.1,131.7 538.9,134.0 559.6,136.0\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"564.6\" y=\"132.0\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><line x1=\"10\" x2=\"570\" y1=\"350.0\" y2=\"350.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"576\" y=\"330\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"15.2\" y=\"350.0\" width=\"10.4\" height=\"1.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"35.9\" y=\"350.0\" width=\"10.4\" height=\"2.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"56.7\" y=\"350.0\" width=\"10.4\" height=\"4.3\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"77.4\" y=\"350.0\" width=\"10.4\" height=\"4.5\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"98.1\" y=\"350.0\" width=\"10.4\" height=\"5.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"118.9\" y=\"350.0\" width=\"10.4\" height=\"4.8\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"139.6\" y=\"350.0\" width=\"10.4\" height=\"4.6\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"160.4\" y=\"350.0\" width=\"10.4\" height=\"4.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"181.1\" y=\"348.9\" width=\"10.4\" height=\"1.1\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"201.9\" y=\"340.6\" width=\"10.4\" height=\"9.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"222.6\" y=\"332.2\" width=\"10.4\" height=\"17.8\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"243.3\" y=\"330.3\" width=\"10.4\" height=\"19.7\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"264.1\" y=\"332.2\" width=\"10.4\" height=\"17.8\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"284.8\" y=\"335.9\" width=\"10.4\" height=\"14.1\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"305.6\" y=\"340.1\" width=\"10.4\" height=\"9.9\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"326.3\" y=\"344.2\" width=\"10.4\" height=\"5.8\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"347.0\" y=\"347.8\" width=\"10.4\" height=\"2.2\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"367.8\" y=\"350.0\" width=\"10.4\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"388.5\" y=\"350.0\" width=\"10.4\" height=\"3.1\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"409.3\" y=\"350.0\" width=\"10.4\" height=\"4.8\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"430.0\" y=\"350.0\" width=\"10.4\" height=\"4.7\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"450.7\" y=\"350.0\" width=\"10.4\" height=\"3.5\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"471.5\" y=\"350.0\" width=\"10.4\" height=\"1.8\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"492.2\" y=\"350.0\" width=\"10.4\" height=\"1.7\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"513.0\" y=\"350.0\" width=\"10.4\" height=\"3.4\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"533.7\" y=\"350.0\" width=\"10.4\" height=\"6.2\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"554.4\" y=\"350.0\" width=\"10.4\" height=\"8.9\" style=\"fill:#c2253f;fill-opacity:.95\"/><polyline points=\"20.4,350.0 41.1,352.5 61.9,355.9 82.6,357.3 103.3,359.0 124.1,360.0 144.8,360.9 165.6,361.3 186.3,355.9 207.0,345.2 227.8,332.4 248.5,325.6 269.3,323.0 290.0,323.3 310.7,325.0 331.5,327.7 352.2,330.7 373.0,333.9 393.7,337.0 414.4,339.8 435.2,340.9 455.9,340.7 476.7,339.3 497.4,339.6 518.1,342.2 538.9,346.6 559.6,351.5\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"20.4,350.0 41.1,350.5 61.9,351.6 82.6,352.7 103.3,354.0 124.1,355.2 144.8,356.3 165.6,357.3 186.3,357.0 207.0,354.7 227.8,350.2 248.5,345.3 269.3,340.8 290.0,337.3 310.7,334.9 331.5,333.4 352.2,332.9 373.0,333.1 393.7,333.9 414.4,335.1 435.2,336.2 455.9,337.1 476.7,337.6 497.4,338.0 518.1,338.8 538.9,340.4 559.6,342.6\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><circle cx=\"455.9\" cy=\"127.1\" r=\"3\" style=\"fill:#f5a524\"/><rect x=\"410.1\" y=\"110.1\" width=\"91.7\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"414.1\" y=\"120.1\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">TEMPTING BOUNCE</text><circle cx=\"518.1\" cy=\"169.7\" r=\"3\" style=\"fill:var(--down)\"/><rect x=\"450.4\" y=\"172.7\" width=\"119.6\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"454.4\" y=\"182.7\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">FAILS · FLUSHES VWAP</text><rect x=\"220.6\" y=\"272.0\" width=\"97.3\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"224.6\" y=\"282.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">TALL RED = DUMPING</text><line x1=\"269.3\" x2=\"269.3\" y1=\"272.0\" y2=\"232.6\" style=\"stroke:var(--down);stroke-width:1.2\"/><rect x=\"424.6\" y=\"272.0\" width=\"62.6\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"428.6\" y=\"282.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">TINY VOLUME</text><line x1=\"455.9\" x2=\"455.9\" y1=\"272.0\" y2=\"267.4\" style=\"stroke:#f5a524;stroke-width:1.2\"/><rect x=\"385.0\" y=\"288.0\" width=\"141.9\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"389.0\" y=\"298.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">MACD RED: BLUE BELOW ORANGE</text><line x1=\"455.9\" x2=\"455.9\" y1=\"302.0\" y2=\"340.7\" style=\"stroke:var(--down);stroke-width:1.2\"/><circle cx=\"455.9\" cy=\"340.7\" r=\"2.5\" style=\"fill:var(--down)\"/><rect x=\"14\" y=\"26\" width=\"72\" height=\"20\" rx=\"5\" style=\"fill:var(--down)\"/><text x=\"50.0\" y=\"40\" text-anchor=\"middle\" style=\"fill:#06101c;font:800 12px system-ui,sans-serif\">NO BUY</text></svg></div>\n<h2>6. When to sell</h2>\n<svg viewBox=\"0 0 640 398\" role=\"img\" aria-label=\"SELL: topping wick on a giant volume spike → first red close as MACD fades (illustration)\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:10px 0;background:var(--s2);border-radius:12px\"><text x=\"14\" y=\"20\" style=\"fill:var(--ink);font:600 12px system-ui,sans-serif\">SELL: topping wick on a giant volume spike → first red close as MACD fades</text><text x=\"14\" y=\"394\" style=\"fill:var(--ink-3);font:500 8px system-ui,sans-serif\">ILLUSTRATION · NOT REAL DATA · STOCK SCHOOL</text><line x1=\"10\" x2=\"570\" y1=\"207.6\" y2=\"207.6\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"210.6\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.00</text><line x1=\"10\" x2=\"570\" y1=\"153.7\" y2=\"153.7\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"156.7\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">4.50</text><line x1=\"10\" x2=\"570\" y1=\"99.8\" y2=\"99.8\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"102.8\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.00</text><line x1=\"10\" x2=\"570\" y1=\"45.9\" y2=\"45.9\" style=\"stroke:var(--ink-3);stroke-opacity:.18\"/><text x=\"576\" y=\"48.9\" style=\"fill:var(--ink-3);font:500 9px ui-monospace,monospace\">5.50</text><line x1=\"21.2\" x2=\"21.2\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"14.0\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"14.0\" y=\"267.8\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"43.6\" x2=\"43.6\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"36.4\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--down)\"/><rect x=\"36.4\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"66.0\" x2=\"66.0\" y1=\"202.2\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"58.8\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"58.8\" y=\"267.8\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"88.4\" x2=\"88.4\" y1=\"203.3\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"81.2\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"81.2\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"110.8\" x2=\"110.8\" y1=\"202.2\" y2=\"207.6\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"103.6\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--down)\"/><rect x=\"103.6\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"133.2\" x2=\"133.2\" y1=\"202.2\" y2=\"206.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"126.0\" y=\"204.4\" width=\"14.3\" height=\"1.5\" style=\"fill:var(--up)\"/><rect x=\"126.0\" y=\"268.2\" width=\"14.3\" height=\"1.8\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"155.6\" x2=\"155.6\" y1=\"187.1\" y2=\"205.4\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"148.4\" y=\"189.3\" width=\"14.3\" height=\"15.1\" style=\"fill:var(--up)\"/><rect x=\"148.4\" y=\"253.5\" width=\"14.3\" height=\"16.5\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"178.0\" x2=\"178.0\" y1=\"168.8\" y2=\"190.3\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"170.8\" y=\"172.0\" width=\"14.3\" height=\"17.2\" style=\"fill:var(--up)\"/><rect x=\"170.8\" y=\"247.3\" width=\"14.3\" height=\"22.7\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"200.4\" x2=\"200.4\" y1=\"153.7\" y2=\"174.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"193.2\" y=\"156.9\" width=\"14.3\" height=\"15.1\" style=\"fill:var(--up)\"/><rect x=\"193.2\" y=\"249.8\" width=\"14.3\" height=\"20.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"222.8\" x2=\"222.8\" y1=\"142.9\" y2=\"158.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"215.6\" y=\"148.3\" width=\"14.3\" height=\"8.6\" style=\"fill:var(--up)\"/><rect x=\"215.6\" y=\"253.5\" width=\"14.3\" height=\"16.5\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"245.2\" x2=\"245.2\" y1=\"147.2\" y2=\"155.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"238.0\" y=\"148.3\" width=\"14.3\" height=\"6.5\" style=\"fill:var(--down)\"/><rect x=\"238.0\" y=\"263.4\" width=\"14.3\" height=\"6.6\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"267.6\" x2=\"267.6\" y1=\"153.7\" y2=\"162.3\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"260.4\" y=\"154.8\" width=\"14.3\" height=\"5.4\" style=\"fill:var(--down)\"/><rect x=\"260.4\" y=\"265.6\" width=\"14.3\" height=\"4.4\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"290.0\" x2=\"290.0\" y1=\"153.7\" y2=\"164.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"282.8\" y=\"160.2\" width=\"14.3\" height=\"3.2\" style=\"fill:var(--down)\"/><rect x=\"282.8\" y=\"266.7\" width=\"14.3\" height=\"3.3\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"312.4\" x2=\"312.4\" y1=\"147.2\" y2=\"164.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"305.2\" y=\"149.4\" width=\"14.3\" height=\"14.0\" style=\"fill:var(--up)\"/><rect x=\"305.2\" y=\"248.7\" width=\"14.3\" height=\"21.3\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"334.8\" x2=\"334.8\" y1=\"136.5\" y2=\"150.5\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"327.6\" y=\"139.7\" width=\"14.3\" height=\"9.7\" style=\"fill:var(--up)\"/><rect x=\"327.6\" y=\"248.0\" width=\"14.3\" height=\"22.0\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"357.2\" x2=\"357.2\" y1=\"123.5\" y2=\"141.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"350.0\" y=\"126.8\" width=\"14.3\" height=\"12.9\" style=\"fill:var(--up)\"/><rect x=\"350.0\" y=\"248.7\" width=\"14.3\" height=\"21.3\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"379.6\" x2=\"379.6\" y1=\"110.6\" y2=\"128.9\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"372.4\" y=\"113.8\" width=\"14.3\" height=\"12.9\" style=\"fill:var(--up)\"/><rect x=\"372.4\" y=\"249.8\" width=\"14.3\" height=\"20.2\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"402.0\" x2=\"402.0\" y1=\"99.8\" y2=\"116.0\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"394.8\" y=\"103.1\" width=\"14.3\" height=\"10.8\" style=\"fill:var(--up)\"/><rect x=\"394.8\" y=\"250.9\" width=\"14.3\" height=\"19.1\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"424.4\" x2=\"424.4\" y1=\"90.1\" y2=\"105.2\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"417.2\" y=\"94.4\" width=\"14.3\" height=\"8.6\" style=\"fill:var(--up)\"/><rect x=\"417.2\" y=\"251.7\" width=\"14.3\" height=\"18.3\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"446.8\" x2=\"446.8\" y1=\"84.7\" y2=\"96.6\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"439.6\" y=\"89.1\" width=\"14.3\" height=\"5.4\" style=\"fill:var(--up)\"/><rect x=\"439.6\" y=\"250.9\" width=\"14.3\" height=\"19.1\" style=\"fill:var(--up);fill-opacity:0.4\"/><line x1=\"469.2\" x2=\"469.2\" y1=\"52.4\" y2=\"90.1\" style=\"stroke:var(--up);stroke-width:1.5\"/><rect x=\"462.0\" y=\"86.9\" width=\"14.3\" height=\"2.2\" style=\"fill:var(--up)\"/><rect x=\"462.0\" y=\"226.0\" width=\"14.3\" height=\"44.0\" style=\"fill:var(--up);fill-opacity:0.9\"/><line x1=\"491.6\" x2=\"491.6\" y1=\"84.7\" y2=\"99.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"484.4\" y=\"86.9\" width=\"14.3\" height=\"10.8\" style=\"fill:var(--down)\"/><rect x=\"484.4\" y=\"256.1\" width=\"14.3\" height=\"13.9\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"514.0\" x2=\"514.0\" y1=\"95.5\" y2=\"112.8\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"506.8\" y=\"97.7\" width=\"14.3\" height=\"11.9\" style=\"fill:var(--down)\"/><rect x=\"506.8\" y=\"249.8\" width=\"14.3\" height=\"20.2\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"536.4\" x2=\"536.4\" y1=\"107.4\" y2=\"122.5\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"529.2\" y=\"109.5\" width=\"14.3\" height=\"9.7\" style=\"fill:var(--down)\"/><rect x=\"529.2\" y=\"254.6\" width=\"14.3\" height=\"15.4\" style=\"fill:var(--down);fill-opacity:0.4\"/><line x1=\"558.8\" x2=\"558.8\" y1=\"117.1\" y2=\"128.9\" style=\"stroke:var(--down);stroke-width:1.5\"/><rect x=\"551.6\" y=\"119.2\" width=\"14.3\" height=\"6.5\" style=\"fill:var(--down)\"/><rect x=\"551.6\" y=\"259.0\" width=\"14.3\" height=\"11.0\" style=\"fill:var(--down);fill-opacity:0.4\"/><text x=\"576\" y=\"268\" style=\"fill:var(--ink-3);font:500 8px system-ui\">VOL</text><polyline points=\"21.2,204.7 43.6,204.9 66.0,204.7 88.4,204.7 110.8,204.8 133.2,204.7 155.6,198.4 178.0,188.9 200.4,181.2 222.8,175.2 245.2,173.7 267.6,173.0 290.0,172.6 312.4,169.3 334.8,165.2 357.2,160.8 379.6,156.2 402.0,151.5 424.4,147.0 446.8,142.6 469.2,132.5 491.6,130.7 514.0,129.1 536.4,128.5 558.8,128.4\" style=\"fill:none;stroke:var(--acc);stroke-width:1.6\"/><text x=\"563.8\" y=\"124.4\" style=\"fill:var(--acc);font:700 8px ui-monospace,monospace\">VWAP</text><line x1=\"10\" x2=\"570\" y1=\"350.0\" y2=\"350.0\" style=\"stroke:var(--ink-3);stroke-opacity:.3\"/><text x=\"576\" y=\"330\" style=\"fill:var(--ink-3);font:500 8px system-ui\">MACD</text><rect x=\"15.6\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"38.0\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"60.4\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"82.8\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"105.2\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><rect x=\"127.6\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#ffa3b1;fill-opacity:.95\"/><rect x=\"150.0\" y=\"349.1\" width=\"11.2\" height=\"1.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"172.4\" y=\"347.5\" width=\"11.2\" height=\"2.5\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"194.8\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"217.2\" y=\"344.2\" width=\"11.2\" height=\"5.8\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"239.6\" y=\"344.1\" width=\"11.2\" height=\"5.9\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"262.0\" y=\"344.7\" width=\"11.2\" height=\"5.3\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"284.4\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"306.8\" y=\"345.6\" width=\"11.2\" height=\"4.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"329.2\" y=\"345.3\" width=\"11.2\" height=\"4.7\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"351.6\" y=\"344.6\" width=\"11.2\" height=\"5.4\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"374.0\" y=\"343.8\" width=\"11.2\" height=\"6.2\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"396.4\" y=\"343.0\" width=\"11.2\" height=\"7.0\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"418.8\" y=\"342.5\" width=\"11.2\" height=\"7.5\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"441.2\" y=\"342.4\" width=\"11.2\" height=\"7.6\" style=\"fill:#0e9f6e;fill-opacity:.95\"/><rect x=\"463.6\" y=\"342.8\" width=\"11.2\" height=\"7.2\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"486.0\" y=\"344.2\" width=\"11.2\" height=\"5.8\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"508.4\" y=\"346.4\" width=\"11.2\" height=\"3.6\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"530.8\" y=\"348.7\" width=\"11.2\" height=\"1.3\" style=\"fill:#8ff0c8;fill-opacity:.95\"/><rect x=\"553.2\" y=\"350.0\" width=\"11.2\" height=\"1.0\" style=\"fill:#c2253f;fill-opacity:.95\"/><polyline points=\"21.2,350.0 43.6,350.1 66.0,350.1 88.4,350.0 110.8,350.1 133.2,350.1 155.6,348.9 178.0,346.6 200.4,343.7 222.8,340.9 245.2,339.2 267.6,338.5 290.0,338.3 312.4,337.2 334.8,335.7 357.2,333.7 379.6,331.3 402.0,328.8 424.4,326.5 446.8,324.5 469.2,323.0 491.6,323.0 514.0,324.2 536.4,326.2 558.8,328.6\" style=\"fill:none;stroke:var(--acc);stroke-width:1.4\"/><polyline points=\"21.2,350.0 43.6,350.0 66.0,350.0 88.4,350.0 110.8,350.0 133.2,350.1 155.6,349.8 178.0,349.2 200.4,348.1 222.8,346.7 245.2,345.2 267.6,343.8 290.0,342.7 312.4,341.6 334.8,340.4 357.2,339.1 379.6,337.5 402.0,335.8 424.4,333.9 446.8,332.0 469.2,330.2 491.6,328.8 514.0,327.9 536.4,327.5 558.8,327.8\" style=\"fill:none;stroke:#f5a524;stroke-width:1.4\"/><line x1=\"10\" x2=\"570\" y1=\"152.6\" y2=\"152.6\" style=\"stroke:var(--up);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"573\" y=\"145.6\" width=\"56\" height=\"14\" rx=\"3\" style=\"fill:var(--up)\"/><text x=\"577\" y=\"155.6\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">BUY 4.51</text><line x1=\"10\" x2=\"570\" y1=\"126.8\" y2=\"126.8\" style=\"stroke:var(--acc);stroke-width:1.3;stroke-dasharray:5 4\"/><rect x=\"573\" y=\"119.8\" width=\"68\" height=\"14\" rx=\"3\" style=\"fill:var(--acc)\"/><text x=\"577\" y=\"129.8\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">2:1 = 4.75</text><circle cx=\"469.2\" cy=\"45.4\" r=\"3\" style=\"fill:#f5a524\"/><rect x=\"415.0\" y=\"28.4\" width=\"108.4\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"419.0\" y=\"38.4\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">SELL INTO STRENGTH</text><circle cx=\"491.6\" cy=\"106.8\" r=\"3\" style=\"fill:var(--down)\"/><rect x=\"411.3\" y=\"109.8\" width=\"158.7\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"415.3\" y=\"119.8\" style=\"fill:#06101c;font:700 9px ui-monospace,monospace\">FIRST RED CLOSE · FULL EXIT</text><rect x=\"420.6\" y=\"272.0\" width=\"97.3\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"424.6\" y=\"282.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">GIANT VOLUME SPIKE</text><line x1=\"469.2\" x2=\"469.2\" y1=\"272.0\" y2=\"228.0\" style=\"stroke:var(--down);stroke-width:1.2\"/><rect x=\"428.1\" y=\"288.0\" width=\"127.0\" height=\"14\" rx=\"3\" style=\"fill:#f5a524\"/><text x=\"432.1\" y=\"298.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">DARK GREEN → LIGHT GREEN</text><line x1=\"491.6\" x2=\"491.6\" y1=\"302.0\" y2=\"323.0\" style=\"stroke:#f5a524;stroke-width:1.2\"/><circle cx=\"491.6\" cy=\"323.0\" r=\"2.5\" style=\"fill:#f5a524\"/><rect x=\"438.0\" y=\"288.0\" width=\"132.0\" height=\"14\" rx=\"3\" style=\"fill:var(--down)\"/><text x=\"442.0\" y=\"298.0\" style=\"fill:#06101c;font:700 8px ui-monospace,monospace\">BLUE CROSSES BELOW ORANGE</text><line x1=\"558.8\" x2=\"558.8\" y1=\"302.0\" y2=\"328.6\" style=\"stroke:var(--down);stroke-width:1.2\"/><circle cx=\"558.8\" cy=\"328.6\" r=\"2.5\" style=\"fill:var(--down)\"/></svg>\n<ul><li><strong>Exit 1 · sell into strength:</strong> a big green push prints a topping wick on a giant exhaustion volume spike (above $5.25 here), or price hits your 2 : 1 target. Sell half (Shift+D) or all into the strength.</li><li><strong>Exit 2 · full exit:</strong> the first red candle closes while the MACD bars fade dark green → light green and the blue line curls down toward orange (Shift+Z).</li><li>Never sit through a MACD red cross hoping it comes back.</li></ul>\n<h2>7. Checklist before you buy</h2>\n<ul><li>Price: pullback holds above VWAP; buy the first green candle that breaks the pullback high.</li><li>Volume: tiny on the pullback, tall green on the breakout, no tall red dumping.</li><li>MACD: blue above orange (open); dark green bars on the breakout, not red.</li><li>Risk: stop 1¢ under the pullback low, target at least 2 : 1, size within $25.</li></ul>\n<h2>8. Practice</h2>\n<ol><li>On today's top gainer (replay or paper), find one pullback where volume and MACD agreed.</li><li>Find one bounce where they didn't (tiny volume, MACD red).</li><li>Write down what volume and the MACD colors showed <em>before</em> each move, then scroll forward and see what happened.</li></ol>\n<p><em>Your numbers on this page:</em> your $600 cash account · $25 max risk per trade · −$75 day stop · 8:30-10:00 AM CT window · Shift+1 = buy 100 at Ask + 5¢ · Shift+D = sell 50% at Bid − 5¢ · Shift+Z = sell 100% at Bid − 5¢.</p>\n",
   "keyHtml": "<h1>Lesson L29 · Quiz and practice answer key</h1><ul>\n<li>Q1 <strong>B</strong>: real buyers stepping up.</li><li>Q2 <strong>B</strong>: still positive, but slowing.</li><li>Q3 <strong>B</strong>: don't buy, weak-volume trap.</li><li>Q4 <strong>B</strong>: sell into strength.</li><li>Q5 <strong>B</strong>: $4.75.</li>\n<li>Q6 <strong>C</strong>: light red = selling slowing; watch, don't buy early.</li><li>Q7 <strong>A</strong>: full exit on the first red close as MACD fades.</li><li>Q8 <strong>B</strong>: tall red bars on red candles = heavy dumping.</li></ul>"
  }
 ],
 "sources": [
  {
   "title": "Types of Orders",
   "site": "investor.gov (SEC)",
   "date": "accessed Dec 9 2026",
   "href": "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders"
  },
  {
   "title": "Stop Order (glossary)",
   "site": "investor.gov (SEC)",
   "date": "accessed Dec 9 2026",
   "href": "https://www.investor.gov/introduction-investing/investing-basics/glossary/stop-order"
  },
  {
   "title": "Regulatory Notice 26-10: intraday margin standards replace day-trading margin rules",
   "site": "FINRA",
   "date": "Apr 20 2026",
   "href": "https://www.finra.org/rules-guidance/notices/26-10"
  },
  {
   "title": "Momentum Day Trading Strategies for Beginners (educator material)",
   "site": "Warrior Trading",
   "date": "updated Jan 9 2025",
   "href": "https://www.warriortrading.com/momentum-day-trading-strategy/"
  },
  {
   "title": "Understanding the New Intraday Margin Requirements",
   "site": "FINRA",
   "date": "accessed Dec 9 2026",
   "href": "https://www.finra.org/investors/insights/intraday-margin-requirements"
  },
  {
   "title": "Regular and Extended Hours Trading Sessions (FAQ 10960)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/10960"
  },
  {
   "title": "How do I trade during extended hours? (FAQ 10953)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/10953"
  },
  {
   "title": "All About Overnight Trading (FAQ 10988)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/10988-All-about-overnight-trading"
  },
  {
   "title": "Trading API FAQ: stop orders work only in regular hours (#7)",
   "site": "Webull developer docs",
   "date": "accessed Dec 9 2026",
   "href": "https://developer.webull.com/apis/docs/trade-api/faq.md"
  },
  {
   "title": "What is a Stop Order? (FAQ 1425, UK)",
   "site": "Webull UK",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull-uk.com/help/faq/1425"
  },
  {
   "title": "Day trade without the $25K minimum (PDT change)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/pdt-info"
  },
  {
   "title": "Day Trading Rules (FAQ 10954, older text)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/10954"
  },
  {
   "title": "General Margin Questions (FAQ 10950)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/10950"
  },
  {
   "title": "Margin Buying Power (FAQ 1117)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/1117-Margin-Buying-Power"
  },
  {
   "title": "Margin Maintenance Requirements (FAQ 559)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/559"
  },
  {
   "title": "Buying Power: cash, settlement, GFV (FAQ 11160)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/11160-Buying-Power"
  },
  {
   "title": "Where Do Stocks Trade?",
   "site": "FINRA",
   "date": "updated Jul 17 2024",
   "href": "https://www.finra.org/investors/insights/where-do-stocks-trade"
  },
  {
   "title": "Executing an Order",
   "site": "investor.gov (SEC)",
   "date": "accessed Dec 9 2026",
   "href": "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order"
  },
  {
   "title": "Market Makers (glossary)",
   "site": "investor.gov (SEC)",
   "date": "accessed Dec 9 2026",
   "href": "https://www.investor.gov/introduction-investing/investing-basics/glossary/market-makers"
  },
  {
   "title": "17 CFR 242.612, minimum pricing increment (Rule 612)",
   "site": "Cornell LII",
   "date": "accessed Dec 9 2026",
   "href": "https://www.law.cornell.edu/cfr/text/17/242.612"
  },
  {
   "title": "Payment for Order Flow and Order Routing disclosure (Rule 606/607)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://pic.webull.com/PDFs/Disclosure%20of%20Payment%20for%20Order%20flow%20and%20Order%20Routing%20Information%20(Rule%20606%20and%20607).pdf"
  },
  {
   "title": "Webull Rule 606 reports (Q3 2026)",
   "site": "S3 / Quantum5 for Webull",
   "date": "generated Oct 23 2026",
   "href": "https://public.s3.com/rule606/webull/"
  },
  {
   "title": "Investor Bulletin: An Introduction to Short Sales",
   "site": "investor.gov (SEC)",
   "date": "accessed Dec 9 2026",
   "href": "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-51"
  },
  {
   "title": "Key Points About Regulation SHO",
   "site": "SEC",
   "date": "accessed Dec 9 2026",
   "href": "https://www.sec.gov/investor/pubs/regsho.htm"
  },
  {
   "title": "17 CFR 242.201, short-sale circuit breaker (Rule 201)",
   "site": "Cornell LII",
   "date": "accessed Dec 9 2026",
   "href": "https://www.law.cornell.edu/cfr/text/17/242.201"
  },
  {
   "title": "Day Trading (glossary)",
   "site": "investor.gov (SEC)",
   "date": "accessed Dec 9 2026",
   "href": "https://www.investor.gov/introduction-investing/investing-basics/glossary/day-trading"
  },
  {
   "title": "Investor Bulletin: Understanding Margin Accounts",
   "site": "investor.gov (SEC)",
   "date": "accessed Dec 9 2026",
   "href": "https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-understanding-margin-accounts"
  },
  {
   "title": "Margin Calls",
   "site": "FINRA",
   "date": "accessed Dec 9 2026",
   "href": "https://www.finra.org/investors/insights/margin-calls"
  },
  {
   "title": "Profit and Loss (FAQ 10691)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/10691-Profit-and-Loss"
  },
  {
   "title": "What is short selling? (FAQ 253)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/253-Short-Selling"
  },
  {
   "title": "Hard-To-Borrow Securities and Reg SHO (FAQ 505)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/505-Hard-To-Borrow-Securities-and-Reg-SHO"
  },
  {
   "title": "What market data can I use with Webull? (FAQ 126: Level 1, Level 2, NBBO, Time & Sales colours)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/126-What-market-data-is-available-on-Webull"
  },
  {
   "title": "What Can You Get with Level 2 Quotes?",
   "site": "Webull Learn",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/learn/WM1Dok/oS4Xf0/What-Can-You-Get-with-Level-2-Quotes"
  },
  {
   "title": "Nasdaq Basic",
   "site": "Nasdaq",
   "date": "accessed Dec 9 2026",
   "href": "https://www.nasdaq.com/solutions/nasdaq-basic"
  },
  {
   "title": "Equity 4 rules: 4702 Reserve Size, 4757 Book Processing",
   "site": "Nasdaq Rulebook",
   "date": "accessed Dec 9 2026",
   "href": "https://listingcenter.nasdaq.com/rulebook/nasdaq/rules/Nasdaq%20Equity%204"
  },
  {
   "title": "Potential Manipulation Report (layering and spoofing definitions)",
   "site": "FINRA",
   "date": "accessed Dec 9 2026",
   "href": "https://www.finra.org/compliance-tools/report-center/cross-market-equities-supervision/potential-manipulation-report"
  },
  {
   "title": "Holidays & Trading Hours 2026–2028",
   "site": "NYSE",
   "date": "accessed Dec 9 2026",
   "href": "https://www.nyse.com/trade/hours-calendars"
  },
  {
   "title": "Opening and Closing Crosses quick reference guide",
   "site": "Nasdaq Trader",
   "date": "accessed Dec 9 2026",
   "href": "https://www.nasdaqtrader.com/content/technicalsupport/specifications/TradingProducts/openclosequickguide.pdf"
  },
  {
   "title": "Closing Cross FAQs",
   "site": "Nasdaq Trader",
   "date": "accessed Dec 9 2026",
   "href": "https://www.nasdaqtrader.com/content/ETFs/closing_cross_faqs.pdf"
  },
  {
   "title": "When Nasdaq's 23-Hour Trading Starts and How the Night Session Works",
   "site": "Stock Titan",
   "date": "Dec 6 2026",
   "href": "https://www.stocktitan.net/articles/nasdaq-23-hour-trading-night-session-december-2026"
  },
  {
   "title": "23/5 Trading Begins December 6",
   "site": "Sidley Austin",
   "date": "Dec 4 2026",
   "href": "https://www.sidley.com/en/insights/newsupdates/2026/12/235-trading-begins-december-6-a-reminder-for-nasdaq-and-new-york-stock-exchangelisted-companies"
  },
  {
   "title": "12 CFR 220.8: cash account (Regulation T)",
   "site": "eCFR",
   "date": "accessed Dec 9 2026",
   "href": "https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-220/section-220.8"
  },
  {
   "title": "Freeriding",
   "site": "investor.gov (SEC)",
   "date": "accessed Dec 9 2026",
   "href": "https://www.investor.gov/introduction-investing/investing-basics/glossary/freeriding"
  },
  {
   "title": "SEC finalizes T+1 settlement (press release 2024-62)",
   "site": "SEC",
   "date": "accessed Dec 9 2026",
   "href": "https://www.sec.gov/newsroom/press-releases/2024-62"
  },
  {
   "title": "Margin Calls in a Cash Account (FAQ 10775)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/10775-Margin-Calls-in-a-Cash-Account"
  },
  {
   "title": "Limit Up-Limit Down Plan: overview, bands and limit states",
   "site": "LULD Plan",
   "date": "accessed Dec 9 2026",
   "href": "https://www.luldplan.com/"
  },
  {
   "title": "Cboe Limit Up/Down FAQ",
   "site": "Cboe",
   "date": "accessed Dec 9 2026",
   "href": "https://cdn.cboe.com/resources/techspec/technical-specifications-cboe-limit-updown-faq.pdf"
  },
  {
   "title": "Trading halt codes",
   "site": "Nasdaq Trader",
   "date": "accessed Dec 9 2026",
   "href": "https://www.nasdaqtrader.com/Trader.aspx?id=TradeHaltCodes"
  },
  {
   "title": "Current trading halts",
   "site": "Nasdaq Trader",
   "date": "accessed Dec 9 2026",
   "href": "https://www.nasdaqtrader.com/Trader.aspx?id=TradeHalts"
  },
  {
   "title": "Trading halts RSS feed (Nov 23–Dec 8 saved on the box)",
   "site": "Nasdaq Trader",
   "date": "accessed Dec 9 2026",
   "href": "https://www.nasdaqtrader.com/rss.aspx?feed=tradehalts"
  },
  {
   "title": "Market-wide circuit breaker levels",
   "site": "Nasdaq Trader",
   "date": "read Dec 9 2026",
   "href": "https://www.nasdaqtrader.com/Trader.aspx?id=CircuitBreaker"
  },
  {
   "title": "Market-wide circuit breakers FAQ",
   "site": "NYSE",
   "date": "accessed Dec 9 2026",
   "href": "https://www.nyse.com/publicdocs/nyse/NYSE_MWCB_FAQ.pdf"
  },
  {
   "title": "Stock market circuit breakers",
   "site": "investor.gov (SEC)",
   "date": "accessed Dec 9 2026",
   "href": "https://www.investor.gov/introduction-investing/investing-basics/glossary/stock-market-circuit-breakers"
  },
  {
   "title": "Report of the MWCB Working Group on the March 2020 events",
   "site": "SEC (NYSE filing exhibit)",
   "date": "Mar 31 2021",
   "href": "https://www.sec.gov/rules/sro/nyse/2021/34-92428-ex3.pdf"
  },
  {
   "title": "Rule 4210: Margin Requirements (amended text, incl. (a)(17)–(19) and (d)(2))",
   "site": "FINRA",
   "date": "accessed Dec 9 2026",
   "href": "https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210"
  },
  {
   "title": "Margin Buying Power (FAQ 1117)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/1117"
  },
  {
   "title": "Pricing: commissions and fees",
   "site": "Webull",
   "date": "read Dec 9 2026",
   "href": "https://www.webull.com/pricing"
  },
  {
   "title": "Nasdaq TotalView",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/nasdaq-totalview"
  },
  {
   "title": "Fee Rate Advisory: Section 31 fees, $20.60 per million from Apr 4 2026",
   "site": "SEC",
   "date": "Feb 27 2026",
   "href": "https://www.sec.gov/rules-regulations/fee-rate-advisories/2026-2"
  },
  {
   "title": "SR-FINRA-2026-021: TAF paused Oct 1–Dec 31 2026 (Rel. 34-106409)",
   "site": "FINRA",
   "date": "2026",
   "href": "https://www.finra.org/rules-guidance/rule-filings/sr-finra-2026-021"
  },
  {
   "title": "SR-FINRA-2026-020: 2026 fee rates held through 2028 (FR 2026-19393)",
   "site": "Federal Register (FR 2026-19393)",
   "date": "2026",
   "href": "https://thefederalregister.org/documents/2026-19393/"
  },
  {
   "title": "Statement on the access fee cap compliance date (Chairman Atkins)",
   "site": "SEC",
   "date": "Jun 11 2026",
   "href": "https://www.sec.gov/newsroom/speeches-statements/atkins-statement-minimum-pricing-increments-access-fee-caps-061126"
  },
  {
   "title": "Topic 409: Capital gains and losses",
   "site": "IRS",
   "date": "accessed Dec 9 2026",
   "href": "https://www.irs.gov/taxtopics/tc409"
  },
  {
   "title": "Publication 550: Investment income and expenses (wash sales)",
   "site": "IRS",
   "date": "for 2025 returns",
   "href": "https://www.irs.gov/publications/p550"
  },
  {
   "title": "26 U.S.C. §1091: Loss from wash sales",
   "site": "Cornell LII",
   "date": "accessed Dec 9 2026",
   "href": "https://www.law.cornell.edu/uscode/text/26/1091"
  },
  {
   "title": "Instructions for Form 1099-B",
   "site": "IRS",
   "date": "accessed Dec 9 2026",
   "href": "https://www.irs.gov/instructions/i1099b"
  },
  {
   "title": "Instructions for Form 8949",
   "site": "IRS",
   "date": "2025",
   "href": "https://www.irs.gov/instructions/i8949"
  },
  {
   "title": "Form 1040-ES (2026): Estimated tax for individuals",
   "site": "IRS",
   "date": "2026",
   "href": "https://www.irs.gov/pub/irs-pdf/f1040es.pdf"
  },
  {
   "title": "Topic 429: Traders in securities",
   "site": "IRS",
   "date": "accessed Dec 9 2026",
   "href": "https://www.irs.gov/taxtopics/tc429"
  },
  {
   "title": "Topic 306: Penalty for underpayment of estimated tax",
   "site": "IRS",
   "date": "accessed Dec 9 2026",
   "href": "https://www.irs.gov/taxtopics/tc306"
  },
  {
   "title": "Topic 305: Recordkeeping",
   "site": "IRS",
   "date": "accessed Dec 9 2026",
   "href": "https://www.irs.gov/taxtopics/tc305"
  },
  {
   "title": "Rev. Proc. 2025-32: 2026 inflation adjustments",
   "site": "IRS",
   "date": "Oct 2025",
   "href": "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf"
  },
  {
   "title": "Understanding Wash Sales (FAQ 10955)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/10955-Understanding-Wash-Sales"
  },
  {
   "title": "How to trade during extended hours (43000647250)",
   "site": "TradingView",
   "date": "accessed Dec 9 2026",
   "href": "https://www.tradingview.com/support/solutions/43000647250-how-to-trade-during-extended-hours/"
  },
  {
   "title": "GTC vs Day Order",
   "site": "Webull Learn",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webullapp.com/learn/kwyIcZ/RnEsWd/GTC-vs-Day-Order"
  },
  {
   "title": "Stock trading API: order types, time in force, sessions, combos",
   "site": "Webull developer docs",
   "date": "accessed Dec 9 2026",
   "href": "https://developer.webull.com/apis/docs/trade-api/stock"
  },
  {
   "title": "Day order and Good-Til-Canceled order (FAQ 1288)",
   "site": "Webull Singapore",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com.sg/help/faq/1288-What-does-a-Day-Order-or-Good-Til-Canceled-Order-mean"
  },
  {
   "title": "List Open Orders (order status values)",
   "site": "Webull API docs",
   "date": "accessed Dec 9 2026",
   "href": "https://developer.webull.com/apis/docs/reference/broker-fd-api/order-open/"
  },
  {
   "title": "Trading API FAQ (#10, #11, #14)",
   "site": "Webull API docs",
   "date": "accessed Dec 9 2026",
   "href": "https://developer.webull.com/apis/docs/trade-api/faq"
  },
  {
   "title": "Trade Events (FILLED, FINAL_FILLED, PLACE_FAILED, MODIFY_*, CANCEL_*)",
   "site": "Webull API docs",
   "date": "accessed Dec 9 2026",
   "href": "https://developer.webull.com/apis/docs/reference/fd-events/trading-events"
  },
  {
   "title": "Why didn't my order execute immediately? (FAQ 418)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.com/help/faq/418-Why-didn-t-my-order-execute-immediately"
  },
  {
   "title": "When will my Stop Limit order work if I select Allow Pre-Open?",
   "site": "Interactive Brokers",
   "date": "accessed Dec 9 2026",
   "href": "https://www.interactivebrokers.com/support/faq/content/will-stop-limit-order-work-38460526"
  },
  {
   "title": "DAS Trader Pro stop loss orders (LimitP)",
   "site": "Guardian Trading",
   "date": "accessed Dec 9 2026",
   "href": "https://www.guardiantrading.com/das-trader-pro-stop-loss-orders/"
  },
  {
   "title": "Growing a $2k Account to $65,662.04 in 30 Days (My Day Trading Strategy)",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=xGIa8Vg0PWM"
  },
  {
   "title": "The Micro Pullback Trading Strategy (Small Account Challenge)",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=6P25hNn_H00"
  },
  {
   "title": "Picking Stocks was HARD Until I Learned This 5 Step Trick",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=Zdr4n8RSOmQ"
  },
  {
   "title": "How To Start Day Trading in 2026 (full training)",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=oKlhUSSHe2Q"
  },
  {
   "title": "The Ultimate Day Trading Guide (Full Training Chapters 1 - 10)",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=oxob0x0Xz7s"
  },
  {
   "title": "How I Turned $2,000 into $105,951.28 in 46 Days (Day Trading Strategy)",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=spaw93SAySQ"
  },
  {
   "title": "Day Trading the Break of VWAP Setup",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=P5Sn_mWJdy0"
  },
  {
   "title": "Don't Make It Worse!",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=UYmZJ48O4h0"
  },
  {
   "title": "Day Trading Watch List for Monday!",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=NPItBH3HPFo"
  },
  {
   "title": "Big PDT Rule Change and What it Means for You",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=cnoJ9DkWPVM"
  },
  {
   "title": "I Went Red Again...",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=4o8nOYohwyU"
  },
  {
   "title": "The Most Obvious Stock Today...",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=HjpYFzuu5b4"
  },
  {
   "title": "Stock Selection in a Hot Market vs Cold Market",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=zZPvL7Qrlkc"
  },
  {
   "title": "Top 3 Catalysts That Produced +$339k in November (GAME PLAN for December)",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=LZEBsgHn-OA"
  },
  {
   "title": "How to BUY THE DIP the RIGHT WAY",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=IwDORxvXAAs"
  },
  {
   "title": "How to create, save and update a custom screen",
   "site": "TradingView",
   "date": "accessed Dec 9 2026",
   "href": "https://www.tradingview.com/support/solutions/43000718804-how-to-create-save-and-update-a-custom-screen/"
  },
  {
   "title": "How to see the pre-market / post-market data in the Screener",
   "site": "TradingView",
   "date": "accessed Dec 9 2026",
   "href": "https://www.tradingview.com/support/solutions/43000502613-how-to-see-the-pre-market-post-market-data-in-the-screener/"
  },
  {
   "title": "US Market Movers (RVol 10D, Top Gainers definitions)",
   "site": "Webull",
   "date": "accessed Dec 9 2026",
   "href": "https://www.webull.hk/en/help/faq/1529-US-Market-Movers"
  },
  {
   "title": "Trade halts (current and historical)",
   "site": "Nasdaq Trader",
   "date": "accessed Dec 9 2026",
   "href": "https://www.nasdaqtrader.com/trader.aspx?id=tradehalts"
  },
  {
   "title": "Ultimate Guide to Trading in a Small Account",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=8SWCCRLg1p0"
  },
  {
   "title": "Home Runs vs Base Hits (Hot Market vs Cold Market)",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=0AcHTBTN35E"
  },
  {
   "title": "How I Made $1,000,000 in 51 Days of Day Trading (Full Training)",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=m5zu_X-_51I"
  },
  {
   "title": "Nasdaq Proposes Changes to its Listing Standards",
   "site": "Nasdaq",
   "date": "Sep 3 2025",
   "href": "https://www.nasdaq.com/press-release/nasdaq-proposes-changes-its-listing-standards-2025-09-03"
  },
  {
   "title": "Order approving additional listing criteria for companies primarily operating in China",
   "site": "Federal Register (SEC)",
   "date": "May 19 2026",
   "href": "https://www.federalregister.gov/documents/2026/05/19/2026-09966/self-regulatory-organizations-the-nasdaq-stock-market-llc-notice-of-filing-of-amendment-no-3-and"
  },
  {
   "title": "EDGAR full-text search",
   "site": "SEC",
   "date": "accessed Dec 9 2026",
   "href": "https://www.sec.gov/edgar/search/"
  },
  {
   "title": "The Only Candlestick Pattern You'll Ever Need (full training)",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=hLn6LrlXgAE"
  },
  {
   "title": "5 Rules For Selling Losers Faster!",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=Is9TTagKKjI"
  },
  {
   "title": "Top 5 Reasons Why Traders Lose Money",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=5AV2OLWD1gc"
  },
  {
   "title": "How I Made $175,767.72 in 3 Hours of Day Trading (Full Training)",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=y-sFO1ouTX4"
  },
  {
   "title": "Long position drawing tool",
   "site": "TradingView",
   "date": "accessed Dec 10 2026",
   "href": "https://www.tradingview.com/support/solutions/43000517002-long-position-drawing-tool/"
  },
  {
   "title": "Master the Bull Flag Trading Pattern TODAY (Step-by-Step Guide)",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=DP4ayEWhmvM"
  },
  {
   "title": "Trading Breaking News Was HARD Until I Learned This...",
   "site": "Ross Cameron · YouTube",
   "date": "accessed Dec 9 2026",
   "href": "https://www.youtube.com/watch?v=ocDxrUSE9nA"
  },
  {
   "title": "XChange TEC Stock Up 168% On $30 Mln Investment",
   "site": "RTTNews",
   "date": "Dec 9 2026",
   "href": "https://www.rttnews.com/3721885/xchange-tec-stock-up-168-on-30-mln-investment.aspx"
  },
  {
   "title": "Co-Diagnostics JV CoSara receives CDSCO clearance in India for PCR TB test",
   "site": "StockTitan (press release)",
   "date": "Dec 9 2026",
   "href": "https://www.stocktitan.net/news/CODX/co-diagnostics-joint-venture-co-sara-diagnostics-receives-cdsco-btf8tlw825um.html"
  },
  {
   "title": "Golden Heaven Group Stock Rallies 60% in Overnight",
   "site": "Benzinga",
   "date": "Dec 9 2026",
   "href": "https://www.benzinga.com/markets/equities/26/12/63981993/golden-heaven-group-shares-surge-overnight-reverse-stock-split"
  },
  {
   "title": "How are the most popular filters connected with Pre-market and Post-market calculated?",
   "site": "TradingView Support",
   "date": "accessed Dec 10 2026",
   "href": "https://www.tradingview.com/support/solutions/43000775782-how-are-the-most-popular-filters-connected-with-pre-market-and-post-market-calculated/"
  },
  {
   "title": "IR-2025-111: 401(k) limit increases to $24,500 for 2026, IRA limit increases to $7,500",
   "site": "IRS",
   "date": "Nov 13 2025",
   "href": "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500"
  },
  {
   "title": "COLA increases for dollar limitations on benefits and contributions",
   "site": "IRS",
   "date": "accessed Dec 11 2026",
   "href": "https://www.irs.gov/retirement-plans/cola-increases-for-dollar-limitations-on-benefits-and-contributions"
  }
 ],
 "courseMapHtml": "<h1>Stock School · Curriculum map (v1, Dec 9 2026)</h1>\n<p>Hours are planning ranges (study + practice), not promises. \"→\" = prerequisite. Core-strategy department J (plus its casebook drills in Q) is designed to take about half of all practice and assessment time — a design target, not a claim of optimality. Status: L01 (A1), L02 (B1), L03 (A2), L04 (A3), L05 (B2), L06 (B3), L07 (B4), L08 (C1), L09 (C2), L10 (C3), L11 (C4), L12 (D1), L13 (D2) DELIVERED (L07–L12 on Course Hub 2, now full; L13 on Course Hub 3); next D3 (L14: slippage, latency, when protective orders fail, on Course Hub 3); everything else PLANNED.</p>\n<p><strong>Update (Dec 9 2026):</strong> two in-depth chapters delivered ahead of the plan below — <strong>The Strategy</strong> (L16–L18, unit J1–J3: a full first pass through department J’s rules) and <strong>Stock Selection</strong> (L19–L20, unit S1–S2: J2–J5 plus G1–G3). The detailed J and G rows below remain the deeper plan.</p>\n<div class=\"tw\"><table>\n<thead>\n<tr>\n<th>ID</th>\n<th>Lesson</th>\n<th>Prereqs</th>\n<th>You will be able to…</th>\n<th>Hours</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>A</strong></td>\n<td><strong>Trading foundations</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>L01 · A1</td>\n<td>How a stock trade works; position value vs planned risk vs actual possible loss</td>\n<td>—</td>\n<td>size a trade from a stop and explain why real loss can exceed plan</td>\n<td>2–3</td>\n</tr>\n<tr>\n<td>A2</td>\n<td>Stocks, ETFs, indexes, exchanges, brokers, market makers</td>\n<td>L01</td>\n<td>trace who is on the other side of an order</td>\n<td>2</td>\n</tr>\n<tr>\n<td>L04 · A3</td>\n<td>Long/short, investing vs trading, realized/unrealized P&amp;L, equity, buying power</td>\n<td>L01</td>\n<td>compute account equity and buying power after trades</td>\n<td>2–3</td>\n</tr>\n<tr>\n<td><strong>B</strong></td>\n<td><strong>How markets operate</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>L02 · B1</td>\n<td>Quotes: bid, ask, spread; how market/limit/stop orders fill on a fast small cap</td>\n<td>L01</td>\n<td>predict a fill price range for each order type from a quote</td>\n<td>2–3</td>\n</tr>\n<tr>\n<td>L05 · B2</td>\n<td>Level 1 vs Level 2, order book, queues, time &amp; sales, hidden liquidity</td>\n<td>B1</td>\n<td>say what the book does and does NOT reveal</td>\n<td>3</td>\n</tr>\n<tr>\n<td>B3</td>\n<td>Sessions: premarket, regular, after-hours, overnight; holidays; auctions</td>\n<td>B1</td>\n<td>list which orders/protections work in each session (ET and CT)</td>\n<td>2</td>\n</tr>\n<tr>\n<td>B4</td>\n<td>Halts, LULD bands, circuit breakers, reopening risk</td>\n<td>B3</td>\n<td>plan a position for a halt and estimate gap risk</td>\n<td>2</td>\n</tr>\n<tr>\n<td><strong>C</strong></td>\n<td><strong>Accounts, rules, taxes, costs</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>C1</td>\n<td>Cash vs margin, settlement, settled funds, cash-account violations</td>\n<td>A3</td>\n<td>avoid a good-faith/free-riding violation</td>\n<td>2</td>\n</tr>\n<tr>\n<td>C2</td>\n<td>FINRA Notice 26-10 intraday margin (replaced PDT, eff. Jun 4 2026, phase-in to Oct 20 2027); Webull house rules (verify)</td>\n<td>C1</td>\n<td>read your account's real buying power and per-symbol limits</td>\n<td>2</td>\n</tr>\n<tr>\n<td>C3</td>\n<td>Costs: commissions, spread, regulatory fees, slippage, data</td>\n<td>B1</td>\n<td>compute gross vs net on a round trip</td>\n<td>2</td>\n</tr>\n<tr>\n<td>L11 · C4</td>\n<td>Taxes &amp; records: cost basis, wash sales, when to ask a tax professional</td>\n<td>C3</td>\n<td>keep records that a preparer can use</td>\n<td>1–2</td>\n</tr>\n<tr>\n<td><strong>D</strong></td>\n<td><strong>Orders and execution</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>D1</td>\n<td>Market, limit, stop, stop-limit, trailing, bracket, OCO; TIF; session eligibility</td>\n<td>B1</td>\n<td>choose an order for a goal and name its failure mode</td>\n<td>3</td>\n</tr>\n<tr>\n<td>D2</td>\n<td>Order lifecycle: submit → ack → trigger → fill → cancel; partials; rejections</td>\n<td>D1</td>\n<td>reconcile an order history to a position</td>\n<td>2</td>\n</tr>\n<tr>\n<td>D3</td>\n<td>Slippage, latency, when protective orders fail</td>\n<td>D2, B4</td>\n<td>stress-test a plan for adverse fills</td>\n<td>2</td>\n</tr>\n<tr>\n<td><strong>E</strong></td>\n<td><strong>Charts and data</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>E1</td>\n<td>OHLCV, candles, timeframes (10 s/1 m/5 m/daily), intrabar vs completed</td>\n<td>L01</td>\n<td>read a candle without hindsight</td>\n<td>2</td>\n</tr>\n<tr>\n<td>E2</td>\n<td>Trend, range, support/resistance, gaps, opening range, half/whole dollars</td>\n<td>E1</td>\n<td>mark decision-relevant levels before the open</td>\n<td>3</td>\n</tr>\n<tr>\n<td>E3</td>\n<td>Decision-time vs hindsight charts; splits, adjusted data, missing bars</td>\n<td>E2</td>\n<td>spot look-ahead bias in a chart</td>\n<td>2</td>\n</tr>\n<tr>\n<td><strong>F</strong></td>\n<td><strong>Volume and indicators</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>F1</td>\n<td>Volume, dollar volume, relative volume (state the baseline), float rotation</td>\n<td>E1</td>\n<td>compute RVOL two ways and explain the difference</td>\n<td>3</td>\n</tr>\n<tr>\n<td>F2</td>\n<td>VWAP (session reset), 9/20/200 EMA</td>\n<td>F1</td>\n<td>compute VWAP by hand from bars</td>\n<td>2</td>\n</tr>\n<tr>\n<td>F3</td>\n<td>MACD, ATR, RSI; lag and redundancy</td>\n<td>F2</td>\n<td>explain why two correlated indicators ≠ two confirmations</td>\n<td>2</td>\n</tr>\n<tr>\n<td><strong>G</strong></td>\n<td><strong>Companies, catalysts, context</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>G1</td>\n<td>Float vs shares outstanding, market cap, dilution, offerings, warrants, reverse splits</td>\n<td>F1</td>\n<td>check float as-of date and dilution risk</td>\n<td>3</td>\n</tr>\n<tr>\n<td>G2</td>\n<td>News quality and timing: fresh vs stale, roundups, sympathy, latency</td>\n<td>G1</td>\n<td>grade a headline at decision time</td>\n<td>2</td>\n</tr>\n<tr>\n<td>G3</td>\n<td>EDGAR checks: 424B5, S-1/F-1, 6-K, Form 25</td>\n<td>G1</td>\n<td>find an offering filing in under 2 minutes</td>\n<td>2</td>\n</tr>\n<tr>\n<td><strong>H</strong></td>\n<td><strong>Risk mathematics</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>H1</td>\n<td>Sizing from risk; R multiples; caps by cash, liquidity, exposure</td>\n<td>L01</td>\n<td>size any trade and state the binding constraint</td>\n<td>2–3</td>\n</tr>\n<tr>\n<td>H2</td>\n<td>Win rate, payoff, expectancy, costs (no double counting)</td>\n<td>H1, C3</td>\n<td>compute net expectancy and break-even win rate</td>\n<td>3</td>\n</tr>\n<tr>\n<td>H3</td>\n<td>Variance, drawdown, losing streaks, recovery math, risk of ruin</td>\n<td>H2</td>\n<td>simulate a streak and size so it is survivable</td>\n<td>3</td>\n</tr>\n<tr>\n<td>H4</td>\n<td>Daily limits; why an income target must not force trades</td>\n<td>H3</td>\n<td>write a daily stop policy and defend it</td>\n<td>1–2</td>\n</tr>\n<tr>\n<td><strong>I</strong></td>\n<td><strong>Strategy families</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>I1</td>\n<td>Momentum, breakouts, pullbacks</td>\n<td>E2, F2</td>\n<td>state the hypothesis and invalidation of each</td>\n<td>2</td>\n</tr>\n<tr>\n<td>I2</td>\n<td>Mean reversion, reversals, opening range, VWAP strategies</td>\n<td>I1</td>\n<td>explain why they conflict with momentum rules</td>\n<td>2</td>\n</tr>\n<tr>\n<td>I3</td>\n<td>News-driven trading</td>\n<td>G2, I1</td>\n<td>list execution needs and no-trade conditions</td>\n<td>2</td>\n</tr>\n<tr>\n<td><strong>J</strong></td>\n<td><strong>Core strategy apprenticeship (Ross-inspired small-cap momentum, as our bot implements it)</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>J1</td>\n<td>Session preparation (calendar, news, account, risk budget, stand-aside reasons)</td>\n<td>C2, H4</td>\n<td>run a pre-market checklist</td>\n<td>2</td>\n</tr>\n<tr>\n<td>J2</td>\n<td>Universe definition (exchanges, types, price band, exclusions)</td>\n<td>G1</td>\n<td>define the tradeable universe in writing</td>\n<td>1–2</td>\n</tr>\n<tr>\n<td>J3</td>\n<td>Discovery: 5 Pillars and every variant (C1–C7)</td>\n<td>F1, G2</td>\n<td>grade a scanner hit at decision time</td>\n<td>3</td>\n</tr>\n<tr>\n<td>J4</td>\n<td>Ranking: leader vs laggard</td>\n<td>J3</td>\n<td>pick 1–3 names and defend the choice</td>\n<td>2</td>\n</tr>\n<tr>\n<td>J5</td>\n<td>Context: daily levels, VWAP, dilution, spread, liquidity</td>\n<td>J4</td>\n<td>separate known from inferred</td>\n<td>2</td>\n</tr>\n<tr>\n<td>J6</td>\n<td>Setups: first/micro pullback, bull flag, flat top, level break, curl (evidence-labeled)</td>\n<td>J5, E2</td>\n<td>tell a stock in play from a setup</td>\n<td>4</td>\n</tr>\n<tr>\n<td>J7</td>\n<td>Entry preparation: trigger, order, max chase, too-late rules</td>\n<td>J6, D1</td>\n<td>write an entry ticket before the trigger</td>\n<td>2</td>\n</tr>\n<tr>\n<td>J8</td>\n<td>Sizing for this strategy: small vs big account; share caps vs dollar risk</td>\n<td>H1, J7</td>\n<td>size within cash, per-symbol BP, liquidity</td>\n<td>2</td>\n</tr>\n<tr>\n<td>J9</td>\n<td>Order handling: acks, partials, rejections, duplicates, reconciliation</td>\n<td>D2</td>\n<td>handle a rejected entry correctly</td>\n<td>2</td>\n</tr>\n<tr>\n<td>J10</td>\n<td>Position management: hard vs mental stops, adds, stalls</td>\n<td>J9</td>\n<td>decide what changes risk and what doesn't</td>\n<td>2</td>\n</tr>\n<tr>\n<td>J11</td>\n<td>Exits: stop, target, partials, candle/MACD/volume exits, end-of-session</td>\n<td>J10</td>\n<td>name what each exit protects and sacrifices</td>\n<td>3</td>\n</tr>\n<tr>\n<td>J12</td>\n<td>Re-entry and shutdown: per-symbol caps, 3 losers, max loss, give-back</td>\n<td>J11, H4</td>\n<td>apply walk-away rules on a replay</td>\n<td>2</td>\n</tr>\n<tr>\n<td>J13</td>\n<td>Post-trade review: planned vs actual risk, fills, costs, errors</td>\n<td>J12, L1</td>\n<td>reconstruct one day from logs</td>\n<td>2</td>\n</tr>\n<tr>\n<td>J14</td>\n<td>Casebook: Dec 1–3 2026 challenge days, Dec 2 small +$944 vs big −$73.5K, ANT, NVDA, QXL/GIXI</td>\n<td>J13</td>\n<td>make decisions before outcomes (progressive reveal)</td>\n<td>6–10</td>\n</tr>\n<tr>\n<td>J15</td>\n<td>Our bot as a state machine + pseudocode (scan→qualify→arm→submit→manage→exit→reconcile)</td>\n<td>J13, O1</td>\n<td>trace any log line to a state transition</td>\n<td>3</td>\n</tr>\n<tr>\n<td>J16</td>\n<td>Contradictions workshop C1–C24</td>\n<td>J3–J12</td>\n<td>choose and justify a rule version</td>\n<td>2</td>\n</tr>\n<tr>\n<td><strong>K</strong></td>\n<td><strong>Research and evidence</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>K1</td>\n<td>Hypotheses, point-in-time data, selection/survivorship bias</td>\n<td>H2, E3</td>\n<td>write a preregistered test plan</td>\n<td>2</td>\n</tr>\n<tr>\n<td>K2</td>\n<td>Backtests, replay, walk-forward, overfitting, multiple testing, dependence</td>\n<td>K1</td>\n<td>critique a backtest's fill model</td>\n<td>3</td>\n</tr>\n<tr>\n<td>K3</td>\n<td>Our evidence: BACKTEST.md, BASELINE.md, retail-trader outcome research</td>\n<td>K2</td>\n<td>classify a result as supported / inconclusive / rejected</td>\n<td>2</td>\n</tr>\n<tr>\n<td><strong>L</strong></td>\n<td><strong>Journaling and performance</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>L1</td>\n<td>Journal design; reconciling orders, fills, positions, cash</td>\n<td>D2</td>\n<td>reconcile a paper day to the cent</td>\n<td>2</td>\n</tr>\n<tr>\n<td>L2</td>\n<td>Metrics: expectancy, PF, drawdown, MFE/MAE, by setup/session/regime</td>\n<td>L1, H2</td>\n<td>build a weekly review</td>\n<td>2</td>\n</tr>\n<tr>\n<td><strong>M</strong></td>\n<td><strong>Psychology and operations</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>M1</td>\n<td>FOMO, revenge, re-entries, overconfidence — as observable behaviors</td>\n<td>J12</td>\n<td>write interventions with measurable adherence</td>\n<td>2</td>\n</tr>\n<tr>\n<td>M2</td>\n<td>Walk-away rules, lockouts (and why a lockout must not block exits)</td>\n<td>M1</td>\n<td>design and test a lockout</td>\n<td>1–2</td>\n</tr>\n<tr>\n<td><strong>N</strong></td>\n<td><strong>Platforms and workflow</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>N1</td>\n<td>Charting platform vs broker vs data feed vs simulator vs journal</td>\n<td>B2</td>\n<td>map our TradingView/Webull/StockScan setup</td>\n<td>1–2</td>\n</tr>\n<tr>\n<td>N2</td>\n<td>Webull desktop and iPad workflow, hotkeys (from current Webull docs)</td>\n<td>N1, D1</td>\n<td>place and cancel paper orders correctly</td>\n<td>2</td>\n</tr>\n<tr>\n<td>N3</td>\n<td>Troubleshooting: disconnects, rejected stops, stale data, session settings</td>\n<td>N2</td>\n<td>recover from a disconnect with a position open</td>\n<td>1–2</td>\n</tr>\n<tr>\n<td><strong>O</strong></td>\n<td><strong>Automation and bot supervision</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>O1</td>\n<td>Rules → deterministic conditions; what stays subjective</td>\n<td>J6</td>\n<td>rewrite a vague rule as a testable one</td>\n<td>2</td>\n</tr>\n<tr>\n<td>O2</td>\n<td>Supervision: dedupe, reconciliation, partial fills, restart, kill switch, paper/live separation</td>\n<td>O1, D2</td>\n<td>respond to 6 failure drills</td>\n<td>3</td>\n</tr>\n<tr>\n<td>O3</td>\n<td>Our profiles and paper results (exact, ross_match, allmorning, allmorning_20k)</td>\n<td>O2, K3</td>\n<td>read the daily report and judge it honestly</td>\n<td>2</td>\n</tr>\n<tr>\n<td><strong>P</strong></td>\n<td><strong>Comparative literacy (electives)</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>P1</td>\n<td>Short selling mechanics, borrow, SSR</td>\n<td>B4, C1</td>\n<td>explain why shorts have unlimited loss</td>\n<td>2</td>\n</tr>\n<tr>\n<td>P2</td>\n<td>Options basics, assignment, expiry</td>\n<td>P1</td>\n<td>price risk of a long call vs stock</td>\n<td>3</td>\n</tr>\n<tr>\n<td>P3</td>\n<td>Futures and leveraged/inverse ETFs</td>\n<td>P2</td>\n<td>explain daily reset decay</td>\n<td>2</td>\n</tr>\n<tr>\n<td>P4</td>\n<td>FX and crypto (incl. BTC CFDs on TradeLocker)</td>\n<td>P3</td>\n<td>compare leverage, sessions, liquidation</td>\n<td>2</td>\n</tr>\n<tr>\n<td>P5</td>\n<td>Simple investing comparison and opportunity cost</td>\n<td>H3</td>\n<td>compare day-trading outcomes to an index baseline</td>\n<td>1</td>\n</tr>\n<tr>\n<td><strong>Q</strong></td>\n<td><strong>Capstones</strong></td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>Q1</td>\n<td>Blind full-session decision lab</td>\n<td>J14</td>\n<td>prepare, decide, and review a full session blind</td>\n<td>6</td>\n</tr>\n<tr>\n<td>Q2</td>\n<td>Strategy defense</td>\n<td>J16</td>\n<td>defend every rule, source and rejected trade</td>\n<td>4</td>\n</tr>\n<tr>\n<td>Q3</td>\n<td>Reproducible research report</td>\n<td>K3</td>\n<td>run and report one preregistered test</td>\n<td>8</td>\n</tr>\n<tr>\n<td>Q4</td>\n<td>Paper-system acceptance exercise</td>\n<td>O3</td>\n<td>show correct bot behavior under failures</td>\n<td>4</td>\n</tr>\n<tr><td><strong>U</strong></td><td><strong>The Ultimate Day Trading Guide (Ross Cameron's 10 steps, rebuilt)</strong></td><td></td><td></td><td></td></tr><tr><td>U1 (L23)</td><td>The yes/no test, platform, account &amp; metrics</td><td>A1, B2</td><td>answer \"should I buy here?\" with two checks</td><td>1</td></tr><tr><td>U2 (L24)</td><td>Risk, mindset &amp; finding the right stock</td><td>U1, S1</td><td>filter a scanner to the one obvious stock</td><td>1</td></tr><tr><td>U3 (L25)</td><td>Candles, indicators &amp; support/resistance</td><td>U2</td><td>read doji, tails, VWAP, MACD, levels</td><td>1</td></tr><tr><td>U4 (L26)</td><td>The micro pullback &amp; the six exit signals</td><td>U3, J4</td><td>draw, size and exit a micro pullback</td><td>1</td></tr><tr><td>U5 (L27)</td><td>Orders, hours, halts, Level 2, hotkeys, max loss</td><td>U4, B4</td><td>pick orders by the CT clock; risk in cents</td><td>1</td></tr><tr><td>U6 (L28)</td><td>Trading plan, proof of concept, scaling, taxes, mistakes</td><td>U5</td><td>run the 10-day Phase II test</td><td>1-2</td></tr><tr><td>U7 (L29)</td><td>Volume + MACD: good vs. bad buy &amp; sell examples</td><td>U3, U4</td><td>read volume and the 4 MACD colors together before buying or selling</td><td>1</td></tr></tbody>\n</table></div>\n<p>Total planning range ≈ 170–200 hours.</p>",
 "glossary": [
  {
   "term": "4-color MACD histogram",
   "lessons": [
    29
   ],
   "def_": "TradingView-style histogram colors: dark green = above zero and growing, light green = above zero but shrinking, dark red = below zero and growing, light red = below zero but shrinking."
  },
  {
   "term": "9 EMA",
   "lessons": [
    16
   ],
   "def": "The 9-period exponential moving average; a short-term trend line."
  },
  {
   "term": "ABCD pattern",
   "lessons": [
    16,
    17
   ],
   "def": "High (A), pullback (B), lower high (C), higher low (D); buy the break of C, stop under D."
  },
  {
   "term": "Ask (offer)",
   "lessons": [
    2,
    1
   ],
   "def": "The lowest price a seller is waiting to take. When you want to buy now, you buy at the ask."
  },
  {
   "term": "ATM program",
   "lessons": [
    20
   ],
   "def": "At-the-market offering: the company sells shares gradually into the market."
  },
  {
   "term": "ATS / dark pool",
   "lessons": [
    3,
    5
   ],
   "def": "An ATS matches multiple buyers and sellers but isn't an exchange. A dark pool is an ATS without public quotes."
  },
  {
   "term": "Average down",
   "lessons": [
    17
   ],
   "def": "Buying more of a losing position. Never in this strategy; add only on strength."
  },
  {
   "term": "Bid",
   "lessons": [
    2,
    1
   ],
   "def": "The highest price a buyer is currently waiting to pay. When you want to sell now, you sell at the bid."
  },
  {
   "term": "Bracket / OCO",
   "lessons": [
    12,
    13
   ],
   "def": "A bracket is an entry plus a take-profit (limit) and a stop-loss. The exits are OCO: when one fills, the other is cancelled. Each leg only works in the sessions its order type allows."
  },
  {
   "term": "Bull flag",
   "lessons": [
    16
   ],
   "def": "A surge (pole) followed by an orderly pullback (flag); buy the break of the flag."
  },
  {
   "term": "Buying power",
   "lessons": [
    4,
    9
   ],
   "def": "The most your broker lets you buy right now. It's a ceiling, not a size: your risk sets the size."
  },
  {
   "term": "Cancel",
   "lessons": [
    13
   ],
   "def": "A request, not an instant action: the order can still fill before the cancel arrives. Check it says Cancelled before you send anything new."
  },
  {
   "term": "Cash account",
   "lessons": [
    8
   ],
   "def": "You pay for buys 100% with your own money. No leverage and no shorting; day trades are unlimited with settled cash."
  },
  {
   "term": "Catalyst",
   "lessons": [
    19
   ],
   "def": "The news that gives buyers a reason: FDA, earnings, buyout, big contract."
  },
  {
   "term": "Climax (exhaustion) volume",
   "lessons": [
    26,
    29
   ],
   "def_": "A giant volume spike at the top with a long upper wick: everyone chased in and big sellers unloaded. A sell signal, not a buy."
  },
  {
   "term": "Cost basis",
   "lessons": [
    11
   ],
   "def": "Generally what you paid, with buying costs included. Gain or loss = proceeds − adjusted basis."
  },
  {
   "term": "Death spiral",
   "lessons": [
    24
   ],
   "def": "Big loss → emotion → desperation → bigger, worse trades → bigger loss. The opposite of the positive loop."
  },
  {
   "term": "Dragonfly doji",
   "lessons": [
    25
   ],
   "def": "Open ≈ close ≈ high with a long lower wick, at the bottom of a drop: bullish once confirmed."
  },
  {
   "term": "Equity",
   "lessons": [
    4
   ],
   "def": "Cash account: cash + market value of your positions. Margin account: the value of your securities less what you owe the broker."
  },
  {
   "term": "Estimated tax",
   "lessons": [
    11
   ],
   "def": "No one withholds tax from trading gains. 2026 due dates: Apr 15, Jun 15 and Sep 15 2026, and Jan 15 2027."
  },
  {
   "term": "ETF",
   "lessons": [
    3
   ],
   "def": "A fund holding many investments whose shares trade on an exchange like a stock."
  },
  {
   "term": "Exit signals (six)",
   "lessons": [
    26
   ],
   "def": "High-volume red candle · MACD cross · topping tail/doji · VWAP break · 9 EMA break · Level 2 seller or red burst on the tape."
  },
  {
   "term": "Extended",
   "lessons": [
    26
   ],
   "def": "A run with many green candles and no pullback; no nearby stop, so no 2 : 1 entry. Wait."
  },
  {
   "term": "Extended hours",
   "lessons": [
    2,
    6,
    12
   ],
   "def": "Premarket (3:00–8:30 AM CT) and after-hours (3:00–7:00 PM CT). On Webull only limit orders work, you must choose Extended Hours on the order, and stops don't trigger."
  },
  {
   "term": "First pullback",
   "lessons": [
    16,
    17
   ],
   "def": "After a surge on volume, the first orderly dip on lighter volume (≤ ~50%) that holds VWAP/9 EMA."
  },
  {
   "term": "Five pillars",
   "lessons": [
    19
   ],
   "def": "Ross's stock-selection criteria: $2–$20, up 10%+, relative volume 5×+, float under 20M, fresh news."
  },
  {
   "term": "Flat-top breakout",
   "lessons": [
    16,
    17
   ],
   "def": "A high tested repeatedly; buy when it finally breaks."
  },
  {
   "term": "Float",
   "lessons": [
    16,
    19
   ],
   "def": "Shares actually available to trade (not total shares outstanding). Small float = small supply."
  },
  {
   "term": "Free riding",
   "lessons": [
    8
   ],
   "def": "Buying a stock and selling it before paying for it, so the sale pays for the purchase. One time is enough for a 90-day freeze."
  },
  {
   "term": "Gapper",
   "lessons": [
    19
   ],
   "def": "A stock trading well above yesterday's close before the bell."
  },
  {
   "term": "Give back half",
   "lessons": [
    17
   ],
   "def": "If you give back half of today's profit, stop for the day."
  },
  {
   "term": "Good Faith Violation (GFV)",
   "lessons": [
    8
   ],
   "def": "Buying with unsettled funds and selling before those funds settle. On Webull, 3 GFVs mean settled cash only for 90 days; 4 mean liquidate only for 90 days."
  },
  {
   "term": "Gravestone doji",
   "lessons": [
    25
   ],
   "def": "Open ≈ close ≈ low with a long upper wick, at the top of a run: bearish."
  },
  {
   "term": "Guardrails",
   "lessons": [
    28
   ],
   "def": "Day rules that stop you: max loss, 3 losses, give back half after crossing a level, abandon failing stocks."
  },
  {
   "term": "Halt resumption",
   "lessons": [
    16,
    18
   ],
   "def": "The reopen after a trading pause. Trade the first pullback that holds, not the reopen print."
  },
  {
   "term": "Hammer (bottoming tail)",
   "lessons": [
    25
   ],
   "def": "A candle with a long lower wick after a drop. Ross buys the next green candle that confirms it."
  },
  {
   "term": "Heavy-volume selling",
   "lessons": [
    23,
    26
   ],
   "def": "Red pullback candles with big volume bars, often bigger than the surge. More sellers than buyers: no trade."
  },
  {
   "term": "High-of-day alert",
   "lessons": [
    22
   ],
   "def": "A beep when a stock makes a new high of day on volume, or moves 5% in 5 minutes or 10% in 10."
  },
  {
   "term": "Icebreaker",
   "lessons": [
    17
   ],
   "def": "The first trade of the day at about ¼ size, to limit a bad start."
  },
  {
   "term": "Intraday margin deficit",
   "lessons": [
    9
   ],
   "def": "Under FINRA's new rule, the deepest negative IML after an IML-reducing trade during the day: the deepest dip, not the sum. It must be covered as promptly as possible."
  },
  {
   "term": "Jackknife",
   "lessons": [
    17,
    18
   ],
   "def": "A pop that reverses hard, often within one candle."
  },
  {
   "term": "Last price",
   "lessons": [
    1,
    2
   ],
   "def": "The most recent trade. It's history, not necessarily the price you can trade at now."
  },
  {
   "term": "Latency",
   "lessons": [
    14
   ],
   "def": "The delay between your decision and your fill. The price keeps moving while you react."
  },
  {
   "term": "Leader (#1 gainer)",
   "lessons": [
    16,
    19
   ],
   "def": "The top % gainer with the most attention and volume; the one to focus on."
  },
  {
   "term": "Level 1",
   "lessons": [
    5
   ],
   "def": "Top of book: best bid, best ask, the size at each, and the last trade. Webull's free Level 1 is Nasdaq Basic, which is not the consolidated NBBO."
  },
  {
   "term": "Level 2",
   "lessons": [
    5
   ],
   "def": "On Webull, Nasdaq TotalView: the best 50 bids and offers in Nasdaq's own book. Other exchanges' books and off-exchange liquidity aren't in it."
  },
  {
   "term": "Leverage",
   "lessons": [
    9
   ],
   "def": "Buying power beyond your cash. It needs $2,000 margin equity, and on Webull it depends on the stock's price (above $5 up to 4×, $3–$4.99 2×, below $2.99 none). Trust Max Shares on the order ticket."
  },
  {
   "term": "Limit order",
   "lessons": [
    2,
    12
   ],
   "def": "Fills at your price or better, but a fill isn't guaranteed. A print at your limit price doesn't mean your order filled: orders ahead of you in the queue fill first."
  },
  {
   "term": "Long",
   "lessons": [
    4
   ],
   "def": "Buy first, sell later. P&L = (exit − entry) × shares. Worst case: the stock goes to $0 and you lose what you paid."
  },
  {
   "term": "LULD",
   "lessons": [
    7
   ],
   "def": "Limit Up-Limit Down price bands, 8:30 AM–3:00 PM CT only. If the quote sits at a band for 15 seconds, the stock gets a 5-minute pause (often longer). Most small caps above $3 have 10% bands."
  },
  {
   "term": "MACD",
   "lessons": [
    17
   ],
   "def": "A momentum indicator; he stops new entries on a stock once it turns negative on the 1-minute chart."
  },
  {
   "term": "MACD open",
   "lessons": [
    23,
    25
   ],
   "def": "Ross's phrase for a positive MACD: the MACD line above its signal line, so the front side is still intact."
  },
  {
   "term": "Margin account",
   "lessons": [
    8
   ],
   "def": "The broker may lend against your securities. Leverage and shorting need at least $2,000 in equity."
  },
  {
   "term": "Mark-to-market (MTM)",
   "lessons": [
    11,
    28
   ],
   "def": "A §475(f) election for qualified traders: no wash sales, no $3k loss cap, gains taxed as ordinary income. Ask a CPA."
  },
  {
   "term": "Market maker",
   "lessons": [
    3
   ],
   "def": "A firm that stands ready to buy or sell at publicly quoted prices. In fast news spikes, market makers widen or pull their quotes."
  },
  {
   "term": "Market order",
   "lessons": [
    2,
    12
   ],
   "def": "Executes promptly at the best available prices. The price isn't guaranteed, and it can walk the book. Webull doesn't accept it outside regular hours."
  },
  {
   "term": "Market-wide circuit breaker",
   "lessons": [
    7
   ],
   "def": "If the S&P 500 falls 7% or 13% from the prior close, trading halts 15 minutes (before 2:25 PM CT). At 20%, trading ends for the day."
  },
  {
   "term": "Marketable limit",
   "lessons": [
    2,
    12
   ],
   "def": "A limit priced through the market (buy above the ask, sell below the bid). It fills now like a market order but with a ceiling or floor. Whatever the cap can't reach stays open."
  },
  {
   "term": "Micro pullback",
   "lessons": [
    16,
    17,
    26
   ],
   "def": "A dip of a few seconds in a fast move, read on a 10-second chart."
  },
  {
   "term": "NBBO",
   "lessons": [
    2,
    5
   ],
   "def": "The national best bid and offer: the best bid and best offer across all exchanges."
  },
  {
   "term": "News flame",
   "lessons": [
    24
   ],
   "def": "Ross's scanner news icon: red = headline under 2 hours old, orange 2-12 hours, yellow 12-24 hours."
  },
  {
   "term": "Offering / dilution",
   "lessons": [
    20
   ],
   "def": "A company selling new shares, adding supply."
  },
  {
   "term": "One-share trick",
   "lessons": [
    23
   ],
   "def": "Testing real fills, halts and hotkeys by trading just 1 share with real money when a simulator can't."
  },
  {
   "term": "Opening gap vs live gain",
   "lessons": [
    22
   ],
   "def": "The gap is fixed at the open (close $4, open $5 = +25%); the live gain moves (now $4.40 = +10%)."
  },
  {
   "term": "Overnight session",
   "lessons": [
    6
   ],
   "def": "On Webull, 8:00 PM–4:00 AM ET (7:00 PM–3:00 AM CT), Sunday to Thursday. Limit orders only, and it isn't supported on the iPad HD version of the app."
  },
  {
   "term": "Partial fill",
   "lessons": [
    13
   ],
   "def": "Some shares filled and the rest is still working. If you cancel, only the unfilled shares are removed."
  },
  {
   "term": "Pattern day trader (PDT)",
   "lessons": [
    8,
    9
   ],
   "def": "The old margin-account rule: 4+ day trades in 5 business days required $25,000 equity. FINRA Notice 26-10 replaces it (effective Jun 4 2026, phase-in until Oct 20 2027). Which rule applies to your Webull account is unverified."
  },
  {
   "term": "Payment for order flow",
   "lessons": [
    23
   ],
   "def": "What commission-free brokers earn for routing your orders to market makers; a simulator earns them nothing."
  },
  {
   "term": "Payment for order flow (PFOF)",
   "lessons": [
    3
   ],
   "def": "Some market makers pay brokers for routing orders to them. Brokers still owe you best execution."
  },
  {
   "term": "Phantom gainer",
   "lessons": [
    20
   ],
   "def": "A huge % gain caused by bad data, not real trading."
  },
  {
   "term": "Planned risk",
   "lessons": [
    1,
    14
   ],
   "def": "Shares × (entry − stop): what you expect to lose if you're wrong and the stop fills exactly at its price. The actual possible loss can be bigger."
  },
  {
   "term": "Position value",
   "lessons": [
    1
   ],
   "def": "Shares × entry price. The first of the three numbers of every trade."
  },
  {
   "term": "Premarket",
   "lessons": [
    6,
    7
   ],
   "def": "4:00–9:30 AM ET = 3:00–8:30 AM CT. Limit orders only on Webull, stops don't trigger, and there are no LULD pauses."
  },
  {
   "term": "Price improvement",
   "lessons": [
    3
   ],
   "def": "An execution better than the current quote. An opportunity, not a guarantee."
  },
  {
   "term": "Proof of concept (Phase II)",
   "lessons": [
    28
   ],
   "def": "Ross's test before real money: 1 trade a day for 10 days; pass = 6+ winners, net profit, average win ≥ average loss."
  },
  {
   "term": "Queue priority",
   "lessons": [
    5
   ],
   "def": "Price first; at the same price, displayed orders by time, then hidden orders. A resting limit fills only after everything ahead of it."
  },
  {
   "term": "R (R-multiple)",
   "lessons": [
    1
   ],
   "def": "Result ÷ planned risk. A +2R trade made twice what it planned to risk."
  },
  {
   "term": "Realized P&L",
   "lessons": [
    4
   ],
   "def": "Fixed when the position closes. Net = gross − fees."
  },
  {
   "term": "Regular hours",
   "lessons": [
    6
   ],
   "def": "9:30 AM–4:00 PM ET = 8:30 AM–3:00 PM CT. All order types work, and order protection and LULD apply."
  },
  {
   "term": "Rejected order",
   "lessons": [
    13
   ],
   "def": "The broker said no before anything traded. For example: not enough buying power, a market order outside regular hours, or a sell that would reverse your position."
  },
  {
   "term": "Relative volume (RVOL)",
   "lessons": [
    19
   ],
   "def": "Today's volume compared with the stock's own normal, e.g. a 10-day average. 5 = five times normal."
  },
  {
   "term": "Resumption (indicated) quote",
   "lessons": [
    27
   ],
   "def": "During a halt, the price Level 2 shows the stock is expected to reopen at."
  },
  {
   "term": "Reverse split",
   "lessons": [
    18,
    20
   ],
   "def": "Shares combined (e.g. 25 → 1) to lift the price. Often precedes offerings; breaks old float data."
  },
  {
   "term": "Rule 201 (short-sale circuit breaker)",
   "lessons": [
    4
   ],
   "def": "If a stock falls 10% or more from the prior close, short sales can't execute at or below the national best bid for the rest of that day and the next trading day."
  },
  {
   "term": "Running-up alert",
   "lessons": [
    22
   ],
   "def": "An alert for a stock suddenly accelerating, often when a headline lands (Ross watches around 6, 7 and 8 AM CT)."
  },
  {
   "term": "SEC fee",
   "lessons": [
    10
   ],
   "def": "$20.60 per $1 million sold, charged on sells only."
  },
  {
   "term": "Settlement (T+1)",
   "lessons": [
    8
   ],
   "def": "Since May 28 2024, most US stock trades settle one business day after the trade date. A Friday trade settles Monday."
  },
  {
   "term": "Shelf registration (S-3)",
   "lessons": [
    20
   ],
   "def": "Lets a company sell shares later, when it chooses."
  },
  {
   "term": "Short",
   "lessons": [
    4
   ],
   "def": "Borrow shares, sell them now, buy them back later. P&L = (entry − exit) × shares, with no ceiling on the loss. Webull requires a margin account with at least $2,000."
  },
  {
   "term": "Short-term capital gain",
   "lessons": [
    11
   ],
   "def": "A gain on something held one year or less, taxed as ordinary income. Every day trade is short-term."
  },
  {
   "term": "Slippage",
   "lessons": [
    10,
    14
   ],
   "def": "The gap between the price you planned and the price you got. It comes from the spread, speed, size, and gaps, and it's a cost hidden inside the fill price."
  },
  {
   "term": "Spoofing",
   "lessons": [
    5
   ],
   "def": "Orders entered to create a false picture of supply or demand, then cancelled. It's illegal, and size in the book is not a promise."
  },
  {
   "term": "Spread",
   "lessons": [
    2,
    10
   ],
   "def": "Ask − bid. Buying and selling right away costs the spread × shares even if nothing moved. Measure it against your risk per share: spread ÷ (entry − stop)."
  },
  {
   "term": "Stair-step rule",
   "lessons": [
    25
   ],
   "def": "Strong stocks make higher lows; two lower lows in a row after entry means get out."
  },
  {
   "term": "Stale runner",
   "lessons": [
    18,
    20
   ],
   "def": "A stock whose big move happened hours ago or yesterday."
  },
  {
   "term": "Stop (stop-market)",
   "lessons": [
    2,
    12,
    14
   ],
   "def": "Becomes a market order once the stop price is reached: a sure exit at an unknown price. A stop is a trigger, not a price. On Webull, stops don't trigger in extended hours."
  },
  {
   "term": "Stop-limit",
   "lessons": [
    2,
    12,
    14
   ],
   "def": "Becomes a limit order once the stop price is reached, so it may not fill. It protects your price, not your exit."
  },
  {
   "term": "Stress test",
   "lessons": [
    14
   ],
   "def": "Size from planned risk plus slippage in and out, not the planned risk alone. Example: 10¢ planned + 1¢ in + 2¢ out = 13¢ a share."
  },
  {
   "term": "Sympathy play",
   "lessons": [
    19
   ],
   "def": "A stock moving because a leader in the same theme moved. Usually weaker; fades first."
  },
  {
   "term": "Three strikes",
   "lessons": [
    17
   ],
   "def": "Three losing trades in a row → stop for the day."
  },
  {
   "term": "Time & sales",
   "lessons": [
    5
   ],
   "def": "The list of trades as they print. On Webull, green = at the ask, red = at the bid, white = in between. Colour shows where the print happened versus the quote, not price direction."
  },
  {
   "term": "Time in force (DAY / GTC)",
   "lessons": [
    12
   ],
   "def": "DAY orders are cancelled at 3:00 PM CT, or 7:00 PM CT with extended hours included. GTC orders last until filled or cancelled; Webull Learn says open GTC orders generally expire 90 days after placement."
  },
  {
   "term": "Top gainers",
   "lessons": [
    22
   ],
   "def": "A list of the biggest % gainers right now (the live gain, not the opening gap)."
  },
  {
   "term": "Top gappers",
   "lessons": [
    22
   ],
   "def": "A pre-market list of stocks with the biggest % gain over yesterday's close."
  },
  {
   "term": "Topping tail",
   "lessons": [
    16,
    17,
    25,
    26
   ],
   "def": "A long upper wick: price went up and was sold back down. A warning."
  },
  {
   "term": "Trader rehab",
   "lessons": [
    24
   ],
   "def": "Ross's reset after a bad stretch: trade at a size where losses stir no emotion for at least 10 trading days."
  },
  {
   "term": "Trading halt",
   "lessons": [
    7,
    14
   ],
   "def": "A stop in trading, for example for pending news; news halts can happen any time, including premarket. Stops can't fill during a halt: they fill at the reopen, which can be far away."
  },
  {
   "term": "Trailing stop",
   "lessons": [
    12
   ],
   "def": "A stop that follows the high and never moves down. Too tight and you get shaken out; too loose and you give back more. DAY time in force only (Webull API docs)."
  },
  {
   "term": "Two-check test",
   "lessons": [
    23,
    28
   ],
   "def": "Ross's yes/no test before any buy: the 1-minute MACD is positive AND there's no heavy-volume selling on the red candles. One no = no."
  },
  {
   "term": "Unrealized (open) P&L",
   "lessons": [
    4
   ],
   "def": "(Last price − average cost) × shares. It's a mark: you sell at the bid, so it can overstate what you'd actually get."
  },
  {
   "term": "VWAP",
   "lessons": [
    16
   ],
   "def": "Volume-weighted average price for the session. Above it buyers are in control."
  },
  {
   "term": "Warrants",
   "lessons": [
    20
   ],
   "def": "Rights to buy shares at a set price; holders often sell once the stock is above it."
  },
  {
   "term": "Wash sale",
   "lessons": [
    11
   ],
   "def": "Selling at a loss and buying substantially identical stock within 30 days before or after. The loss isn't deductible then; it's added to the new shares' basis. If the buy is in an IRA, the loss is generally lost for good."
  },
  {
   "term": "Weak-volume bounce trap",
   "lessons": [
    29
   ],
   "def_": "Green bounce candles after a heavy red dump, but on tiny volume with the MACD red (blue below orange). It fails under the high and flushes through VWAP."
  },
  {
   "term": "Working order",
   "lessons": [
    13
   ],
   "def": "Accepted and waiting, including stops that haven't triggered. It owns nothing: only fills change your position."
  }
 ]
};
