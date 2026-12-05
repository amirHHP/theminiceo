---
title: "The product business model: canvas, pricing, and OKRs"
date: 2026-08-30
weight: 4
linkTitle: "Business Model"
categories:
  - "product-strategy"
description: "Business Model Canvas, pricing strategies, KPIs, and an introduction to OKRs for product managers."
---

Even a technically brilliant, visually polished product will fail quickly if it cannot sustain a healthy, profitable economic loop. Assessing **Business Viability Risk** is one of a product manager's core responsibilities: ensuring the proposed solution not only fits within financial, legal, marketing, and sales constraints, but also generates durable revenue far exceeding the cost of building and maintaining it.

Your **business model** explains how the organization creates, delivers, and captures value. This guide examines four pillars of commercial product sustainability: the **Business Model Canvas**, **pricing strategies**, **Key Performance Indicators (KPIs)**, and aligning execution through **Objectives and Key Results (OKRs)**.

---

## 1. The Business Model Canvas

Developed by **Alexander Osterwalder**, the Business Model Canvas provides a shared visual language to describe, analyze, and redesign the economic logic of a company or product across nine foundational building blocks:

```text
┌─────────────────┬─────────────────┬─────────────────┬─────────────────┬─────────────────┐
│ Key             │ Key             │ Value           │ Customer        │ Customer        │
│ Partners        │ Activities      │ Propositions    │ Relationships   │ Segments        │
│                 ├─────────────────┤                 ├─────────────────┤                 │
│                 │ Key             │                 │ Channels        │                 │
│                 │ Resources       │                 │                 │                 │
├─────────────────┴─────────────────┴─────────────────┴─────────────────┴─────────────────┤
│ Cost Structure                                      │ Revenue Streams                   │
└─────────────────────────────────────────────────────┴───────────────────────────────────┘
```

### The Nine Building Blocks

* **Customer Segments:** Which groups of individuals or organizations are you targeting? Is it a multi-sided platform serving distinct groups simultaneously (such as riders and drivers)?
* **Value Propositions:** What bundle of products and services solves a core pain point or creates clear value for a specific segment?
* **Channels:** Which touchpoints introduce your value proposition, help customers evaluate it, enable purchase, and deliver the product?
* **Customer Relationships:** What type of ongoing relationship does each segment expect—from automated self-service to dedicated account management?
* **Revenue Streams:** How does delivered value convert into cash flow (subscriptions, usage-based billing, transaction commissions, licensing)?
* **Key Resources:** Which physical, intellectual, human, or financial assets are vital to building and delivering the value proposition?
* **Key Activities:** Which core operations must run reliably for the business model to survive (software engineering, infrastructure reliability, logistics)?
* **Key Partnerships:** Which suppliers, ecosystems, and strategic partners reduce risk or supply essential resources?
* **Cost Structure:** What are the primary fixed and variable costs required to operate the business model?

### Assessing Business Model Strength (7 Strategyzer Questions)

To test the resilience and competitive edge of your business model, Strategyzer recommends scoring seven diagnostic questions:

1. **Switching Costs:** How costly or painful is it for a customer to leave your product and migrate to a competitor?
2. **Recurring Revenues:** Does every dollar require a fresh sales push, or does revenue renew automatically over time?
3. **Earn Before Spending:** Do you collect payment from customers before incurring the Cost of Goods Sold (COGS)?
4. **Game-Changing Cost Structure:** Is your cost base meaningfully lower (at least ~30% cheaper) than traditional competitors?
5. **Others Doing the Work:** To what degree does the business model get users or third parties to create free value on the platform?
6. **Scalability:** How smoothly can the business grow without hitting capacity bottlenecks or linear cost spikes?
7. **Protection from Competition (Moats):** What durable defensive moats keep rivals from easily copying your business?

### Lean Canvas: The Agile Alternative for Early-Stage Products

For early product discovery, **Ash Maurya** adapted the classic canvas into the **Lean Canvas**, swapping four blocks for startup-critical unknowns:

