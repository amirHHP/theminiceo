---
title: Market and user research
date: 2026-08-30
weight: 2
linkTitle: "Market & User Research"
categories:
  - "product-discovery"
description: "Competitor and market analysis, personas, customer journey maps, and qualitative and quantitative research methods."
---

## Introduction: building a product without research is a bet in the dark

One of the most foundational truths in product management is that you cannot count on customers, executives, or stakeholders to tell you exactly what to build. Customers are unaware of technical possibilities and constraints, and with technology products in particular, most users do not know what they want until they can see and touch a working solution. That does not mean ignoring the customer; rather, it means the product team's job is to uncover the root problem the customer is trying to solve.

Without a deep grasp of the user and market landscape, product development runs on guesswork. **Market and User Research** is the discipline that moves a team past personal opinions toward objective, data-informed evidence. In this guide, we cover every stage of qualitative and quantitative research—from evaluating markets and competitors to field interviews and product analytics.

---

## 1. Competitor Analysis: Obsess Over Customers, Not Competitors

Tracking competitors is an unavoidable part of product management, yet how a team responds to competition separates winners from losers.

### Core Principle: Focus on Customers Instead of Obsessing Over Rivals

Many companies panic the moment a serious competitor emerges, abandon their own product strategy, and simply chase whatever that competitor ships next. Market reality is clear: customers rarely leave you because of a competitor's actions—they leave you when you stop solving their problems.

### The Feature Parity Trap

A common mistake among product teams is assuming that copying every feature a rival offers (**Feature Parity**) and undercutting on price will win market share. For users to endure the switching costs and hassle of migrating to a new product, they must perceive the new solution as **substantially better**.

### Competitive Positioning Matrix (The MOAT Strategy Matrix)

To evaluate competitive structure and your position relative to alternatives, use a market strategy matrix anchored on two variables—**product performance** and **price level**:

| Competitive Strategy | Performance vs. Alternatives (Gets Job Done) | Pricing | Target Market Segment | Real-World Examples |
| --- | --- | --- | --- | --- |
| **Dominant** | Substantially better | Substantially cheaper | Full spectrum of market customers | Netflix, Spotify |
| **Differentiated** | Highly specialized and better | More expensive | Underserved segments needing specialized capabilities | Enterprise tools such as Salesforce |
| **Disruptive** | Simpler and seemingly lighter | Much cheaper or free | Overserved segments burdened by complexity | Canva vs. Photoshop |
| **Out of Business** | Worse performance | More expensive | Losing side of competition | Bankrupt legacy vendors |

* **Disruptive Strategy in Practice:** When dominant tools like Photoshop offer overwhelming complexity far beyond what everyday users need, a product like **Canva** enters with a radically simpler, far cheaper workflow that lets users create social media graphics in seconds.

### Ocean Conditions: Red or Blue?

Competitive analysis should clarify which market environment you are entering:

* **Red Ocean:** Competition centers on capturing existing demand and fighting rivals head-to-head. In Red Oceans, a **Product-Led Growth (PLG)** distribution model is often the strongest path to scale.
* **Blue Ocean:** Creating an uncontested market space where direct competition does not yet exist. In Blue Oceans, the product typically requires upfront customer education and category awareness.

---

## 2. Market Analysis and Opportunity Identification

Knowing which opportunities truly merit investment prevents burning engineering capacity on low-impact bets.

### The Opportunity Assessment Tool

Before kicking off discovery on medium or large initiatives, the product team should clearly answer four foundational questions:

1. **Business Objective:** Which company business goal does this initiative serve?
2. **Key Results:** With what exact metrics and data will we measure success?
3. **Customer Problem:** Which specific customer pain point does this capability solve?
4. **Target Market:** Which specific group of users or customers is this effort focused on?

### Three Dimensions for Prioritizing Target Markets

When deciding which market segment to enter first, compare three core variables:

* **Total Addressable Market (TAM):** How large is the overall market? All else equal, larger markets are more attractive—yet market size should never trap you in an excessively slow entry path.
* **Go-to-Market (GTM) Distribution:** Can we enter this market using our existing sales and marketing channels, or would we have to build an entirely new distribution engine?
* **Time to Market (TTM):** How long will it take to ship a viable first release for this market?

### The Three Core Outcomes Customers Buy

When evaluating market opportunities, you must understand *why* people fundamentally buy or adopt a product. Customers seek three types of outcomes:

* **Functional Outcome:** The core practical job the product performs—such as saving time, lowering risk, cutting costs, or raising revenue.
* **Emotional Outcome:** The feeling the user seeks to experience or avoid while using the product (such as relieving stress or gaining peace of mind).
* **Social Outcome:** The image or status the user projects among colleagues, executives, or peers by using your tool (for instance, turning raw financial reports into executive-ready slides).

### Spotting Opportunities in Unintended Usage ("Customer Misbehavior")

One of the richest sources of product opportunity is watching users bend your product toward workflows your team never planned. If a cluster of users repurposes your product in unexpected ways, do not rush to block them—that behavior often signals an unmet market pain that could become your next breakthrough product.

---

## 3. Building User Personas

Products that try to please every demographic usually end up delighting no one. A **persona** is a vivid, living profile representing the archetype of a specific target user segment.

### Focus Each Release on One Primary Persona

Every major release should center on serving one clearly defined primary persona. That discipline ensures at least one core segment genuinely loves the product, while adjacent users can still benefit from it.

### Segmenting Users by Motivation and Ability

A practical 4-quadrant matrix helps clarify how personas behave relative to your product:

```text
          High Motivation
                 ▲
                 │
     (Rookie)    │    (Spoiled)
     New User    │    Ideal User
                 │
─────────────────┼─────────────────► Easy to Use (High Ability)
                 │
  (Mission       │    (Veteran)
   Impossible)   │    Seasoned User
                 │
                 ▼
          Low Motivation
```

* **Mission Impossible Users:** Low motivation and high friction; they abandon the system almost immediately.
* **Rookies:** High motivation, but they struggle to use the tool effectively.
* **Veterans:** Fluent with the product, yet carry low emotional motivation and may switch away at the slightest friction.
* **Spoiled (Ideal) Users:** Combine the highest motivation with an effortless, intuitive experience—product design should steadily move the majority of users into this quadrant.

### Standard Structure of an Actionable Product Persona

An effective product persona captures four key elements:

* **Profile & Work Context:** Job title, daily toolset, and the physical setting in which they use the product.
* **Jobs to be Done (JTBD):** The functional, emotional, and social goals the user is trying to accomplish.
* **Pain Points:** Friction, stress, errors, and bottlenecks they face under the status quo.
* **Triggers:** What concrete event pushes the user to start searching for a new solution?

---

## 4. Customer Journey Mapping

A **Customer Journey Map** visualizes every step a user goes through—from first feeling a need to experiencing the product's core value.

### The Straight Line Principle

The shortest distance to solving a user's need is a straight line. Your goal is guiding users from entry to value realization with zero wasted steps:

* **Identify and Remove Friction:** Every extra form field, unnecessary click, and delay before proving value pushes drop-off higher.
* **Shrink Time-to-Value (TTV):** The faster a user reaches their **"Aha! Moment,"** the higher your retention becomes.

```text
Entry Point ───► [ Product Bumpers ] ───► Straight Line to Value
                        ▲
                        │
             [ Conversational Bumpers ]
```

### Keeping Users on Track with Protective Bumpers

To prevent users from drifting off the straight path to value, deploy two complementary types of bumpers:

* **Product Bumpers:** In-app walkthroughs, progress bars, helpful interactive Empty States, and onboarding checklists showing the exact next step.
* **Conversational Bumpers:** Activation emails, targeted text prompts, and push notifications that bring users who stalled back into the workflow.