* *Key Partners* is replaced by **Problem**.
* *Key Activities* is replaced by **Solution**.
* *Key Resources* is replaced by **Key Metrics**.
* *Customer Relationships* is replaced by **Unfair Advantage**.

---

## 2. Pricing Strategies and Revenue Models

Pricing is the single strongest profit lever in any business. Industry benchmarks show that a 1% improvement across different business levers produces dramatically different gains in **operating profit**:

```text
[ 1% improvement in Pricing ]          ───►  11.1% increase in operating profit
[ 1% reduction in Variable Costs ]     ───►   7.8% increase in operating profit
[ 1% increase in Sales Volume ]        ───►   3.3% increase in operating profit
[ 1% reduction in Fixed Costs ]        ───►   2.3% increase in operating profit
```

Smart pricing delivers multiples of the profit impact of chasing extra volume or trimming overhead. Even so, pricing must carefully balance three goals: **maximizing revenue**, **encouraging broad market adoption**, and **signaling perceived value** (avoiding prices so low that customers doubt quality).

### Three Core Pricing Strategies

* **Cost-Plus Pricing:** Calculates development, infrastructure, and licensing costs and adds a fixed margin percentage:

```text
Price = Cost + Margin (%)
```

While simple to calculate, it completely ignores the actual value delivered to the customer.

* **Competitor-Based Pricing:** Sets prices around market averages and leading rivals. This traps the company as a follower and weakens differentiation.
* **Value-Based Pricing:** Anchors pricing on the measurable economic benefit the customer perceives. If your software saves a business $100,000 a year, pricing an annual license at $10,000 is entirely justified regardless of your underlying engineering cost.

### Common Digital Revenue Models

* **Subscription (SaaS):** Recurring billing on monthly or annual cycles, creating predictable Monthly Recurring Revenue (MRR).
* **Pay-As-You-Go (Usage-Based):** Bills customers directly for resources consumed (such as AI API tokens or cloud compute).
* **Marketplace (Take Rate):** Captures a percentage commission on every transaction between buyers and sellers.
* **Tiered Pricing & Packaging:** Bundles capabilities into Starter, Pro, and Enterprise tiers to serve multiple willingness-to-pay segments at once.

### Strategic Choice: Freemium vs. Free Trial

* **Free Trial:** Grants full access to all capabilities for a limited window (such as 14 or 30 days). This works best for complex or B2B tools that require setup yet demonstrate clear value quickly once tested.
* **Freemium:** Keeps a basic tier free forever while charging to unlock advanced limits or features. Freemium succeeds when ongoing free usage fuels network effects and free users act as organic promoters (as with **Spotify** or **Slack**).

---

## 3. Key Performance Indicators (KPIs) and Success Metrics

One of the deadliest habits in product development is chasing **vanity metrics**—numbers like total app downloads or raw page views that boost team morale without proving business health, retention, or real product progress. Data-driven product teams rely on **actionable metrics** whose movements directly steer commercial and product decisions.

### Pirate Metrics (The AARRR Framework)

Created by **Dave McClure**, AARRR breaks the customer lifecycle into five measurable stages:

| Stage | Core Meaning & Strategic Question | Key Associated Metrics |
| --- | --- | --- |
| **Acquisition** | How do users discover and reach us? | Inbound traffic, Customer Acquisition Cost (CAC), Click-Through Rate (CTR) |
| **Activation** | Do users have a successful first experience? | Onboarding completion rate, Time-to-Value (TTV) |
| **Retention** | Do users come back repeatedly? | Churn rate, Monthly/Daily Active Users (MAU/DAU) |
| **Referral** | Do satisfied users recommend us to others? | Viral coefficient (K-factor), Net Promoter Score (NPS) |
| **Revenue** | How does usage convert into revenue? | Monthly Recurring Revenue (MRR), Customer Lifetime Value (LTV) |

### Core Product Unit Economics Formulas

* **Customer Acquisition Cost (CAC):** Total sales and marketing expenses over a period divided by the number of new customers acquired in that period:

```text
CAC = Total Marketing & Sales Spend / Number of New Customers
```

* **Customer Lifetime Value (CLV / LTV):** Total projected revenue generated by a customer over their entire relationship with your product. To sustain scalable unit economics, businesses aim for:

```text
LTV >= 3 x CAC
```

* **Average Revenue Per User (ARPU / ARPDAU):** Total revenue in a period divided by active users in that same period.

### One Metric That Matters (OMTM)

Instead of drowning in dozens of dashboards, focus the team on **one pivotal metric** matching your current product maturity stage:

* **Stage 1 (Empathy):** Number of user interviews and depth of customer learning.
* **Stage 2 (Stickiness):** Retention rate and deep engagement.
* **Stage 3 (Virality):** Referral rate and organic growth.
* **Stage 4 (Revenue):** LTV, pricing power, and net cash flow.
* **Stage 5 (Scale):** Optimizing CAC across broad distribution channels.

---

## 4. Implementing Objectives and Key Results (OKRs)

The **OKR** framework creates sharp focus, cross-team alignment, and transparent accountability around outcomes. It acts as a powerful safeguard against static feature roadmaps and **"feature factory"** behavior.

### The Fundamental Distinction Between KPIs and OKRs

Confusing KPIs and OKRs is one of the most frequent organizational mistakes:

| Dimension | Key Performance Indicator (KPI) | Objectives and Key Results (OKRs) |
| --- | --- | --- |
| **Functional Role** | Measures ongoing health and stability | Drives change, breakthroughs, and innovation |
| **Time Horizon** | Continuous, day-to-day operations | Time-boxed cycles (usually quarterly or annual) |
| **Orientation** | Backward-looking status health | Forward-looking and ambitious |
| **Metaphor** | A car's speedometer and fuel gauge | A compass and route toward a new destination |

Teams monitor **KPIs** continuously (server latency, checkout conversion, churn). Whenever a key KPI slips or needs a strategic step-change, you set an **OKR** to move the needle decisively.

### Shifting Mindset: Output vs. Outcome

Traditional teams write goals as a checklist of outputs: *"Launch crypto payment gateway by end of quarter."* That proves effort, not impact. Modern product teams formulate Key Results around measurable **outcomes**:

* **Objective:** A qualitative, inspiring, clear statement answering *"Where do we want to go?"*
* **Key Results:** Explicit, quantitative, falsifiable outcome metrics answering *"How do we know we got there?"*

```text
Qualitative Objective ───► Key Result 1 (Quantitative, falsifiable outcome)
                      ───► Key Result 2 (Quantitative, falsifiable outcome)
                      ───► Key Result 3 (Health / Guardrail metric)
```

### Practical OKR Example for a Subscription Product

* **Objective:** Make payment and user onboarding the smoothest, most trusted experience in our industry.
* **Key Result 1:** Increase signup-to-active-subscriber conversion rate from 3.2% to 6.5%.
* **Key Result 2:** Cut median Time-to-Value (TTV) from 18 minutes to under 4 minutes.
* **Key Result 3 (Guardrail):** Keep 30-day cancellation rate below 2% (ensuring higher conversion does not come from misleading users).

OKRs prevent engineering, marketing, and sales from drifting into siloed targets and unite the entire company around shared product outcomes.

---

Product management lives at the intersection of user value and economic viability. Pairing a coherent Business Model Canvas, value-driven pricing, disciplined KPI tracking, and outcome-focused OKRs equips product managers to build products that both delight users and win commercially.

**End of Part 2 (Product Strategy)**

Next, we move into **Part 3: Product Planning & Discovery**, starting with **[3.1: Ideation and Idea Management](/en/docs/3-product-planning-and-discovery/ideation-and-idea-management/)** to turn validated opportunities into clear product requirements.