---

## 5. Product Research Methods: Combining Qualitative and Quantitative Insights

Strong product teams run two forms of learning in parallel: **qualitative learning** (to uncover *why* users behave as they do) and **quantitative learning** (to measure *what* is actually happening).

### Generative vs. Evaluative Research

* **Generative Research:** Aims to deeply understand user problems and unexplored opportunity spaces before designing solutions.
* **Evaluative Research:** Tests the quality of a proposed solution and observes how real users react to prototypes.

```text
┌──────────────────────────────────────────────────────────┐
│                     Product Research                     │
├────────────────────────────┬─────────────────────────────┤
│    Qualitative Research    │    Quantitative Research    │
├────────────────────────────┼─────────────────────────────┤
│ • Deep customer interviews │ • Event & usage analytics   │
│ • Contextual inquiry       │ • Controlled A/B testing    │
│ • Prototype & value tests  │ • Statistical surveys       │
├────────────────────────────┼─────────────────────────────┤
│ Output: Understanding WHY  │ Output: Measuring WHAT      │
└────────────────────────────┴─────────────────────────────┘
```

### Customer Interviews

Customer interviewing is a non-negotiable core skill for every product manager:

* **Steady Weekly Cadence:** Interviews should not wait for a crisis; commit to at least **2 to 3 hours of weekly interviews** with target customers.
* **The Discovery Trio:** Running sessions with the product manager (note-taker), product designer (lead interviewer), and a software engineer (observer) produces the highest insight and alignment.
* **The Parroting Technique:** When users ask questions during usability or prototype tests, resist answering directly; instead echo the question in their own words (*"Are you wondering whether clicking this button creates a new document?"*) to encourage them to voice their true mental model.
* **Explore Current Behavior Instead of Hypothetical Wishes:** Spend most of the interview unpacking how they solve the problem today and what workarounds they use—not asking what they wish existed in the abstract.

### Surveys and Price Sensitivity (The Van Westendorp Model)

To evaluate willingness to pay, teams frequently use the four-question **Van Westendorp Price Sensitivity Meter**:

1. At what price would this product feel so cheap that you would question its quality? (*Too Cheap*)
2. At what price would this product represent a great bargain for the money? (*Bargain*)
3. At what price does the product begin to feel expensive, yet you would still consider buying it? (*Expensive*)
4. At what price is the product simply too expensive to buy? (*Too Expensive*)

By plotting where these four curves intersect, you derive the **Range of Acceptable Prices** between the Point of Marginal Cheapness (PMC) and Point of Marginal Expensiveness (PME).

### Product Analytics and Telemetry

Analytics reveal *what happened*, while qualitative interviews uncover *why*:

* **Instrumentation and Event Tracking:** Shipping any feature without firing behavioral tracking events leaves the team blind to its real performance.
* **Retained vs. Churned Cohort Analysis:** Comparing the behavioral patterns of your highest-retention users against churned users surfaces true **Value Metrics**.
* **Validation via A/B Testing:** For high-impact flows and pivotal UX changes, controlled A/B experiments confirm whether hypotheses actually move user behavior.

### Customer Discovery Program (Reference Customers)

In B2B enterprise products, one of the most reliable predictors of market success is partnering closely with **6 Reference Customers** throughout discovery and prototyping. If your solution genuinely and satisfactorily solves the real problem for those 6 reference customers, you have strong evidence of **Product-Market Fit**.

---

## Conclusion

Market and user research is never a one-off phase—it is a continuous, iterative habit throughout the entire product lifecycle. Teams that maintain weekly customer discovery loops and replace subjective opinions with validated market and behavioral evidence build a far lower-risk, durable path toward product goals.

**Next in the docs:** With a deep grasp of your market and users, the next section (**2.3**) explores **[Positioning and Messaging](/en/docs/2-product-strategy/positioning-and-messaging/)** so you can communicate your value effectively to the market.
